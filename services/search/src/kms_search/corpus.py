"""The corpus, the demo profiles and book access, all read from the repository's data files."""

from __future__ import annotations

import hashlib
import json
from functools import lru_cache
from pathlib import Path


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def fragments(path: Path) -> list[dict]:
    return load_json(path)["fragments"]


def content_hash(fragment: dict) -> str:
    return digest(json.dumps([embedding_text(fragment), fragment.get("translation")], ensure_ascii=False))


def digest(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def embedding_text(fragment: dict) -> str:
    return fragment["title"] + ". " + fragment["text"] if fragment["text"] else fragment["title"]


class Profiles:
    def __init__(self, path: Path):
        self.data = load_json(path)["profiles"]

    def exists(self, profile: str) -> bool:
        return profile in self.data

    def role(self, profile: str, workspace: str) -> str | None:
        return self.data.get(profile, {}).get("workspaces", {}).get(workspace)

    def name(self, profile: str) -> str:
        return self.data[profile]["name"]


@lru_cache(maxsize=4)
def _books(path: str) -> dict:
    return load_json(Path(path))


class Books:
    def __init__(self, path: Path):
        self.data = _books(str(path))

    def book(self, book: str) -> dict | None:
        return self.data["books"].get(book)

    def readable(self, workspace: str, book: str, role: str | None) -> bool:
        """Book access mirrors the corpus readers: `owner` books only for owners, `members` for any member."""
        access = self.data["libraries"].get(workspace, {}).get(book)
        if not role or not access:
            return False
        return access == "members" or role == "owner"

    def readable_books(self, workspace: str, role: str | None) -> list[str]:
        return [book for book in self.data["libraries"].get(workspace, {}) if self.readable(workspace, book, role)]

    def page_lines(self, book: str, page: int) -> list[str]:
        data = self.book(book) or {}
        for passage in data.get("passages", []):
            if passage["page"] == page:
                return [passage["heading"], *passage["lines"]]
        return list(self.data["filler"])
