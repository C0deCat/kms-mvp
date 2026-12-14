"""`kms-search`: model download, embedder, index, API, tuning and evaluation."""

from __future__ import annotations

import argparse
import json
import sys


def main(argv: list[str] | None = None) -> None:
    parser = argparse.ArgumentParser(prog="kms-search")
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("fetch-model", help="download the pinned model revision into .models/")
    embedder = commands.add_parser("embedder", help="run the embedder process")
    embedder.add_argument("--port", type=int, default=8011)
    index = commands.add_parser("index", help="build or update the index from the corpus")
    index.add_argument("--rebuild", action="store_true", help="re-embed every fragment, required after a model change")
    serve = commands.add_parser("serve", help="run the search API")
    serve.add_argument("--port", type=int, default=8010)
    serve.add_argument("--demo-signin", action="store_true", help="allow the local demo sign-in (ADR 0077)")
    commands.add_parser("tune", help="report the semantic cut-off on eval/tuning.json")
    evaluate = commands.add_parser("eval", help="run an evaluation set and write its report")
    evaluate.add_argument("--set", dest="query_set", default="queries.json", help="file in services/search/eval")
    evaluate.add_argument("--out", default=None)
    args = parser.parse_args(argv)

    if args.command == "fetch-model":
        from .model import fetch_model

        print(fetch_model())
    elif args.command == "embedder":
        import uvicorn

        from .model import create_embedder, load_model

        uvicorn.run(create_embedder(load_model()), host="127.0.0.1", port=args.port, log_level="warning")
    elif args.command == "index":
        from .config import settings
        from .corpus import Books, Profiles, fragments
        from .db import connect
        from .embedder import Embedder, EmbedderError
        from .indexer import index as build, seed_comments

        config = settings()
        connection = connect()
        try:
            result = build(connection, fragments(config.corpus), Embedder(), rebuild=args.rebuild)
        except EmbedderError as error:
            sys.exit(f"The embedder at {config.embedder_url or '(not configured)'} is {error.reason}. Start it: npm run search:model")
        seed_comments(connection, Books(config.books), Profiles(config.profiles))
        print(json.dumps(result))
    elif args.command == "serve":
        import os

        import uvicorn

        from .app import create_app

        if args.demo_signin:
            os.environ["KMS_DEMO_SIGNIN"] = "1"
        uvicorn.run(create_app(), host="127.0.0.1", port=args.port, log_level="warning")
    elif args.command == "tune":
        from .evaluate import tune

        tune()
    elif args.command == "eval":
        from .evaluate import evaluate

        evaluate(args.out, args.query_set)


if __name__ == "__main__":
    main()
