"""Fixtures: a separate test database, the real corpus, and a deterministic fake embedder."""

from __future__ import annotations

import copy
import os
import re
import zlib

import numpy as np
import psycopg
import pytest

from kms_search.config import MODEL_DIM, settings
from kms_search.corpus import Books, Profiles, fragments
from kms_search.db import connect
from kms_search.embedder import Embedder, EmbedderError
from kms_search.indexer import index, seed_comments

TEST_URL = os.environ.get("KMS_TEST_DATABASE_URL", "postgresql://kms:kms@127.0.0.1:5433/kms_test")


class FakeEmbedder:
    """An imitation for plumbing tests: hashed bag of words, no language understanding."""

    configured = True
    url = "fake"

    def __init__(self, model: str = "fake/bow", revision: str = "1", fail: str | None = None):
        self.identity = {"model": model, "revision": revision, "dim": MODEL_DIM}
        self.fail = fail
        self.calls: list[tuple[list[str], str]] = []

    def health(self):
        return self.identity

    def embed(self, texts, kind, timeout=None):
        self.calls.append((list(texts), kind))
        if self.fail:
            raise EmbedderError(self.fail)
        vectors = []
        for text in texts:
            vector = np.full(MODEL_DIM, 1e-3, dtype=np.float32)
            for token in re.findall(r"\w+", text.lower()):
                vector[zlib.crc32(token.encode("utf-8")) % MODEL_DIM] += 1.0
            vectors.append((vector / np.linalg.norm(vector)).tolist())
        return {**self.identity, "vectors": vectors}


def _ensure_database():
    admin = TEST_URL.rsplit("/", 1)[0] + "/kms"
    name = TEST_URL.rsplit("/", 1)[1]
    with psycopg.connect(admin, autocommit=True) as connection:
        if not connection.execute("SELECT 1 FROM pg_database WHERE datname = %s", (name,)).fetchone():
            connection.execute(f'CREATE DATABASE "{name}"')


@pytest.fixture(autouse=True)
def fake_scale(monkeypatch):
    """The tuned cut-off fits e5 scores. The fake embedder keeps one fixed rule: every candidate with z ≥ 2.2."""
    monkeypatch.setenv("KMS_SEMANTIC_MIN", "0")
    monkeypatch.setenv("KMS_SEMANTIC_GATE", "2.2")
    monkeypatch.setenv("KMS_SEMANTIC_Z", "2.2")
    monkeypatch.setenv("KMS_SEMANTIC_BAND", "10")


@pytest.fixture
def connection():
    _ensure_database()
    raw = psycopg.connect(TEST_URL, autocommit=True)
    raw.execute("DROP TABLE IF EXISTS fragments, index_meta, comments")
    raw.close()
    connection = connect(TEST_URL)
    yield connection
    connection.close()


@pytest.fixture
def corpus():
    return copy.deepcopy(fragments(settings().corpus))


@pytest.fixture
def books():
    return Books(settings().books)


@pytest.fixture
def profiles():
    return Profiles(settings().profiles)


@pytest.fixture
def fake():
    return FakeEmbedder()


@pytest.fixture
def indexed(connection, corpus, fake, books, profiles):
    index(connection, corpus, fake)
    seed_comments(connection, books, profiles)
    return connection


@pytest.fixture
def real(connection, corpus, books, profiles, monkeypatch):
    """The real embedder process, when it runs; these tests are skipped otherwise."""
    for name in ("KMS_SEMANTIC_MIN", "KMS_SEMANTIC_GATE", "KMS_SEMANTIC_Z", "KMS_SEMANTIC_BAND"):
        monkeypatch.delenv(name)
    embedder = Embedder()
    try:
        embedder.health()
    except EmbedderError as error:
        pytest.skip(f"real embedder {error.reason}: start it with npm run search:model")
    index(connection, corpus, embedder)
    seed_comments(connection, books, profiles)
    return embedder


@pytest.fixture
def client(indexed, fake, monkeypatch):
    from fastapi.testclient import TestClient

    from kms_search.app import create_app

    monkeypatch.setenv("KMS_DEMO_SIGNIN", "1")
    app = create_app(embedder=fake, database_url=TEST_URL)
    return TestClient(app)


def sign_in(client, profile):
    response = client.post("/api/search-session", json={"profile": profile})
    assert response.status_code == 200
    return client
