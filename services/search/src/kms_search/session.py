"""Demo sign-in (ADR 0077): an HMAC-signed cookie naming a server-defined profile."""

from __future__ import annotations

import hashlib
import hmac
import secrets

COOKIE = "kms_search_session"


class Sessions:
    def __init__(self, secret: bytes | None = None):
        self.secret = secret or secrets.token_bytes(32)

    def _sign(self, profile: str) -> str:
        return hmac.new(self.secret, profile.encode("utf-8"), hashlib.sha256).hexdigest()

    def issue(self, profile: str) -> str:
        return profile + "." + self._sign(profile)

    def read(self, value: str | None) -> str | None:
        if not value or "." not in value:
            return None
        profile, signature = value.rsplit(".", 1)
        return profile if hmac.compare_digest(signature, self._sign(profile)) else None
