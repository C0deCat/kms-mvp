"""The API's client for the embedder process. Errors carry the reason the API reports."""

from __future__ import annotations

from typing import Literal

import httpx

from .config import settings

Reason = Literal["not-configured", "unreachable", "timeout", "error"]


class EmbedderError(Exception):
    def __init__(self, reason: Reason):
        super().__init__(reason)
        self.reason = reason


class Embedder:
    def __init__(self, url: str | None = None, timeout: float | None = None, transport=None):
        config = settings()
        self.url = config.embedder_url if url is None else url.rstrip("/")
        self.timeout = config.embedder_timeout if timeout is None else timeout
        self.transport = transport

    @property
    def configured(self) -> bool:
        return bool(self.url)

    def _client(self, timeout: float):
        return httpx.Client(base_url=self.url, timeout=timeout, transport=self.transport)

    def embed(self, texts: list[str], kind: str, timeout: float | None = None) -> dict:
        if not self.configured:
            raise EmbedderError("not-configured")
        try:
            with self._client(timeout or self.timeout) as client:
                response = client.post("/embed", json={"texts": texts, "kind": kind})
                response.raise_for_status()
                return response.json()
        except httpx.TimeoutException as error:
            raise EmbedderError("timeout") from error
        except httpx.TransportError as error:
            raise EmbedderError("unreachable") from error
        except (httpx.HTTPStatusError, ValueError) as error:
            raise EmbedderError("error") from error

    def health(self) -> dict:
        if not self.configured:
            raise EmbedderError("not-configured")
        try:
            with self._client(self.timeout) as client:
                response = client.get("/health")
                response.raise_for_status()
                return response.json()
        except httpx.TimeoutException as error:
            raise EmbedderError("timeout") from error
        except httpx.TransportError as error:
            raise EmbedderError("unreachable") from error
        except (httpx.HTTPStatusError, ValueError) as error:
            raise EmbedderError("error") from error
