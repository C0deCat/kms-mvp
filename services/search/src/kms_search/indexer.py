"""`kms-search index`: upsert the corpus by ID, embed new or changed fragments, drop removed ones."""

from __future__ import annotations

import json

import numpy as np
import psycopg

from .config import INDEX_FORMAT
from .corpus import content_hash, digest, embedding_text
from .db import meta
from .embedder import Embedder

DEFAULT_COMMENTS = [
    {
        "id": "rest-group",
        "account": "owner",
        "audience": "group",
        "body": "В пути действует домашнее правило.",
        "page": 181,
    },
    {
        "id": "rest-private",
        "account": "owner",
        "audience": "private",
        "body": "Проверить заметки перед сессией.",
        "page": 181,
    },
]


def seed_comments(connection: psycopg.Connection, books, profiles) -> None:
    fragment = None
    for passage in books.book("rest")["passages"]:
        if passage["page"] == 181:
            fragment = passage["heading"] + ". " + " ".join(passage["lines"])
    for workspace in ("campaign",):
        for item in DEFAULT_COMMENTS:
            connection.execute(
                """INSERT INTO comments (workspace, book, id, account, author, audience, body, page, fragment)
                VALUES (%s, 'rest', %s, %s, %s, %s, %s, %s, %s) ON CONFLICT DO NOTHING""",
                (
                    workspace,
                    item["id"],
                    item["account"],
                    profiles.name(item["account"]),
                    item["audience"],
                    item["body"],
                    item["page"],
                    fragment,
                ),
            )


def index(connection: psycopg.Connection, fragments: list[dict], embedder: Embedder, rebuild: bool = False) -> dict:
    """Returns counts of what changed, so a repeated load can show it created no copies."""
    with connection.transaction():
        return _build(connection, fragments, embedder, rebuild)


def _build(connection, fragments, embedder, rebuild):
    identity = dict(embedder.health(), format=INDEX_FORMAT)
    current = meta(connection)
    model_changed = current.get("model") != identity["model"] or current.get("revision") != identity["revision"]
    if current and current.get("format") != INDEX_FORMAT and not rebuild:
        raise SystemExit("Index format changed. Run: kms-search index --rebuild")
    if model_changed and current and not rebuild:
        raise SystemExit(
            f"The index was built with {current.get('model')}@{current.get('revision', '')[:7]}, "
            f"the embedder runs {identity['model']}@{identity['revision'][:7]}. Run: kms-search index --rebuild"
        )
    ids = [fragment["id"] for fragment in fragments]
    removed = connection.execute("DELETE FROM fragments WHERE NOT (id = ANY(%s)) RETURNING id", (ids,)).fetchall()
    existing = {row[0]: row[1:] for row in connection.execute(
        "SELECT id, embedded_hash, translated_hash FROM fragments"
    )}
    upserted = 0
    for fragment in fragments:
        extra = {key: fragment[key] for key in ("source", "label", "houseRule", "replaces") if key in fragment}
        connection.execute(
            """INSERT INTO fragments (id, workspace, type, title, body, lang, readers, tags, origin, extra, content_hash)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            ON CONFLICT (id) DO UPDATE SET workspace = EXCLUDED.workspace, type = EXCLUDED.type,
              title = EXCLUDED.title, body = EXCLUDED.body, lang = EXCLUDED.lang, readers = EXCLUDED.readers,
              tags = EXCLUDED.tags, origin = EXCLUDED.origin, extra = EXCLUDED.extra,
              content_hash = EXCLUDED.content_hash""",
            (
                fragment["id"],
                fragment["workspace"],
                fragment["type"],
                fragment["title"],
                fragment["text"],
                fragment["lang"],
                fragment["readers"],
                fragment["tags"],
                json.dumps(fragment["origin"], ensure_ascii=False),
                json.dumps(extra, ensure_ascii=False),
                content_hash(fragment),
            ),
        )
        upserted += 1
    changed = set()
    jobs = []
    for fragment in fragments:
        key = fragment["id"]
        original, translated = existing.get(key, (None, None))
        text = embedding_text(fragment)
        if rebuild or original != digest(text):
            jobs.append((key, text, False))
        translation = fragment.get("translation")
        if translation and (rebuild or translated != digest(translation)):
            jobs.append((key, translation, True))
        elif not translation and translated:
            connection.execute("UPDATE fragments SET translated_embedding=NULL, translated_hash=NULL WHERE id=%s", (key,))
    for start in range(0, len(jobs), 32):
        batch = jobs[start : start + 32]
        result = embedder.embed([text for _, text, _ in batch], "passage", timeout=300)
        if any(result[k] != identity[k] for k in ("model", "revision", "dim")):
            raise ValueError("Embedder changed during indexing")
        for (key, text, translated), vector in zip(batch, result["vectors"], strict=True):
            changed.add(key)
            connection.execute(
                "UPDATE fragments SET translated_embedding=%s, translated_hash=%s WHERE id=%s" if translated else
                "UPDATE fragments SET embedding=%s, embedded_hash=%s WHERE id=%s",
                (np.array(vector, dtype=np.float32), digest(text), key),
            )
    for key in ("model", "revision", "dim", "format"):
        connection.execute(
            "INSERT INTO index_meta (key, value) VALUES (%s, %s) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value",
            (key, str(identity[key])),
        )
    total = connection.execute("SELECT count(*) FROM fragments").fetchone()[0]
    return {"fragments": total, "upserted": upserted, "embedded": len(changed), "removed": len(removed)}
