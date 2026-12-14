# Desktop Prototype

A desktop prototype of the MVP with mocked data. It becomes the base of the application ([ADR 0056](../decisions/0056-prototype-as-application-base.md)). It is used to see the design in motion and to finish dialogue acceptance of the behavior the artboards could only specify. The stack is [ADR 0057](../decisions/0057-prototype-stack.md), and KMS Catalog moves into a TypeScript package under [ADR 0058](../decisions/0058-kms-catalog-typescript-package.md). The work runs in the phases of the [prototype plan](../plans/completed/2026-12-02-prototype.md).

## Layout

| Path | Holds |
| --- | --- |
| `apps/web/` | The application: router, shell, features per domain, accessibility helpers, and the MSW mocks with their seeded database and failure scenarios. |
| `packages/ui/` | KMS Catalog in TypeScript. It builds the ES module for the application and the `window.Kms` bundle for the canvas. |
| `packages/contracts/` | zod schemas and types of the API. |
| `tests/e2e/` | Playwright tests grouped by screen and titled with registry IDs. |

The catalog workspace exports `@kms/ui` and `@kms/ui/styles.css`. Run `npm run ui:build` to build the application package and the canvas files from the same source. Run `npm run design:install-ds` to install the new canvas files locally.

## Run Phase 2

From the repository root, run `npm ci`, `npm run ui:build`, and `npm run web`. The `web` launch entry is also available in the desktop browser pane. Open `/` for the sign-in flow, `/invite/campaign` for an invitation, or `/w/campaign?scenario=owner` to start at the workspace home.

The Google window in this prototype uses test accounts. MSW handles API requests locally and IndexedDB stores the mock workspace data. The development scenario panel can change the test role, introduce latency or a create failure, cancel the invitation, revoke Boris's access, and reset the seed. `?scenario=member` opens the same campaign as Boris in another tab. The panel accepts comma-separated flags, such as `owner,create-fail`.

Run `npm run typecheck`, `npm run lint`, `npm run test:unit`, `npm run test:e2e`, and `npm run e2e:matrix` for acceptance. Install the browser engines with `npx playwright install chromium firefox`. The test command runs the complete Chromium project and the affected cases tagged `@firefox` in Firefox. After an isolated diagnostic run, regenerate the matrix from a full acceptance run so it includes both projects. [ADR 0062](../decisions/0062-prototype-browser-and-interaction-evidence.md)

## Run Phase 3

Start the app with the same commands as Phase 2. Open `/w/campaign/search?ws=campaign&q=короткий+отдых&scenario=owner` and follow the “Short Rest” result to the PDF passage. The reader can also be opened directly at `/w/campaign/pdf/rest?page=181&scenario=owner`. The file library has a second fixture with 212 pages and a three-level contents tree.

Use the scenario panel to try `no-ai`, `ai-failure`, `reference-down`, `reference-unconfigured`, `comment-fail`, and `pdf-denied`. The query “медленный ответ” exercises cancellation with earlier results still on screen. Add `lang=en` to check the English search copy. PDF content and reference lookup use mock fixtures. Saving an AI key in the prototype stores a connection flag for the test account. `npm run web:service` runs the same screens against the real search service and model instead of the search mocks, as described in the [search service guide](../development/search-service.md) ([ADR 0074](../decisions/0074-search-service-mode.md)).

The English layout walkthrough records a trace and a screenshot with the Playwright evidence.

## Run Phase 4

Open `/w/campaign/page/world?scenario=owner` for the in-place Tiptap editor or `/w/campaign/page/sessions?scenario=owner` for the Sessions database, template, and session plan. Use `scenario=member` for Boris and `scenario=reader` for Anya. Compare the house rule at `/w/campaign/page/house-rules` under both the owner and reader scenarios. To exercise the cross-screen flow, copy a fragment from `/w/campaign/pdf/rest?page=181&scenario=owner`, paste it into the page body, and assign Replaces from the quote's role menu.

Open the editor before switching the browser offline. Edits queue in the current tab and save in order on reconnect. Pages, access settings, session records, and attachments use the browser-local mock database.

## Run Phase 5

Open `/w/campaign/page/npc?scenario=owner` for the NPC table, saved views, nested filters, bulk actions and editable side peek. The record body uses the note editor in both peek and full-page mode. Open `/w/campaign/page/encounters?scenario=owner` for weighted encounters. Compare with `scenario=reader` to check the authorized rows, properties and links.

Open `/w/campaign/page/sessions?scenario=owner` for the Sessions table and the «План сессии» template. The existing plan at `/w/campaign/page/session-14?scenario=owner` also shows the shared filter builder and the record card picker with call numbers and properties. Saved views, templates and peek width are stored in the browser.

## Run Phase 6

Open `/w/campaign/page/files?scenario=owner` for the file library. Choose a folder from the workspace navigation, upload a document, and open its row to see recognition progress, links, and access. Open the same workspace with `scenario=member` to check the visible files and folders.

Open `/w/campaign/page/session-14?scenario=owner` and follow the recording placeholder to name the file from the link. Audio selected in the library opens the same recognition route choice. The local helper dialog includes a helper simulation in development mode. The server route and the helper both produce a mock transcript. Search it by timecode, save a correction, and choose «Краткое содержание» to review a draft before saving it under a page.

Use `no-ai`, `helper-offline`, `ocr-fail`, `recognition-fail`, `audio-action-fail`, and `recap-save-fail` to exercise recovery. The mock upload queue and processing state use browser-local IndexedDB. The actual local helper installer, device detection, and pairing remain release checks under `S10-B2`.

## Run Phases 7 and 8

Open `/w/campaign/board/gm?scenario=owner,team` for the Session 14 GM board, or `/w/campaign/board/map?scenario=member,team` for the shared board a player can read. The avatar menu and the sidebar open Settings, which holds members, export and the AI connection.

Open `/w/weirmouth?scenario=owner,import` and choose «Импорт из Notion» to import the fixture archives in `tests/e2e/fixtures/notion/`. The end-to-end tests named `MVP-1` to `MVP-15` walk the [MVP validation scenarios](../product/mvp-validation.md) through these screens. MVP-9 is phone use and stays a release check.

## Phase Acceptance Record

Each phase starts by collecting its acceptance record with [`$collect-requirements`](../../.agents/skills/collect-requirements/SKILL.md) in the [prototype plan](../plans/completed/2026-12-02-prototype.md), as a subsection for that phase ([ADR 0067](../decisions/0067-specialist-input-to-task-acceptance.md)). The record reuses the registry IDs of the phase. It adds every action, state and return path the approved boards show for the affected screens, the open findings assigned to the phase, and the comparison and browser evidence that [ADR 0061](../decisions/0061-prototype-phase-design-acceptance.md) and [ADR 0062](../decisions/0062-prototype-browser-and-interaction-evidence.md) require. The phase verdict cites the record's criterion IDs.

## Specified Behavior and Tests

The [specified behavior registry](specified-behaviors.md) lists every desktop `SPECIFIED` item with an ID, its GOST subclauses, how it is checked, and its phase. A test title starts with the ID. One item can have several tests. A `manual` item is walked through in the prototype and recorded with a Playwright trace or video. A `release` item stays `SPECIFIED`.

## Acceptance Matrix

`npm run e2e:matrix` turns the Playwright JSON report into the [acceptance matrix](acceptance-matrix.md). Each registry ID lists its tests, results and trace. A second table lists the `MVP-n` scenario tests and the `F-n` finding rechecks; an `F-n` title must name a finding in the [open findings](../plans/open-findings.md). Acceptance with `$iso-9241-dialogue-review` reads the matrix:

- a passing test, confirmed by a walkthrough, turns the item into `PASS`;
- a failing test turns it into `FAIL` with its origin;
- a manual item takes its status from the recorded walkthrough;
- a release item stays `SPECIFIED`.

Each screen's iteration record gets a «Prototype acceptance» section with the statuses, the verdict, and the commit of the matrix it used.
