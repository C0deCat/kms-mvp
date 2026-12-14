# 0075. Build the Search Service on FastAPI and PostgreSQL with pgvector

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

The practical work 2 architecture ([summary](../sources/2026-practical-work-2-architecture.md)) names FastAPI and PostgreSQL with full-text search and pgvector, with one embedding model version per index. The user chose that stack on 2026-12-14 over a local SQLite index.

## Decision

- `services/search/` holds a Python 3.13 package, `kms_search`, managed with uv. It has two processes:
  - The **API** on port 8010 serves search, search access, PDF originals and comments, demo sign-in and health.
  - The **embedder** on port 8011 is described in [ADR 0076](0076-embedding-model-and-evaluation.md).
- PostgreSQL 17 with `vector` and `pg_trgm` runs from `services/search/compose.yaml` (`pgvector/pgvector:pg17`, port 5433, a named volume).
- **Fragments** have one table. Each row holds:
  - the stable ID, workspace, type, title, text, language and tags
  - readers, an array of profile IDs
  - the original's address: page or record ID, book and page, and the text anchor
  - the replaced target, and a content hash
  - a generated `tsvector` over the simple, Russian and English configurations
  - a `vector(768)` embedding
- `index_meta` records the model, revision and dimension of the vectors.
- **Text matching** ignores case. A fragment matches through a substring of the title or text (part of a title, an exact phrase) or through the full-text query in any of the three configurations. Ranking puts title matches first, then phrase matches, then `ts_rank`.
- **Semantic matching** orders fragments by cosine distance to the query vector and applies the calibrated cut-off of ADR 0076.
- **Access.** Both kinds of matching filter by workspace and readers in the `WHERE` clause before ranking. Type and tag filters are optional query parameters.
- **Merging.** Results merge by fragment ID, and an exact match keeps `exact`. The house rule that replaces a fragment is kept in its own workspace and flagged `houseRule`.
- **Corpus.** `packages/corpus/` holds `books.json`, the page text of the demo PDFs, which both the MSW `bookBytes` and the service's PDF generator read. A build step exports notes and records from the MSW seed into `corpus.json`.
- **Indexing.** `kms-search index` upserts by ID, embeds only new or changed fragments and deletes fragments missing from the corpus. `--rebuild` re-embeds everything.

## Alternatives

- SQLite FTS5 with vectors scored in Python: no Docker, but further from the PW2 architecture. The user declined it.

## Consequences

- Running service mode needs Docker Desktop.
- One corpus file feeds both PDFs and the index, so a quote can be checked against the opened document.
