"""Hybrid search: text and semantic candidates, both filtered by access in SQL before ranking."""

from __future__ import annotations

import re
import statistics
from dataclasses import dataclass, field

import numpy as np
import psycopg

from .config import INDEX_FORMAT, SEMANTIC_LIMIT, VARIANT, settings
from .corpus import Books, Profiles
from .db import meta
from .embedder import Embedder, EmbedderError

COLUMNS = "id, type, title, body, lang, readers, tags, origin, extra"

TEXT_SQL = f"""
WITH q AS (
  SELECT lower(%(q)s) AS term,
         websearch_to_tsquery('simple', %(q)s) AS qs,
         websearch_to_tsquery('russian', %(q)s) AS qr,
         websearch_to_tsquery('english', %(q)s) AS qe
)
SELECT {COLUMNS},
       position(q.term IN lower(title)) > 0 AS in_title,
       position(q.term IN search_text) > 0 AS phrase,
       ts_rank(tsv, q.qs || q.qr || q.qe) AS rank
FROM fragments, q
WHERE workspace = %(workspace)s AND %(profile)s = ANY(readers)
  AND (%(type)s::text IS NULL OR type = %(type)s)
  AND (%(tag)s::text IS NULL OR %(tag)s = ANY(tags))
  AND (position(q.term IN search_text) > 0 OR tsv @@ q.qs OR tsv @@ q.qr OR tsv @@ q.qe)
ORDER BY in_title DESC, phrase DESC, rank DESC, id
LIMIT 25
"""

# Every readable passage of the workspace with its similarity: their spread is the base of the z-score.
# Title-only fragments (an empty page) carry no passage to compare and are left to text search.
VECTOR_SQL = f"""
SELECT {COLUMNS}, 1 - ((CASE WHEN %(bilingual)s AND lang <> %(language)s
    THEN coalesce(translated_embedding, embedding) ELSE embedding END) <=> %(vector)s) AS similarity
FROM fragments
WHERE workspace = %(workspace)s AND %(profile)s = ANY(readers) AND embedding IS NOT NULL AND body <> ''
ORDER BY similarity DESC, id
"""


def keep(candidates: list[dict], gate: float, floor: float, band: float, minimum: float) -> set[str]:
    """ADR 0078: nothing unless the best z clears the gate; then every candidate within the band below it
    that also clears the z floor and the similarity floor."""
    if not candidates:
        return set()
    top = max(c["z"] for c in candidates)
    if top < gate:
        return set()
    bar = max(floor, top - band)
    return {c["id"] for c in candidates if c["z"] >= bar and c["similarity"] >= minimum}


def query_language(text: str) -> str:
    cyrillic = len(re.findall(r"[а-яё]", text.lower()))
    latin = len(re.findall(r"[a-z]", text.lower()))
    return "ru" if cyrillic >= latin else "en"


@dataclass
class Outcome:
    results: list[dict]
    ai: str
    ai_reason: str | None = None
    semantic: list[dict] = field(default_factory=list)  # every candidate with its score, for the evaluation

    exact: dict = field(default_factory=dict)

    def response(self) -> dict:
        body = {"results": self.results, "ai": self.ai, "references": False}
        if self.ai_reason:
            body["aiReason"] = self.ai_reason
        return body


def _row(row) -> dict:
    keys = ["id", "type", "title", "body", "lang", "readers", "tags", "origin", "extra"]
    return dict(zip(keys, row[: len(keys)]))


def _lines(books: Books, fragment: dict) -> list[str]:
    origin = fragment["origin"]
    if origin.get("kind") == "pdf":
        return books.page_lines(origin["book"], origin["page"])
    return [fragment["body"]]


def _exact_mark(books: Books, fragment: dict, term: str) -> str | None:
    """The matched words as they appear in one line of the original, or the fragment's anchor."""
    for line in _lines(books, fragment):
        index = line.lower().find(term)
        if index >= 0:
            return line[index : index + len(term)]
    return fragment["origin"].get("anchor") if fragment["origin"].get("kind") == "pdf" else None


def _comments(connection, workspace: str, book: str, page: int, profile: str, owner: bool) -> list[dict]:
    rows = connection.execute(
        """SELECT id, author, audience, body, page, fragment FROM comments
        WHERE workspace = %s AND book = %s AND page = %s AND (%s OR audience = 'group' OR account = %s)
        ORDER BY id""",
        (workspace, book, page, owner, profile),
    ).fetchall()
    return [
        {"id": r[0], "author": r[1], "audience": r[2], "text": r[3], "page": r[4], "fragment": r[5]} for r in rows
    ]


def search(
    connection: psycopg.Connection,
    books: Books,
    profiles: Profiles,
    profile: str,
    workspace: str,
    q: str,
    type: str | None = None,
    tag: str | None = None,
    embedder: Embedder | None = None,
    variant: str = VARIANT,
) -> Outcome:
    embedder = embedder or Embedder()
    config = settings()
    language = query_language(q)
    bilingual = variant in ("C", "D")
    role = profiles.role(profile, workspace)
    term = q.strip().lower()
    if not term:
        # An empty query never reaches the model.
        return Outcome([], "available" if embedder.configured else "missing")

    scope = {"workspace": workspace, "profile": profile, "type": type, "tag": tag}
    exact = {}
    for row in connection.execute(TEXT_SQL, {**scope, "q": q.strip()}).fetchall():
        fragment = _row(row)
        exact[fragment["id"]] = fragment | {"mark": _exact_mark(books, fragment, term)}

    ai, reason, candidates = "available", None, []
    try:
        result = embedder.embed([q.strip()], "query")
        built = meta(connection)
        if built.get("format") != INDEX_FORMAT or (built.get("model"), built.get("revision")) != (result["model"], result["revision"]):
            ai, reason = "failed", "index-stale"
        else:
            vector = np.array(result["vectors"][0], dtype=np.float32)
            rows = connection.execute(VECTOR_SQL, {
                "workspace": workspace, "profile": profile, "vector": vector,
                "language": language, "bilingual": bilingual,
            }).fetchall()
            # A/B correct the original language bias. C/D compare query-language
            # representations, so their global z preserves cosine order.
            groups: dict[str, list[float]] = {}
            for row in rows:
                groups.setdefault(row[4], []).append(float(row[-1]))
            overall = statistics.fmean(float(row[-1]) for row in rows) if rows else 0.0
            centre = {
                lang: statistics.fmean(values) if not bilingual and len(values) >= 3 else overall for lang, values in groups.items()
            }
            centred = [float(row[-1]) - centre[row[4]] for row in rows]
            spread = statistics.pstdev(centred) if len(centred) > 1 else 0.0
            for row, offset in zip(rows, centred):
                similarity = float(row[-1])
                z = offset / spread if spread else 0.0
                candidates.append(_row(row) | {"similarity": similarity, "z": z})
            kept = select(candidates, variant, config.semantic_gate, config.semantic_z, config.semantic_band, config.semantic_min)
            for fragment in candidates:
                fragment["kept"] = fragment["id"] in kept
    except EmbedderError as error:
        ai = "missing" if error.reason == "not-configured" else "failed"
        reason = error.reason

    scores = {item["id"]: item["similarity"] for item in candidates}
    merged = merge(exact, candidates, language, variant, type, tag)
    rules = {
        row[1]["replaces"]["fragment"]: row[0]
        for row in connection.execute(
            """SELECT title, extra FROM fragments WHERE workspace = %s AND %s = ANY(readers)
            AND extra ? 'replaces'""",
            (workspace, profile),
        ).fetchall()
    }
    hits = []
    for fragment, match in merged:
        origin, extra = fragment["origin"], fragment["extra"]
        hit = {
            "id": fragment["id"],
            "type": fragment["type"],
            "title": fragment["title"],
            "excerpt": fragment["body"] or fragment["title"],
            "match": match,
            "lang": fragment["lang"],
            "tags": fragment["tags"],
        }
        if fragment["tags"]:
            hit["tag"] = fragment["tags"][0]
        if fragment.get("mark"):
            hit["mark"] = fragment["mark"]
        if fragment["id"] in scores:
            hit["score"] = round(scores[fragment["id"]], 4)
        if extra.get("source"):
            hit["source"] = extra["source"]
        if origin.get("kind") == "pdf":
            hit["book"], hit["page"] = origin["book"], origin["page"]
            if fragment["id"] in rules:
                hit["replacedBy"] = rules[fragment["id"]]
            comments = _comments(connection, workspace, origin["book"], origin["page"], profile, role == "owner")
            if comments:
                hit["comments"] = comments
        else:
            hit["material"] = origin.get("material")
        if extra.get("houseRule"):
            hit["houseRule"] = True
            replaces = extra.get("replaces")
            # «Заменяет» only for readers of the original (S07-S11).
            if replaces and books.readable(workspace, replaces["book"], role):
                hit["replaces"] = replaces["label"]
                hit["replacement"] = {
                    "target": replaces["book"],
                    "page": replaces["page"],
                    "mark": replaces["mark"],
                    "kind": "pdf",
                }
        hits.append(hit)
    return Outcome(hits, ai, reason, candidates, exact)


def select(candidates, variant, gate, floor, band, minimum):
    if variant in ("B", "D"):
        if not candidates or max(c["z"] for c in candidates) < gate:
            return set()
        return {c["id"] for c in candidates}
    return keep(candidates, gate, floor, band, minimum)


def merge(exact, candidates, language, variant, type=None, tag=None):
    """Shared by the API and the tuning replay, including exact precedence and house rules."""
    semantic = sorted(
        (
            item
            for item in candidates
            if item["kept"] and (not type or item["type"] == type) and (not tag or tag in item["tags"])
        ),
        key=lambda item: -item["z"],
    )[:3 if variant in ("B", "D") else SEMANTIC_LIMIT]

    merged: list[tuple[dict, str]] = [(fragment, "exact") for fragment in exact.values()]
    for item in semantic:
        if item["id"] in exact:
            continue  # one fragment, once; the exact match keeps its label
        merged.append((item | {"mark": item["origin"].get("anchor")}, "crossLanguage" if item["lang"] != language else "semantic"))
    # The linked house rule ranks first (MVP-11); the rest keep exact-then-semantic order.
    merged.sort(key=lambda pair: not pair[0]["extra"].get("houseRule"))
    return merged
