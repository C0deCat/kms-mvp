# PW4 Test Map

Each PW4 test with its registry and PW4 IDs, and whether it used the real model or an imitation. The IDs are the rows of the [acceptance record](../../plans/active/2026-12-14-pw4-working-search.md#task-and-acceptance) and the [specified behavior registry](../../prototype/specified-behaviors.md).

**Model column.**
- **Real model:** the result depends on `intfloat/multilingual-e5-base` running in the embedder process.
- **Model running:** the embedder is up, but the check does not depend on semantic results.
- **Model stopped:** the test stops the real embedder process.
- **Fake embedder:** a deterministic bag-of-words stand-in in `services/search/tests/conftest.py`. It proves the plumbing (merge, labels, reindexing, access), not the model.
- **No model:** the check does not involve the embedder.

The old prototype test `MVP-3` runs on MSW with mock search. It is part of the REG-1 regression only and is **not** evidence of the model.

## Service E2E

`tests/e2e/service/search.spec.ts`, run with `npm run test:service` in Chromium and Firefox. The browser talks to the real API on port 8020 and the real embedder on port 8021, with the database `kms_e2e`.

| Test | IDs | Model | Imitation used |
| --- | --- | --- | --- |
| PW4-01 the browser request reaches the service and its answer parses with searchResponse | PW4-01a, PW4-01b | Model running | None |
| PW4-01 S07-S5 a stopped service shows the error with retry and no mock results | PW4-01c, S07-S5 | Model running | None: the test stops and restarts the API process |
| PW4-08 PW4-SC1 PW4-SC2 PW4-03 without the model, text search, sources and recovery keep working | PW4-08a, PW4-08b, SC-1, SC-2 (second half), PW4-03a, PW4-03b, PW4-06a, PW4-06b | Model stopped, then real model for the recovery | None: the test stops and restarts the embedder process |
| PW4-03 an empty query sends no request and the type chip narrows the list | PW4-03b | Model running | None |
| PW4-SC2 MVP-11 the house rule leads, opens its original on p. 181 and the return restores the results | SC-2, PW4-05d, PW4-06b, PW4-06c, MVP-11 | Model running | None |
| PW4-SC3 PW4-06 a situation in Russian finds the English passage and opens its anchor | SC-3, PW4-05a, PW4-05b, PW4-06a, PW4-06b, PW4-06d | Real model | None |
| S07-S4 PW4-06 Back restores the query, filter, expanded text and focus | S07-S4, PW4-06c | Model running | None |
| PW4-05 S07-S8 cross-language both ways, and the house rule stays in its campaign | PW4-05b, PW4-05d, S07-S8 | Real model | None |
| PW4-07 S07-S11 a member sees no closed material and cannot open the closed original | PW4-07a, PW4-07b, S07-S11, S06-B6 | Model running | None |
| S07-S1 PW4-07 a late answer from the previous workspace never appears after a switch | PW4-07c, S07-S1 | Model running | A slow answer: with `KMS_TEST_SLOW_QUERY` set, the API sleeps 6 s for the query «медленный ответ» before searching |
| S07-S3 PW4-08 cancelling a slow search keeps the previous results | PW4-08c, S07-S3 | Model running | The same slow answer |
| PW4-SC3 B-12-01 paraphrase and distractor | US-12, PW4-SC3 | Real model | None |
| S07-S8 B-27-01 bilingual PDF anchors and member access | US-27, S07-S8, PW4-05 | Real model | None. [F-68](../../plans/open-findings.md) is open. Set KMS_RECHECK_F68=1 to reproduce. |

## pytest

`services/search/tests`, run with `npm run test:search` on the database `kms_test`. With the fake embedder, the tests hold the cut-off at one fixed rule (z ≥ 2.2, no similarity floor). The real-model tests use the tuned rule of ADR 0079. The real-model tests are skipped when the embedder on port 8011 is down. The last recorded run had the embedder up, so they ran.

| Test | IDs | Model |
| --- | --- | --- |
| `test_corpus.py::test_corpus` | PW4-02a, PW4-02b | No model |
| `test_corpus.py::test_pdf_matches_corpus` | PW4-02c | No model |
| `test_corpus.py::test_corpus_is_current` | PW4-02a, PW4-02c | No model |
| `test_search.py::test_index_idempotent` | PW4-02d | Fake embedder |
| `test_search.py::test_text_search` | PW4-03a | Fake embedder |
| `test_search.py::test_filters` | PW4-03b | Fake embedder |
| `test_search.py::test_empty_query_skips_model` | PW4-03b | Fake embedder |
| `test_search.py::test_missing_term_is_empty` | PW4-03b | No model (`KMS_EMBEDDER_URL` empty) |
| `test_search.py::test_semantic_uses_embedder` | PW4-04a | Fake embedder |
| `test_search.py::test_merge_dedup_labels` | PW4-05a | Fake embedder |
| `test_search.py::test_reindex_changes_results` | PW4-04b | Fake embedder |
| `test_search.py::test_model_change_requires_rebuild` | PW4-04c | Fake embedder |
| `test_search.py::test_ai_states` | PW4-08a | No model: an empty address, and mocked transports that refuse, time out or answer 500 |
| `test_search.py::test_access_before_ranking` | PW4-07a | Fake embedder |
| `test_search.py::test_house_rule_scope` | PW4-05d | Fake embedder |
| `test_search.py::test_irrelevant_query_empty_real` | PW4-05c | Real model |
| `test_search.py::test_cross_language_real` | PW4-05b | Real model |
| `test_api.py::test_identity_ignores_demo_headers` | PW4-07d | Fake embedder |
| `test_api.py::test_signin_rules` | PW4-07d | Fake embedder |
| `test_api.py::test_signin_disabled` | PW4-07d | Fake embedder |
| `test_api.py::test_closed_original` | PW4-07b | Fake embedder |
| `test_api.py::test_comments_follow_audience` | PW4-07a, PW4-07b | Fake embedder |
| `test_api.py::test_contract_sample` | PW4-01b | Fake embedder. It records `tests/samples/search-response.json` for the Vitest contract test |

## Vitest

Run with `npm run test:unit`.

| Test | IDs | Model |
| --- | --- | --- |
| `packages/contracts/test/search-sample.test.ts` parses with searchResponse | PW4-01b | No model. It parses the sample the service recorded |
| `apps/web/test/books.test.ts` draws every passage of books.json on its page | PW4-02c | No model |
| `apps/web/test/books.test.ts` keeps the existing Short Rest passage | PW4-02c, REG-1 | No model |

## Evaluation Run

`npm run search:eval` against the real embedder on port 8011 and the database `kms`. Run 1 wrote the [evaluation report](evaluation.md). Run 2, with `-- --set queries-2.json`, wrote the [run 2 report](evaluation-2.md).

| Check | IDs | Model |
| --- | --- | --- |
| Independent vector updates, format changes, fallback and merged ranking replay in `test_bilingual.py` | IDX-3, RET-3 | Fake model |
| [Topic folds](tuning-3.md) | TUNE-3 | Real model |
| [Third set, rank diagnostics and checks](evaluation-3.md) | EV-5, EV-6 | Real model and text-only controls |
| Five new situation descriptions, run 1 (`queries.json`) | EV-1, PW4-04d | Real model |
| Five new situation descriptions, run 2 (`queries-2.json`, [report](evaluation-2.md)) | EV-3, PW4-04d | Real model |
| Run 2 checks and the run 1 set shown as seen | EV-4 | Real model, then no model |
| With and without the model | EV-2 | Real model, then no model |
| Irrelevant query, both translation directions | EV-2, PW4-05b, PW4-05c | Real model |
| Model stopped and not configured | EV-2, PW4-08a | Unreachable embedder address, then an empty one |
| Closed source, workspace switch | EV-2, PW4-07a, PW4-07b | Real model |

## Regression

`npm run test:e2e` runs the prototype suite on MSW, unchanged, for REG-1. None of its tests use the model.
