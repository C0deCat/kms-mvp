# PW4 Working Campaign Search

## Task and Acceptance

The GM finds campaign materials by title, by term and by a situation described in their own words, checks each result in its original and keeps searching. A real multilingual embedding model processes every new meaningful query while the application runs. This is practical work 4. The assignment text is in Russian and stays with the author. This plan records which of its parts apply here and how each is checked.

Role and scenario: the workspace owner (GM) of «Пепел Вейрмута» on desktop, screens S01 → S07 → S06 and the note page, in the current design.

In scope:

- A **service mode** of the web client next to the existing prototype mode ([ADR 0074](../../decisions/0074-search-service-mode.md)).
- A Python search service in `services/search/`: FastAPI, PostgreSQL 17 with full-text search, `pg_trgm` and pgvector ([ADR 0075](../../decisions/0075-search-service-stack.md)).
- A reproducible corpus in `packages/corpus/`.
- A local embedder process running `intfloat/multilingual-e5-base` ([ADR 0076](../../decisions/0076-embedding-model-and-evaluation.md)).
- Demo sign-in for server-defined profiles ([ADR 0077](../../decisions/0077-search-service-demo-profiles.md)).
- Service-mode tests.
- A separate evaluation run with the real model.
- An LLM usage journal, plus materials for the report.

Out of scope, from the assignment:

- Arbitrary uploads and OCR of new books, and audio recognition.
- Session recaps and a chat bot.
- 5etools: the service answers `references: false`.
- Notion import, billing, real registration, the phone client and new mockups.
- Moving the rest of the prototype to the server. Note pages, records, boards, settings and the library stay on MSW in both modes.

Builds on `43f4bc6`. No change was found between the baseline and `HEAD`.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| PW4-01a | In service mode MSW does not register the search, search-access, PDF and reference handlers. `GET /api/workspaces/:id/search?q=…` from the browser goes through the existing `request()` client and the Vite proxy to the service. Prototype mode keeps every MSW handler. | Assignment PW4-01, [ADR 0074](../../decisions/0074-search-service-mode.md) | `PW4-01` service e2e: the response carries the service header `x-kms-search: service`. Prototype suite unchanged. |
| PW4-01b | Each service search response passes `searchResponse` from `packages/contracts/src/discovery.ts`. | Assignment PW4-01 | `PW4-01` service e2e parses the captured response with the contract. Vitest parses the recorded service sample. |
| PW4-01c | With the service stopped, the search screen shows the unavailable notice with «Повторить», and no mock results. After the service starts, «Повторить» shows real results. | Assignment PW4-01, [S07-S5](../../prototype/specified-behaviors.md), GOST 4.8.9 | `PW4-01` service e2e, which blocks the service route and then releases it |
| PW4-02a | The corpus holds the demo notes and database records exported from the MSW seed, the house rule, and PDF passages on at least five topics. It adds distractors, the second workspace «Заметки по ваншотам», and owner-only material for control. | Assignment PW4-02, [US-11 to US-13](../../product/user-stories.md#us-11) | `npm run corpus:check` and pytest `test_corpus` |
| PW4-02b | Every fragment has a stable ID, workspace, type, title, text, language, readers, tags where present, and the address of its original. PDF fragments also keep the book ID, page and text anchor. | Assignment PW4-02 | pytest `test_corpus` checks the fields |
| PW4-02c | PDF pages and index fragments come from one data file. The excerpt of each PDF fragment equals the text extracted from that page of the served PDF. | Assignment PW4-02, PW4-06 | pytest `test_pdf_matches_corpus` with pypdf. Vitest: the MSW `bookBytes` page text equals `books.json`. |
| PW4-02d | Indexing the same corpus twice leaves the same row count and embeds nothing the second time. | Assignment PW4-02 | pytest `test_index_idempotent` |
| PW4-03a | «Нижний город», «короткий отдых» and «short rest» are found with the model switched off. Matching ignores case, and part of a title or an exact phrase also matches. | Assignment PW4-03, [US-11](../../product/user-stories.md#us-11), [MVP-3](../../product/mvp-validation.md) | pytest `test_text_search`. Scenarios SC-1 and SC-2. |
| PW4-03b | Type and tag narrow the results, in the API and in the UI chips. An empty query returns nothing and does not call the embedder. A missing term with no match shows the empty state. | Assignment PW4-03, [S07-S10](../../prototype/specified-behaviors.md), [S07-S9](../../prototype/specified-behaviors.md) | pytest `test_filters`, `test_empty_query_skips_model`. Service e2e `PW4-03`. |
| PW4-04a | Every fragment is embedded with one model version. Each new non-empty query is embedded at request time and ranked by cosine similarity. There is no list of trigger words. | Assignment PW4-04, [ADR 0076](../../decisions/0076-embedding-model-and-evaluation.md) | Code review: no trigger words. pytest `test_semantic_uses_embedder`. Evaluation run EV-1. |
| PW4-04b | `kms-search index` builds and updates the index. A changed fragment changes the results after reindexing, and a removed fragment disappears. | Assignment PW4-04 | pytest `test_reindex_changes_results` |
| PW4-04c | An index built with another model or revision reports `ai: failed` (`index-stale`) and serves no semantic results until `kms-search index --rebuild`. | Assignment PW4-04, [PW2 FR-03](../../sources/2026-practical-work-2-architecture.md) | pytest `test_model_change_requires_rebuild` |
| PW4-04d | The evaluation report records the model, revision, dimension and similarity scores, and no keys or secrets. | Assignment PW4-04 | Inspection of the EV report |
| PW4-05a | Text and semantic matches merge into one list. A fragment appears once, and an exact match keeps the label `exact`. Semantic matches are labelled `semantic`, or `crossLanguage` when the fragment language differs from the query. | Assignment PW4-05, [S07-S8](../../prototype/specified-behaviors.md) | pytest `test_merge_dedup_labels` |
| PW4-05b | A Russian query can return an English original and an English query a Russian one. | Assignment PW4-05, [S07-S8](../../prototype/specified-behaviors.md), [US-12](../../product/user-stories.md#us-12) | EV-2 and service e2e `PW4-05` |
| PW4-05c | An irrelevant query returns no semantic result. The cut-off is tuned only on `eval/tuning.json`. | Assignment PW4-05, [ADR 0076](../../decisions/0076-embedding-model-and-evaluation.md) | EV-2. pytest `test_irrelevant_query_empty`. |
| PW4-05d | The linked house rule ranks first in its campaign and carries «Заменяет» for readers of the original. In «Заметки по ваншотам» the same query returns the original and no house rule. | Assignment PW4-05, [MVP-11](../../product/mvp-validation.md), [S07-S11](../../prototype/specified-behaviors.md) | Service e2e `PW4-05`. pytest `test_house_rule_scope`. |
| PW4-06a | A result card shows an excerpt that the original contains, and its source. | Assignment PW4-06, [US-13](../../product/user-stories.md#us-13) | Service e2e for SC-1, SC-2 and SC-3 |
| PW4-06b | Opening a result goes to the right place in the same tab. A PDF opens at the page with the fragment anchor marked and focused. A note opens at its passage. | Assignment PW4-06, [S06-B1](../../prototype/specified-behaviors.md), [S07-S4](../../prototype/specified-behaviors.md) | Service e2e for SC-1, SC-2 and SC-3 |
| PW4-06c | «← К результатам» and Back restore the query, filters, expanded items, scroll and focus, as S07-S4 specifies. | [S07-S4](../../prototype/specified-behaviors.md), GOST 4.7.3 and 4.8.9 | Service e2e `S07-S4` in Chromium and Firefox |
| PW4-06d | A semantic result marks the anchor from its source, even when the anchor contains no query word. | Assignment PW4-06 | Service e2e SC-3 |
| PW4-07a | Access filters apply in SQL before ranking, for both text and vector candidates. Owner-only text never shapes a member's rows, counts, chips, suggestions, comments or links. | Assignment PW4-07, [S07-S11](../../prototype/specified-behaviors.md), [MVP-6](../../product/mvp-validation.md), PW2 FR-08, GOST 4.3.4 | pytest `test_access_before_ranking`. Service e2e `PW4-07` as Борис. |
| PW4-07b | A closed original cannot be opened directly. Metadata, content and comments of an unreadable book return 404 for that profile. | Assignment PW4-07, [S06-B6](../../prototype/specified-behaviors.md) | pytest `test_closed_original`. Service e2e `PW4-07`. |
| PW4-07c | After a workspace switch, late answers from the previous workspace never appear. | Assignment PW4-07, [S07-S1](../../prototype/specified-behaviors.md) | Service e2e `S07-S1` with the first response delayed |
| PW4-07d | The service decides identity only from its signed session cookie, for profiles defined on the server. It ignores `x-kms-demo-*` headers. Demo sign-in works only when `KMS_DEMO_SIGNIN=1`. | Assignment PW4-07, [ADR 0077](../../decisions/0077-search-service-demo-profiles.md) | pytest `test_identity_ignores_demo_headers` and `test_signin_disabled` |
| PW4-08a | The service reports `ai` as `available`, `missing` (no embedder configured) or `failed` (unreachable, timeout, error or stale index). In the last two cases text search still answers. | Assignment PW4-08, [MVP-14](../../product/mvp-validation.md) | pytest `test_ai_states`, using a fake embedder transport for the timeout |
| PW4-08b | With the embedder stopped, text search and opening a source still work and no semantic result appears. The notice states the recovery step and offers «Повторить» instead of a fake key check. After the embedder restarts, a new query returns semantic results again. | Assignment PW4-08, [S07-S7](../../prototype/specified-behaviors.md), GOST 4.8.9 | Service e2e `PW4-08`, which stops and restarts the real embedder process |
| PW4-08c | Cancelling and late-response protection keep working in service mode. | Assignment PW4-08, [S07-S3](../../prototype/specified-behaviors.md) | Service e2e `S07-S3` cancels a delayed response |
| SC-1 | Scenario 1, no model. «Нижний город» on the campaign home finds the note by title, and the opened note shows the text from the card. | Assignment scenario 1, [MVP-3](../../product/mvp-validation.md) | Service e2e `PW4-SC1` in Chromium and Firefox, with the embedder off |
| SC-2 | Scenario 2. «короткий отдых» shows «Отдых в пути». «Открыть оригинал» opens Short Rest on p. 181 of PHB 2024.pdf, and returning restores the results. «short rest» with the PDF filter and the model off finds Short Rest. | Assignment scenario 2, [MVP-3](../../product/mvp-validation.md), [MVP-11](../../product/mvp-validation.md) | Service e2e `PW4-SC2` in Chromium and Firefox |
| SC-3 | Scenario 3. A Russian situation description with the real model finds relevant fragments, English ones included, with text and source. Opening one shows the marked place. | Assignment scenario 3, [US-12](../../product/user-stories.md#us-12), [MVP-3](../../product/mvp-validation.md) | Service e2e `PW4-SC3` in Chromium and Firefox, with the real embedder |
| REG-1 | The prototype suite, type checks, lint, unit tests and the docs validator pass. ADR 0056 criteria and the existing S07 and S06 tests stay unchanged, including the old `MVP-3` test, which is not evidence of the model. | [ADR 0056](../../decisions/0056-prototype-as-application-base.md), assignment | `npm run typecheck`, `npm run lint`, `npm run test:unit`, `npm run test:e2e`, `python scripts/check-docs.py` |
| EV-1 | Before the run, the queries and target IDs are committed in `services/search/eval/queries.json` and kept out of tuning. For at least 4 of 5 new descriptions on several topics, the target is in the top three. | Assignment, user 2026-12-14, [ADR 0076](../../decisions/0076-embedding-model-and-evaluation.md) | `kms-search eval` writes the [evaluation report](../../reports/pw4/evaluation.md) |
| EV-2 | The same run checks an irrelevant query, both translation directions, the embedder switched off, a closed source and a workspace switch. It compares the five descriptions with and without the model and records positions, excerpts, links and an error analysis. | Assignment | The [evaluation report](../../reports/pw4/evaluation.md) |
| TUNE-2 | After run 1, the cut-off is redesigned on `services/search/eval/tuning.json` only, extended with new relevant and irrelevant queries and committed before tuning. Neither E1 to E5 nor the second set is used to tune. | User 2026-12-14 (option 2 after run 1), [ADR 0078](../../decisions/0078-semantic-cut-off-gate-and-band.md) | `kms-search tune` output in ADR 0078. Commit order in `git log` |
| EV-3 | A second set of 5 new descriptions with targets on new passages, at least two Russian → English and one English → Russian, is drafted by the agent, reviewed by the user, and committed in `services/search/eval/queries-2.json` before the redesign. For at least 4 of 5, a target is in the top three. | User 2026-12-14 | `kms-search eval --set eval/queries-2.json` writes the [second evaluation report](../../reports/pw4/evaluation-2.md) |
| EV-4 | The second run repeats the EV-2 checks with new check queries: irrelevant query, both translation directions, model off, closed source, workspace switch, and the comparison with and without the model. It reports E1 to E5 only as a seen set, not as evidence. | Assignment, user 2026-12-14 | The [second evaluation report](../../reports/pw4/evaluation-2.md) |
| DOC-1 | The [search service guide](../../development/search-service.md) runs the project from clean. It covers dependencies, model setup, data load, index build, start-up, profile choice, the three scenarios and the limits of the imitation. | Assignment | The author follows it on a clean checkout |
| DOC-2 | The [LLM journal](../../reports/pw4/llm-journal.md) records the significant LLM calls. Each entry has the tool and model, the mode, the prompt, the result, whether it was accepted, changed or rejected, the reason and the check. Agent changes are kept apart from the author's manual ones. | Assignment | Inspection |
| DOC-3 | At least one diagnostic cycle with the LLM is recorded: reproduction, prompt, proposal, actual fix and recheck. If no defect turns up, an LLM review of a key area with an assessment of its advice. Nothing is invented. | Assignment | Inspection of the journal |
| DOC-4 | The [test map](../../reports/pw4/test-map.md) maps every test to its registry and PW4 IDs and says whether it used the model or an imitation. | Assignment | Inspection |

GOST coverage, through the S07 and S06 registry rows the tests reuse:

- 4.3.4 (PW4-07a, PW4-07b)
- 4.4.3 (PW4-06b)
- 4.5.2 (PW4-05b)
- 4.5.3 (PW4-08c)
- 4.6.1 (PW4-03b)
- 4.7.3 and 4.8.9 (PW4-06c, PW4-01c, PW4-08b)
- 4.7.2 and 4.7.6 (PW4-07c)
- 4.8.1 (PW4-07a)

The remaining subclauses from 4.3 to 4.9 are not affected: the screens and dialogue design stay as accepted.

Constraints:

- English documentation in the repository.
- No new mockups. The current components and copy stay, except the recovery text of the AI notice in service mode.
- No secrets in the repository. Weights sit in a gitignored cache.
- The assignment's example queries appear only in checks, never in tuning or the code.
- The dictionary and the «передышка» / «передохнуть» branches of `mocks/discovery.ts` are not copied into the service.
- Local commits per milestone.

Recommendations (not acceptance criteria): none yet.

Open questions: none. The user decided Q1 to Q4 (store, model and weight delivery, identity, evaluation bar) on 2026-12-14.

### Evaluation 3 acceptance

Agreed on 2026-12-14 for the same GM search flow, from bc5be7d. Keep the public API, UI and CPU model unchanged.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| IDX-3 | Rebuild on format change. Update each representation independently and delete both with the fragment. | ADR 0079 | Index tests and repeat build |
| RET-3 | Match in query language with original fallback. Preserve permissions, links, original excerpts, labels, house priority and deduplication. | ADR 0079 | pytest and service browser tests |
| TUNE-3 | Compare A–D on topic folds with merged Hit@1, Hit@3, reciprocal rank, direction, noise and latency. Improve cross-language Hit@3 without raising false positives. | [ADR 0079](../../decisions/0079-bilingual-search.md) | Tuning report and commit order |
| EV-5 | At least four of five in the returned top three including two Russian to English. | User 2026-12-14 | One new run after freeze with raw and pre-cutoff ranks, positions, rejection reasons and configuration |
| EV-6 | Both directions, irrelevant, model off and recovery, closed source and workspace switch pass. | User 2026-12-14 | Third report |
| REG-3 | Existing suites pass. | User 2026-12-14 | pytest, Vitest, typecheck, lint, service and prototype e2e |

## Progress

- [x] Evaluation 3 protocol and author review of E11–E15.
- [x] Compare bilingual indexing. [TUNE-3](../../reports/pw4/tuning-3.md) selects C.
- [x] IDX-3, RET-3 and REG-3. Rebuild then zero embeds on repeat, 33 pytest, 22 service and 347 prototype browser tests passed. Typecheck, lint and corpus checks passed.
- [x] Run EV-5 and EV-6 once on frozen C. All five targets ranked first and all controls passed.


- [x] Survey, model smoke run, requirements, ADRs 0074 to 0077.
- [x] Agreement of this record (user, 2026-12-14).
- [x] Corpus package and shared PDF data.
- [x] Service: schema, indexer, embedder, search, access, PDF and sign-in.
- [x] Client service mode: handler split, proxy, session, AI notice.
- [x] pytest, Vitest and service e2e in Chromium and Firefox. Prototype regression.
- [x] Tuning, then the evaluation run. EV-1 failed: 1 of 5 targets in the top three.
- [x] Guide, journal, test map and [report materials](../../reports/pw4/README.md).
- [x] Follow-up after run 1 (user, 2026-12-14): new corpus passages, the second evaluation set reviewed by the user and committed, the extended tuning set, the gate-and-band cut-off (ADR 0078), regression, and one second run. EV-3 failed: 2 of 5.
- [ ] The author's review: all three runs, the error analyses, the journal's manual-changes section and the conclusions.

## Current State

Branch `main`. Latest verified commit `5647883`, variant C. Tuning data was committed in `4df3ae3`. E11–E15 were frozen in `a7f4b2a`. The following historical checks describe `9e59d26`, the ADR 0078 rule. The service, the corpus package and the client service mode run from the [search service guide](../../development/search-service.md). Checks on the earlier implementation:

- pytest: 23 passed.
- Vitest: 12 passed. Typecheck and lint are clean.
- Service e2e: 22 passed in Chromium and Firefox.
- Prototype e2e: 346 passed. The one Firefox page crash passed on its rerun.

Round 3 passed IDX-3, RET-3, TUNE-3, EV-5, EV-6 and REG-3. The [test map](../../reports/pw4/test-map.md) covers the checks. All 33 pytest, 12 Vitest, 22 service and 347 prototype tests passed, as did typecheck, lint, corpus and harness checks.

The three runs used different sets:

| Run | Rule | Set | Bar result | Other checks |
| --- | --- | --- | --- | --- |
| [Run 1](../../reports/pw4/evaluation.md) | ADR 0076 | E1 to E5 | EV-1: 1 of 5 | — |
| [Run 2](../../reports/pw4/evaluation-2.md) | ADR 0078 | E6 to E10 | EV-3: 2 of 5 | EV-4 passes except Russian → English |
| [Run 3](../../reports/pw4/evaluation-3.md) | ADR 0079 | E11 to E15 | EV-5: 5 of 5, including 3 of 3 Russian → English | EV-6 passes |

F-61 closed after run 3. The first two failed reports are unchanged.

## Decision Log

- 2026-12-14. TUNE-3 selected C. The member test for PW4-07a assumed that a query about a tripwire would find nothing. The member can read the chronicle on page 76 describing the same event. Verify that this is the only result, with no restricted link, and keep the direct denial check.

- 2026-12-14. User approved ADR 0079 and E11–E15 as drafted. Keep E1–E10 out of tuning.

- 2026-12-14. User: PostgreSQL with pgvector in Docker, `multilingual-e5-base` with weights downloaded once from Hugging Face into a gitignored cache, a demo sign-in cookie for server-defined profiles, and an evaluation bar of 4 of 5 in the top three. Recorded in ADRs 0075 to 0077.
- 2026-12-14. The user agreed the record and its five assumptions: a separate service mode; only search, PDF originals and references move to the service; `references: false`; recovery copy in the AI notice; seed text for «Нижний город» and new PDF passages. ADR 0074 is accepted.
- 2026-12-14. Tuning, recorded in ADR 0076. Margin over the median could not separate the tuning set: «правила дорожного движения…» scored 0.826 against the title-only note «Правила». Title-only fragments are now left to text search, and the second floor is a z-score.
  - With zero kept noise required, the best cut-off gave 6 of 9 tuning targets in the top three. The objective now weighs hits and noise equally: 8 of 9 targets, one near-topic result kept («Стоянки на дороге» for a road-rules query).
  - Chosen: similarity ≥ 0.73 and z ≥ 2.00. The evaluation set was not run before this choice.
- 2026-12-14. Diagnostic cycle (LLM journal J-4).
  - In service mode, scenario 3's example query returned nothing.
  - Its English target Short Rest scored 0.775 and sat fourth, behind Russian notes.
  - On the tuning set, fragments in the query's language averaged 0.02 to 0.07 higher. Centring similarities per language before the z-score fixed the ranking: 9 of 9 tuning targets ranked first.
  - Re-tuned on the tuning set only: similarity ≥ 0.75 and z ≥ 2.20, 8 of 9 targets, no noise. The example query was used only as the check: Short Rest is then the only result, at z 2.57.
  - Caveat: a pytest check had earlier shown E1 of the evaluation set missing. The same bias explains it, and this fix was not tuned on E1.
- 2026-12-14. Service e2e harness (LLM journal J-8):
  - Tests stop and restart the real API and embedder processes instead of mocking routes.
  - A test-only switch `KMS_TEST_SLOW_QUERY` makes the API answer one query 6 s late, for S07-S1 and S07-S3.
  - The servers start from the venv's Python, so a stop does not orphan them.
  - Each test first starts any server that a previous worker took down with it.
- 2026-12-14. Prototype regression (J-10). The body text added to «Нижний город» under assumption 5 broke three S03-S12 tests in both browsers: they open that note as the empty note. The text is now added only in service mode and in the corpus build. The prototype keeps the note empty, and its tests stay unchanged.
- 2026-12-14. Formal evaluation run (J-9). EV-1 fails, 1 of 5:
  - Ranked by z with no cut-off, the targets of E1, E2, E4 and E5 would be in the top three. E3 would be fifth.
  - The cut-off removed E1 (similarity 0.749) and E2 and E4 (z 1.68 and 1.87).
  - The result stands. What to change, if anything, is the author's decision, and any change needs a new evaluation set.
- 2026-12-14. After run 1 the user chose to redesign the cut-off and evaluate again cleanly. The agent drafts a second set of 5 descriptions on new passages, the user reviews it, and it is committed before any redesign. The tuning set is extended and committed before tuning. The new rule is a gate on the best z-score and a band below it, with no absolute similarity floor (ADR 0078). Run 1 stays in the record as failed.
- 2026-12-14. Second tuning (ADR 0078), on the extended tuning set only (17 relevant, 10 irrelevant):
  - The planned gate and band without a similarity floor scored 13 targets in the top three with 1 noise result (objective 12). The run 1 rule scored 16 and 3 (13), and the gate and band with the 0.75 floor scored 16 and 2 (14).
  - The user chose to follow the tuning set: similarity ≥ 0.75, gate 2.25, z floor 1.40, band 0.10.
  - Proposed and not done: adding E1 to E5 to the tuning data, which TUNE-2 forbids.
- 2026-12-14. Regression on the new rule:
  - pytest 23 passed, Vitest 12, typecheck and lint clean, service e2e 22 passed.
  - Prototype e2e: 346 passed and 1 failed. S13-S1 in Firefox crashed inside the axe check while an evaluation dry run loaded the machine. Rerun alone with `--repeat-each=2`, screen 13 in Firefox passed 14 of 14.
- 2026-12-14. Run 2 on set 2 (`b991d26`) with the rule of `9e59d26`. EV-3 fails, 2 of 5: E9 (en→ru) and E10 (ru→ru) pass, and the three ru→en descriptions fail. Ranked by z with no cut-off, four targets would be in the top three. The result stands.
- 2026-12-14. Smoke run before agreement: relevant pairs scored 0.78 to 0.81 and unrelated ones 0.72 to 0.75. The cut-off therefore needs calibration and is not a fixed constant (ADR 0076).


## Next Step

The author reviews the three reports and error analyses, fills the manual-changes section of the journal and writes the conclusions.
