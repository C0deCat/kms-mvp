"""PW4-01, PW4-07b and PW4-07d at the HTTP layer."""

import json
from pathlib import Path

from conftest import sign_in


def test_identity_ignores_demo_headers(client):
    owner_header = {"x-kms-demo-account": "owner", "x-kms-demo-scenario": "owner"}
    assert client.get("/api/workspaces/campaign/search?q=short rest", headers=owner_header).status_code == 401
    sign_in(client, "boris")
    body = client.get("/api/workspaces/campaign/search?q=short rest", headers=owner_header).json()
    assert not [hit for hit in body["results"] if hit["type"] == "pdf"]
    assert client.get("/api/workspaces/campaign/search-access", headers=owner_header).json() == {
        "pdfs": ["chronicle"],
        "files": [],
    }
    assert client.get("/api/workspaces/one-shots/search?q=rest").status_code == 404


def test_signin_rules(client, monkeypatch):
    assert client.post("/api/search-session", json={"profile": "mallory"}).status_code == 400
    forged = client.get("/api/workspaces/campaign/search?q=x", cookies={"kms_search_session": "owner.0000"})
    assert forged.status_code == 401


def test_signin_disabled(indexed, fake, monkeypatch):
    from fastapi.testclient import TestClient

    from conftest import TEST_URL
    from kms_search.app import create_app

    monkeypatch.delenv("KMS_DEMO_SIGNIN", raising=False)
    client = TestClient(create_app(embedder=fake, database_url=TEST_URL))
    assert client.post("/api/search-session", json={"profile": "owner"}).status_code == 404


def test_closed_original(client):
    sign_in(client, "boris")
    for path in ("/api/workspaces/campaign/pdf/dmg", "/api/workspaces/campaign/pdf/dmg/content",
                 "/api/workspaces/campaign/pdf/rest/content"):
        response = client.get(path)
        assert response.status_code == 404 and response.json() == {"code": "missing"}, path
    comment = {"id": "c1", "audience": "group", "page": 120, "fragment": "x", "text": "hi"}
    assert client.post("/api/workspaces/campaign/pdf/dmg/comments", json=comment).status_code == 404
    document = client.get("/api/workspaces/campaign/pdf/chronicle").json()
    assert document["pages"] == 212 and document["comments"] == []
    sign_in(client, "owner")
    assert client.get("/api/workspaces/campaign/pdf/dmg/content").headers["content-type"] == "application/pdf"
    assert len(client.get("/api/workspaces/campaign/pdf/rest").json()["comments"]) == 2


def test_comments_follow_audience(client):
    sign_in(client, "anya")
    comment = {"id": "a1", "audience": "private", "page": 42, "fragment": "Соляной рынок", "text": "Проверить цены"}
    assert client.post("/api/workspaces/campaign/pdf/chronicle/comments", json=comment).status_code == 201
    assert len(client.get("/api/workspaces/campaign/pdf/chronicle").json()["comments"]) == 1
    sign_in(client, "boris")
    assert client.get("/api/workspaces/campaign/pdf/chronicle").json()["comments"] == []
    sign_in(client, "owner")
    assert len(client.get("/api/workspaces/campaign/pdf/chronicle").json()["comments"]) == 1


def test_contract_sample(client):
    """PW4-01b: record a real response; Vitest parses it with searchResponse."""
    sign_in(client, "owner")
    response = client.get("/api/workspaces/campaign/search?q=короткий отдых")
    assert response.headers["x-kms-search"] == "service"
    body = response.json()
    assert body["ai"] == "available" and body["references"] is False and body["results"]
    sample = Path(__file__).parent / "samples/search-response.json"
    sample.parent.mkdir(exist_ok=True)
    sample.write_text(json.dumps(body, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
