"""The embedder process: multilingual-e5-base loaded offline from the local cache (ADR 0076)."""

from __future__ import annotations

import os
from typing import Literal

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from .config import MODEL_DIM, MODEL_ID, MODEL_REVISION, settings

PREFIX = {"query": "query: ", "passage": "passage: "}
# Only what sentence-transformers needs; the loader asks for the same files offline.
FILES = ["*.json", "*.txt", "model.safetensors", "sentencepiece.bpe.model", "1_Pooling/*"]


def fetch_model() -> str:
    """Download the pinned revision once into the gitignored cache."""
    from huggingface_hub import snapshot_download

    return snapshot_download(
        MODEL_ID,
        revision=MODEL_REVISION,
        cache_dir=str(settings().models),
        allow_patterns=FILES,
    )


def load_model():
    os.environ.setdefault("HF_HUB_OFFLINE", "1")
    from huggingface_hub import snapshot_download
    from sentence_transformers import SentenceTransformer

    try:
        path = snapshot_download(
            MODEL_ID,
            revision=MODEL_REVISION,
            cache_dir=str(settings().models),
            allow_patterns=FILES,
            local_files_only=True,
        )
    except Exception as error:  # noqa: BLE001 - explain how to recover
        raise SystemExit(
            f"{MODEL_ID}@{MODEL_REVISION[:7]} is not in {settings().models}. Run: uv run kms-search fetch-model"
        ) from error
    return SentenceTransformer(path, device="cpu")


class EmbedRequest(BaseModel):
    texts: list[str] = Field(min_length=1, max_length=256)
    kind: Literal["query", "passage"]


def create_embedder(model=None) -> FastAPI:
    app = FastAPI(title="KMS embedder")
    state: dict = {"model": model}

    def current():
        if state["model"] is None:
            state["model"] = load_model()
        return state["model"]

    identity = {"model": MODEL_ID, "revision": MODEL_REVISION, "dim": MODEL_DIM}

    @app.get("/health")
    def health():
        current()
        return identity

    @app.post("/embed")
    def embed(body: EmbedRequest):
        try:
            vectors = current().encode(
                [PREFIX[body.kind] + text for text in body.texts], normalize_embeddings=True
            )
        except Exception as error:  # noqa: BLE001
            raise HTTPException(500, "encode failed") from error
        return {**identity, "vectors": [vector.tolist() for vector in vectors]}

    return app
