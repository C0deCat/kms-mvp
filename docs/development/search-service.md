# Search Service

How to run the workspace search service and the web client in service mode ([ADR 0074](../decisions/0074-search-service-mode.md)). The stack is described in [ADR 0075](../decisions/0075-search-service-stack.md), the bilingual index and cut-off in [ADR 0079](../decisions/0079-bilingual-search.md), the model in [ADR 0076](../decisions/0076-embedding-model-and-evaluation.md), and the demo profiles in [ADR 0077](../decisions/0077-search-service-demo-profiles.md).

## What Runs Where

| Part | Command | Address |
| --- | --- | --- |
| PostgreSQL 17 with pgvector, in Docker | `npm run search:db` | `127.0.0.1:5433`, database, user and password `kms` |
| Embedder: `intfloat/multilingual-e5-base` on CPU, its own process so it can be stopped | `npm run search:model` | `http://127.0.0.1:8011` |
| Search API (FastAPI) | `npm run search:serve` | `http://127.0.0.1:8010` |
| Web client in service mode (Vite) | `npm run web:service` | the address Vite prints |

In service mode, Vite proxies the search, search access, references and PDF routes to the API (`KMS_SEARCH_URL`, default `http://127.0.0.1:8010`). MSW stops intercepting those routes. Notes, boards, settings and the rest of the prototype stay on MSW. `npm run web` is the unchanged prototype with MSW only.

## Prerequisites

- Node.js and npm, as for the prototype.
- [uv](https://docs.astral.sh/uv/). It installs Python 3.13 into `services/search/.venv` by itself.
- Docker Desktop, or another Docker engine with Compose.
- About 1.1 GB of disk for the model weights and 1 GB for the CPU build of PyTorch.

No keys or secrets are needed. The model runs locally and the weights are public.

## Clean Start

Run these from the repository root.

1. Install the JavaScript workspace and build the catalog.

   ```powershell
   npm ci
   ```

   ```powershell
   npm run ui:build
   ```

2. Install the Python environment with the model extra.

   ```powershell
   uv sync --project services/search --extra model
   ```

3. Download the model weights once. They go to `services/search/.models/`, which git ignores. The revision is pinned in `services/search/src/kms_search/config.py`. After this step the embedder loads the weights offline.

   ```powershell
   npm run search:fetch-model
   ```

4. Check the corpus. `packages/corpus/corpus.json` is committed and is rebuilt from the prototype seed and `packages/corpus/books.json`. Run `npm run corpus:build` after changing either of them.

   ```powershell
   npm run corpus:check
   ```

5. Start the database.

   ```powershell
   npm run search:db
   ```

6. Start the embedder in its own terminal and wait for `Uvicorn running`. Loading takes a few seconds.

   ```powershell
   npm run search:model
   ```

7. Build the index. For an existing format 1 index, upgrade once with `npm run search:index -- --rebuild`. Format 2 stores original and translated vectors separately for 61 fragments, excluding empty passages from semantic search. Update the offline translations in `packages/corpus/translations.json` when editing source text, then run `npm run corpus:build`. Subsequent indexing embeds only changed representations and deletes removed fragments. Model and format changes require a rebuild.

   ```powershell
   npm run search:index
   ```

8. Start the API in a second terminal. `search:serve` passes `--demo-signin`, which allows the demo sign-in for the server-defined profiles in `services/search/profiles.json`. Without the flag, sign-in is refused.

   ```powershell
   npm run search:serve
   ```

9. Start the web client in a third terminal.

   ```powershell
   npm run web:service
   ```

## Profiles

The client signs in to the service with the prototype's demo account and keeps the session in an HttpOnly cookie. Choose the account with the `scenario` query parameter, as in the prototype. The service ignores `x-kms-demo-*` headers.

| Scenario | Profile | Access |
| --- | --- | --- |
| `?scenario=owner` | `owner`, Вика | Owner of «Пепел Вейрмута» (`campaign`) and «Заметки по ваншотам» (`one-shots`). Reads all three PDF books. |
| `?scenario=member` | `boris`, Борис Ким | Member of `campaign`. Reads only the members' book «Хроника Вейрмута». Owner-only notes, the DMG and PHB books and the audio record are closed. |
| `?scenario=reader` | `anya`, Аня | Member of `campaign` and `one-shots`. |

## The Three Scenarios

Open the client at `/w/campaign/search?ws=campaign&scenario=owner`, then:

1. Search «Нижний город» with the embedder stopped. The note is found by its title. Open it and check the passage against the card.
2. Search «короткий отдых». The house rule «Отдых в пути» comes first. Open its original: PHB 2024, page 181, with «Short Rest» marked. Go back: the query and results return. Then search «short rest» with the PDF filter, with the embedder stopped: the Short Rest passage is found by text.
3. Search a situation described in Russian. English passages are found and marked «Найдено в тексте на другом языке».

## Model States

The response carries `ai`. The search notice shows each state:

- `available`: semantic results are merged with text results.
- `missing`: no embedder is configured (`KMS_EMBEDDER_URL` is empty). Text search works.
- `failed`: the embedder is unreachable, timed out (`KMS_EMBEDDER_TIMEOUT`, 3 s) or failed. Text search works, and the notice names the recovery step and offers «Повторить».

To see it, stop the embedder terminal, search, start it again with `npm run search:model`, and press «Повторить».

## Checks

| Command | What it runs |
| --- | --- |
| `npm run test:search` | pytest in `services/search/tests`, on database `kms_test`. Most tests use a fake bag-of-words embedder. The tests marked as real-model tests are skipped unless the embedder is up on port 8011. |
| `npm run test:service` | Playwright in service mode, Chromium and Firefox, on database `kms_e2e`. It starts its own embedder (port 8021) and API (port 8020) and stops them at the end. The tests stop and restart the embedder and the API themselves. |
| `uv run --project services/search kms-search tune` | Compare the four variants on the tuning set with the real model. See [TUNE-3](../reports/pw4/tuning-3.md). |
| `npm run search:eval -- --set queries-3.json` | Formal third run with the real model on port 8011 after the configuration freeze. Existing reports are protected. Use a new `--out` path only for diagnostics on previously seen sets. |
| `npm run test:e2e`, `npm run test:unit`, `npm run typecheck`, `npm run lint` | The prototype regression and the unit tests, unchanged. |

The [test map](../reports/pw4/test-map.md) lists which tests used the real model.

## Configuration

The API, indexer and evaluation read these environment variables. The defaults fit the steps above.

| Variable | Default | Meaning |
| --- | --- | --- |
| `KMS_DATABASE_URL` | `postgresql://kms:kms@127.0.0.1:5433/kms` | Index database. |
| `KMS_EMBEDDER_URL` | `http://127.0.0.1:8011` | Embedder. Empty means no model (`ai=missing`). |
| `KMS_EMBEDDER_TIMEOUT` | `3` | Seconds before a query embedding counts as failed. |
| `KMS_DEMO_SIGNIN` | `0` | `1` allows the demo sign-in. `serve --demo-signin` sets it. |
| `KMS_SEMANTIC_MIN`, `KMS_SEMANTIC_GATE`, `KMS_SEMANTIC_Z`, `KMS_SEMANTIC_BAND` | `0.79`, `2.4`, `1.4`, `1.0` | Cut-off for semantic results ([ADR 0079](../decisions/0079-bilingual-search.md)): similarity floor, gate on the best z-score, z floor and band. Tuned on `services/search/eval/tuning.json`. |
| `KMS_CORPUS`, `KMS_BOOKS`, `KMS_PROFILES`, `KMS_MODELS` | repository paths | Corpus, PDF books, profiles and the model cache. |

## Limits of the Demonstration

- Identity is a demo: the server trusts a sign-in for any profile in `profiles.json` when `--demo-signin` is on. There are no passwords. Do not expose the API beyond `127.0.0.1`.
- The data is the training corpus only: the prototype seed and generated PDF books with a few passages each. The other pages are filler.
- Notes, records and audio still open from MSW in the browser. The service controls their search results, and it controls PDF originals completely.
- References are not connected (`references: false`), so the owner sees «Справочники не подключены».
- The index has no vector index. A linear scan covers the readable passages in the current workspace.
