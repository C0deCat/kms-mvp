"""`kms-search index`: upsert the corpus by ID, embed new or changed fragments, drop removed ones."""

from __future__ import annotations

import json

import numpy as np
import psycopg

from .corpus import content_hash, embedding_text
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
    identity = embedder.health()
    current = meta(connection)
    model_changed = current.get("model") != identity["model"] or current.get("revision") != identity["revision"]
    if model_changed and current and not rebuild:
        raise SystemExit(
            f"The index was built with {current.get('model')}@{current.get('revision', '')[:7]}, "
            f"the embedder runs {identity['model']}@{identity['revision'][:7]}. Run: kms-search index --rebuild"
        )
    ids = [fragment["id"] for fragment in fragments]
    removed = connection.execute("DELETE FROM fragments WHERE NOT (id = ANY(%s)) RETURNING id", (ids,)).fetchall()
    existing = dict(connection.execute("SELECT id, embedded_hash FROM fragments").fetchall())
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
    stale = [
        fragment
        for fragment in fragments
        if rebuild or model_changed or existing.get(fragment["id"]) != content_hash(fragment)
    ]
    for start in range(0, len(stale), 32):
        batch = stale[start : start + 32]
        result = embedder.embed([embedding_text(item) for item in batch], "passage", timeout=300)
        for fragment, vector in zip(batch, result["vectors"]):
            connection.execute(
                "UPDATE fragments SET embedding = %s, embedded_hash = %s WHERE id = %s",
                (np.array(vector, dtype=np.float32), content_hash(fragment), fragment["id"]),
            )
    for key in ("model", "revision", "dim"):
        connection.execute(
            "INSERT INTO index_meta (key, value) VALUES (%s, %s) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value",
            (key, str(identity[key])),
        )
    total = connection.execute("SELECT count(*) FROM fragments").fetchone()[0]
    return {"fragments": total, "upserted": upserted, "embedded": len(stale), "removed": len(removed)}
