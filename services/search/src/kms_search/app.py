"""The search API (ADR 0074, 0075, 0077). Identity comes only from the signed session cookie."""

from __future__ import annotations

import os
import time
from typing import Literal

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse, Response
from pydantic import BaseModel, Field

from .config import settings
from .corpus import Books, Profiles
from .db import connect, meta
from .embedder import Embedder, EmbedderError
from .pdfgen import book_bytes
from .search import search
from .session import COOKIE, Sessions


def failure(status: int, code: str) -> JSONResponse:
    return JSONResponse({"code": code}, status_code=status)


class SignIn(BaseModel):
    profile: str


class NewComment(BaseModel):
    id: str
    audience: Literal["private", "group"]
    page: int = Field(gt=0)
    fragment: str
    text: str = Field(min_length=1, max_length=4000)


def create_app(embedder: Embedder | None = None, sessions: Sessions | None = None, database_url: str | None = None) -> FastAPI:
    config = settings()
    app = FastAPI(title="KMS search")
    sessions = sessions or Sessions()
    profiles = Profiles(config.profiles)
    books = Books(config.books)
    state: dict = {}

    def db():
        connection = state.get("db")
        if connection is None or connection.closed:
            connection = state["db"] = connect(database_url)
        return connection

    def model() -> Embedder:
        return embedder or Embedder()

    @app.middleware("http")
    async def mark_service(request: Request, call_next):
        response = await call_next(request)
        response.headers["x-kms-search"] = "service"
        response.headers["cache-control"] = "no-store"
        return response

    def caller(request: Request) -> str | None:
        # x-kms-demo-* headers are deliberately ignored (ADR 0077).
        profile = sessions.read(request.cookies.get(COOKIE))
        return profile if profile and profiles.exists(profile) else None

    def member(request: Request, workspace: str):
        profile = caller(request)
        if not profile:
            return None, None, failure(401, "unauthenticated")
        role = profiles.role(profile, workspace)
        if not role:
            return profile, None, failure(404, "denied")
        return profile, role, None

    @app.post("/api/search-session")
    def sign_in(body: SignIn):
        if not config.demo_signin:
            return failure(404, "missing")
        if not profiles.exists(body.profile):
            return failure(400, "invalid")
        response = JSONResponse({"profile": body.profile, "name": profiles.name(body.profile)})
        response.set_cookie(COOKIE, sessions.issue(body.profile), httponly=True, samesite="strict", path="/api")
        return response

    @app.delete("/api/search-session")
    def sign_out():
        response = Response(status_code=204)
        response.delete_cookie(COOKIE, path="/api")
        return response

    @app.get("/api/search-health")
    def health():
        built = meta(db())
        count = db().execute("SELECT count(*), count(embedding) FROM fragments").fetchone()
        try:
            identity = model().health()
            embedder_state = {"state": "available", **identity}
        except EmbedderError as error:
            embedder_state = {"state": "missing" if error.reason == "not-configured" else "failed", "reason": error.reason}
        return {"index": {**built, "fragments": count[0], "embedded": count[1]}, "embedder": embedder_state}

    @app.get("/api/workspaces/{workspace}/search")
    def run_search(request: Request, workspace: str, q: str = "", type: str | None = None, tag: str | None = None):
        profile, _, error = member(request, workspace)
        if error:
            return error
        # Test fixture for the service e2e suite only: one query answers late, as «медленный ответ» does in MSW.
        if q and q == os.environ.get("KMS_TEST_SLOW_QUERY"):
            time.sleep(float(os.environ.get("KMS_TEST_SLOW_SECONDS", "6")))
        outcome = search(db(), books, profiles, profile, workspace, q, type or None, tag or None, model())
        return outcome.response()

    @app.get("/api/workspaces/{workspace}/search-access")
    def search_access(request: Request, workspace: str):
        _, role, error = member(request, workspace)
        if error:
            return error
        return {"pdfs": books.readable_books(workspace, role), "files": []}

    @app.get("/api/workspaces/{workspace}/references")
    def references(request: Request, workspace: str):
        _, _, error = member(request, workspace)
        return error or failure(503, "offline")

    def readable_book(request: Request, workspace: str, book: str):
        profile, role, error = member(request, workspace)
        if error:
            return profile, role, error
        if not books.readable(workspace, book, role):
            # The same 404 for a missing and a closed original, so nothing leaks (S06-B6, PW4-07b).
            return profile, role, failure(404, "missing")
        return profile, role, None

    def visible_comments(workspace: str, book: str, profile: str, owner: bool):
        rows = db().execute(
            """SELECT id, author, audience, body, page, fragment FROM comments
            WHERE workspace = %s AND book = %s AND (%s OR audience = 'group' OR account = %s) ORDER BY page, id""",
            (workspace, book, owner, profile),
        ).fetchall()
        return [{"id": r[0], "author": r[1], "audience": r[2], "text": r[3], "page": r[4], "fragment": r[5]} for r in rows]

    @app.get("/api/workspaces/{workspace}/pdf/{book}")
    def pdf_document(request: Request, workspace: str, book: str):
        profile, role, error = readable_book(request, workspace, book)
        if error:
            return error
        data = books.book(book)
        return {
            "title": data["title"],
            "pages": data["pages"],
            "toc": data["toc"],
            "comments": visible_comments(workspace, book, profile, role == "owner"),
        }

    @app.get("/api/workspaces/{workspace}/pdf/{book}/content")
    def pdf_content(request: Request, workspace: str, book: str):
        _, _, error = readable_book(request, workspace, book)
        if error:
            return error
        return Response(book_bytes(books, book), media_type="application/pdf")

    @app.post("/api/workspaces/{workspace}/pdf/{book}/comments")
    def add_comment(request: Request, workspace: str, book: str, body: NewComment):
        profile, _, error = readable_book(request, workspace, book)
        if error:
            return error
        if body.page > books.book(book)["pages"]:
            return failure(400, "invalid")
        db().execute(
            """INSERT INTO comments (workspace, book, id, account, author, audience, body, page, fragment)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s) ON CONFLICT DO NOTHING""",
            (workspace, book, body.id, profile, profiles.name(profile), body.audience, body.text.strip(), body.page, body.fragment),
        )
        return JSONResponse(
            {"id": body.id, "author": profiles.name(profile), "audience": body.audience, "text": body.text.strip(),
             "page": body.page, "fragment": body.fragment},
            status_code=201,
        )

    return app
