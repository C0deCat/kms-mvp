"""PostgreSQL schema: fragments with full-text, trigram and vector columns (ADR 0075)."""

from __future__ import annotations

import psycopg
from pgvector.psycopg import register_vector

from .config import MODEL_DIM, settings

SCHEMA = f"""
CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE TABLE IF NOT EXISTS index_meta (key text PRIMARY KEY, value text NOT NULL);
CREATE TABLE IF NOT EXISTS fragments (
  id text PRIMARY KEY,
  workspace text NOT NULL,
  type text NOT NULL,
  title text NOT NULL,
  body text NOT NULL,
  lang text NOT NULL,
  readers text[] NOT NULL,
  tags text[] NOT NULL DEFAULT '{{}}',
  origin jsonb NOT NULL,
  extra jsonb NOT NULL DEFAULT '{{}}',
  content_hash text NOT NULL,
  search_text text GENERATED ALWAYS AS (lower(title || ' ' || body)) STORED,
  tsv tsvector GENERATED ALWAYS AS (
    to_tsvector('simple', title || ' ' || body)
    || to_tsvector('russian', title || ' ' || body)
    || to_tsvector('english', title || ' ' || body)
  ) STORED,
  embedding vector({MODEL_DIM}),
  embedded_hash text
);
ALTER TABLE fragments ADD COLUMN IF NOT EXISTS translated_embedding vector({MODEL_DIM});
ALTER TABLE fragments ADD COLUMN IF NOT EXISTS translated_hash text;
CREATE INDEX IF NOT EXISTS fragments_scope ON fragments (workspace);
CREATE INDEX IF NOT EXISTS fragments_tsv ON fragments USING gin (tsv);
CREATE INDEX IF NOT EXISTS fragments_trgm ON fragments USING gin (search_text gin_trgm_ops);
CREATE TABLE IF NOT EXISTS comments (
  workspace text NOT NULL,
  book text NOT NULL,
  id text NOT NULL,
  account text NOT NULL,
  author text NOT NULL,
  audience text NOT NULL,
  body text NOT NULL,
  page integer NOT NULL,
  fragment text NOT NULL,
  PRIMARY KEY (workspace, book, id, account)
);
"""
# No vector index: the corpus is small, and an exact scan keeps the access filter ahead of ranking.


def connect(url: str | None = None) -> psycopg.Connection:
    connection = psycopg.connect(url or settings().database_url, autocommit=True)
    init(connection)
    register_vector(connection)
    return connection


def init(connection: psycopg.Connection) -> None:
    connection.execute(SCHEMA)


def meta(connection: psycopg.Connection) -> dict[str, str]:
    return dict(connection.execute("SELECT key, value FROM index_meta").fetchall())
