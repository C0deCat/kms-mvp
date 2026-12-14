"""PW4-02: the corpus fields, its coverage, and PDFs that say what the index quotes."""

import io
import shutil
import subprocess

import pytest
from pypdf import PdfReader

from kms_search.config import ROOT
from kms_search.pdfgen import book_bytes


def test_corpus(corpus, profiles, books):
    ids = [item["id"] for item in corpus]
    assert len(ids) == len(set(ids)), "fragment IDs are unique"
    for item in corpus:
        for key in ("id", "workspace", "type", "title", "text", "lang", "readers", "tags", "origin"):
            assert key in item, (item["id"], key)
        assert item["lang"] in ("ru", "en")
        assert item["readers"] and all(profiles.exists(p) for p in item["readers"])
        assert all(profiles.role(p, item["workspace"]) for p in item["readers"]), item["id"]
        origin = item["origin"]
        assert origin["anchor"]
        if item["type"] == "pdf":
            assert origin["book"] and origin["page"]
            assert origin["anchor"] in books.page_lines(origin["book"], origin["page"])
        else:
            assert origin["material"]
    kinds = {item["type"] for item in corpus}
    assert {"pages", "databases", "pdf", "audio"} <= kinds
    assert any(item.get("houseRule") and item.get("replaces") for item in corpus), "the house rule"
    topics = {item["title"] for item in corpus if item["type"] == "pdf" and item["workspace"] == "campaign"}
    assert len(topics) >= 5
    assert {item["workspace"] for item in corpus} == {"campaign", "one-shots"}
    closed = [item for item in corpus if item["readers"] == ["owner"]]
    assert any(item["type"] == "pdf" for item in closed) and any(item["type"] == "pages" for item in closed)


def test_pdf_matches_corpus(corpus, books):
    """PW4-02c: the excerpt of every PDF fragment is the text of that page of the served original."""
    readers = {}
    for item in corpus:
        if item["type"] != "pdf":
            continue
        book, page = item["origin"]["book"], item["origin"]["page"]
        if book not in readers:
            readers[book] = PdfReader(io.BytesIO(book_bytes(books, book)))
        lines = [line.strip() for line in readers[book].pages[page - 1].extract_text().splitlines()]
        lines = [line for line in lines if line and line != str(page)]
        assert lines[0] == item["origin"]["anchor"]
        assert item["text"] == lines[0] + ". " + " ".join(lines[1:]), item["id"]


@pytest.mark.skipif(not shutil.which("npm"), reason="Node is not installed")
def test_corpus_is_current():
    result = subprocess.run("npm run corpus:check", cwd=ROOT, shell=True, capture_output=True, text=True)
    assert result.returncode == 0, result.stdout + result.stderr
