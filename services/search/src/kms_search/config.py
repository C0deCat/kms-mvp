"""Service settings, read from the environment each time so tests and the CLI can override them."""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

SERVICE = Path(__file__).resolve().parents[2]
ROOT = SERVICE.parents[1]

MODEL_ID = "intfloat/multilingual-e5-base"
MODEL_REVISION = "d128750597153bb5987e10b1c3493a34e5a4502a"
MODEL_DIM = 768

# Semantic cut-off (ADR 0076): tuned only on eval/tuning.json with `kms-search tune` on 2026-12-14:
# z is taken after centring each similarity on its language mean; 8 of 9 relevant targets in the top three
# and no result kept across five irrelevant queries.
SEMANTIC_MIN = 0.75
SEMANTIC_Z = 2.2
SEMANTIC_LIMIT = 8


@dataclass(frozen=True)
class Settings:
    database_url: str
    embedder_url: str
    embedder_timeout: float
    corpus: Path
    books: Path
    profiles: Path
    demo_signin: bool
    semantic_min: float
    semantic_z: float
    models: Path


def settings() -> Settings:
    env = os.environ.get
    return Settings(
        database_url=env("KMS_DATABASE_URL", "postgresql://kms:kms@127.0.0.1:5433/kms"),
        # An empty value means no embedder is configured: ai = missing.
        embedder_url=env("KMS_EMBEDDER_URL", "http://127.0.0.1:8011").rstrip("/"),
        embedder_timeout=float(env("KMS_EMBEDDER_TIMEOUT", "3")),
        corpus=Path(env("KMS_CORPUS", str(ROOT / "packages/corpus/corpus.json"))),
        books=Path(env("KMS_BOOKS", str(ROOT / "packages/corpus/books.json"))),
        profiles=Path(env("KMS_PROFILES", str(SERVICE / "profiles.json"))),
        demo_signin=env("KMS_DEMO_SIGNIN", "0") == "1",
        semantic_min=float(env("KMS_SEMANTIC_MIN", str(SEMANTIC_MIN))),
        semantic_z=float(env("KMS_SEMANTIC_Z", str(SEMANTIC_Z))),
        models=Path(env("KMS_MODELS", str(SERVICE / ".models"))),
    )
