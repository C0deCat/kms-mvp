# Desktop Prototype

## Task and Acceptance

Build a desktop prototype of the MVP with mocked data, in the React ecosystem, that becomes the base of the real application ([ADR 0056](../../decisions/0056-prototype-as-application-base.md), stack in [ADR 0057](../../decisions/0057-prototype-stack.md)). Use it to see the design in motion and to finish GOST R ISO 9241-110-2016 acceptance of every desktop `SPECIFIED` item. Playwright tests come first, and their results are the evidence for changing each item's status. Phone items stay specified for the release.

Acceptance of the whole plan:
- every desktop item in the [specified behavior registry](../../prototype/specified-behaviors.md) is `PASS`, or stays `SPECIFIED` as a `release` item;
- every screen's iteration record has a «Prototype acceptance» section;
- the Prototype column of the [design status](../../design/screens.md#design-status) is Ready for every screen;
- the desktop parts of the [MVP validation scenarios](../../product/mvp-validation.md) run end to end.

Each phase starts with its acceptance record, collected with [`$collect-requirements`](../../../.agents/skills/collect-requirements/SKILL.md) and agreed with the user, as described in the [prototype overview](../../prototype/README.md#phase-acceptance-record). From Phase 7, the phase review and verdict cite its criterion IDs. Each phase closes after the following checks and records are complete. [ADR 0061](../../decisions/0061-prototype-phase-design-acceptance.md) · [ADR 0062](../../decisions/0062-prototype-browser-and-interaction-evidence.md)

- `tsc`, lint, and Vitest pass. Run Playwright and resolve any failures or record them as deferred findings under the criteria below.
- Compare the running prototype with approved local artboards and established interface conventions for each affected screen, state, and transition. Use comparable roles, data, and viewports and check KMS Catalog components, layout, copy, states, and interaction patterns. If the phase has no user-facing changes, record visual comparison as `N/A` with a reason.
- In the GOST R ISO 9241-110-2016 review, trace each applicable behavior specified during artboard acceptance to the registry and a test or recorded walkthrough that exercises it fully. Record and check any missing registry items or coverage. Release-only items remain `SPECIFIED`.
- Fix and recheck every discrepancy, or record an [open finding](../open-findings.md) with expected behavior, evidence, the later phase that owns the fix, and a criterion for rechecking it. A deferred finding keeps its observed status and the screen remains `Partial` while the discrepancy is open.
- Explicitly agree and record any departure prompted by a new user requirement. Update the affected artboards and specifications through a design iteration in the same implementation phase and accept the result against the approved revision.
- Record the reviewed versions, scenarios, compared captures or traces, registry evidence, findings, and verdict for each affected screen. Update the design status and open findings.
- the phase is committed locally.

## Progress

- [x] Phase 0. Decisions and registry:
  - ADR 0056 to 0058;
  - the [specified behavior registry](../../prototype/specified-behaviors.md) with IDs for every desktop item;
  - the [prototype overview](../../prototype/README.md);
  - harness map rows and a registry check in the validator.
- [x] Phase 1. KMS Catalog in `packages/ui` ([ADR 0058](../../decisions/0058-kms-catalog-typescript-package.md)):
  - npm workspaces;
  - port of the 103 components to TSX with their CSS and tokens;
  - an ES module and IIFE build, with the IIFE written to `design/system/project/components/`;
  - React 19 for the canvas runtime;
  - screenshot parity of every component preview and desktop artboard;
  - `design:check` verifies the built bundle;
  - an updated `$design-system-component`.
- [x] Phase 2. Application skeleton and screens 13 and 1:
  - `apps/web`, the router, providers, `packages/contracts`, and MSW with the seeded database;
  - the scenario panel and accessibility helpers;
  - the shell: sidebar, workspace switcher, creating a workspace;
  - the Playwright harness with clock, axe and the matrix script;
  - the `web` entry in `.claude/launch.json` and checks in the pre-commit hook;
  - tests and acceptance of S13 and S01.
- [x] Phase 3. Screens 7 and 6:
  - search with URL state, timing, reference services, missing AI and house rules;
  - the PDF viewer with pdf.js, the passage and return, selection, comments and contents;
  - tests and acceptance of S07 and S06.
- [x] Phase 4. Screens 3 and 8. The editor and PDF follow-up is accepted. Session Plan design findings have Phase 5 assignments.
  - the Tiptap editor with keys, the insert menu, saving, offline and conflict, access, restricted blocks and Replaces;
  - the session plan with cards and the linked view;
  - tests and acceptance of S03, S08-B1 through S08-B3, and S06-B5.
- [x] Phase 5. Screen 4. The initial desktop database acceptance passed and the Phase 5 Session Plan findings were closed. The later user review is tracked under Acceptance Follow-up:
  - a `$design-iteration` for F-24, the selection bar;
  - tables, views, AND/OR filters, the editable and resizable peek, templates and weighted draws;
  - apply the shared peek, session table and template controls, filter builder, and record presentation to the Phase 4 Session Plan findings F-27, F-35, F-36, and F-39;
  - tests and acceptance of S04.
  - The selection iteration uses `DS-Database-Selected` and `DS-Database-Phone-Selected` against `7eed82b`. Accept the clearance and bulk actions, and compare the desktop prototype owner and reader paths with the local boards.
- [x] Phase 6. Screens 5, 10 and 11. The desktop flows and S08-B4 are accepted. F-44 and F-54 carry to Phase 8:
  - uploads, OCR, file access and the panel;
  - helper pairing, routes, progress and retries;
  - the transcript, corrections, Summarize and the recap;
  - tests and acceptance of S05, S10, S11 and S08-B4.
- [ ] Phase 7. Screens 9 and 12:
  - the board tools, chat between tabs, dice and the pin;
  - Settings dialogs, revocation, export and the AI connection;
  - tests and acceptance of S09, S12 and S08-B5.
- [ ] Phase 8. Screen 2 and end-to-end acceptance:
  - the Notion import;
  - review Phase 2 and 3 acceptance evidence against the current criteria and walk through scenarios that lack the required evidence;
  - resolve F-41 from Phase 3. Check PDF contents during loading, after rendering, and with a selection. Verify mouse expansion separately from navigation, nested keyboard paths, pinning, and focus restoration;
  - recheck the second-tab Firefox service-worker startup reported in F-44;
  - check direct opening and return for newly uploaded PDFs and images under F-54;
  - agree a Files acceptance record and fix or defer the board differences in F-55 before the end-to-end acceptance;
  - the desktop parts of MVP validation scenarios 1 to 15 as end-to-end tests;
  - a summary acceptance, the design status at Ready, and `$doc-gardening`.

### Acceptance follow-up

- [ ] Recheck the page and database issues from the user review under [ADR 0065](../../decisions/0065-page-database-acceptance-follow-up.md). F-45, F-46, F-49, F-50 and F-51 are prototype findings. Repeat the affected editor, record and Session scenarios before final desktop acceptance. F-47, F-48 and F-52 belong to the MVP. Phase 6 closed F-53.

- [x] Repeat acceptance of the Phase 4 scope under ADR 0061. The review of S03, S08-B1 through S08-B3, and S06-B5 returned Changes Required on 2026-12-04.
- [x] Close F-28 through F-34 and F-37 through F-38 before Phase 5. Repeat the affected acceptance scenarios, including separate checks of pointer drag, menu movement, and keyboard movement.
- [x] Close F-40, F-42, and F-43 before Phase 5. Run the full Chromium project and the affected Firefox scenarios. Update the continuation artboards and accept their implementation.
- Apply the revised closeout criteria to Phases 5 through 8. After each implementation iteration, run the changed scenarios and affected adjacent transitions in both browsers. At phase close run complete Chromium coverage and affected Firefox cases in Playwright. Keep the Phase 2 and 3 evidence review and F-41 closeout in Phase 8.

## Current State

Branch `main`. Latest verified implementation commit `b3a64b3`. Phases 0 to 6 are complete under this plan, with the Phase 8 deferrals below. PDF Viewer remains `Partial` for F-41. Session Plan remains `Partial` for the GM board flow and Firefox startup. Files and Audio Processing remain `Partial` for F-54 and F-44 respectively. KMS Catalog has 103 TypeScript components in `packages/ui`. The build produces `@kms/ui` for the application and an IIFE for both canvases. The local workbench runs React 19.3.1. The registry lists 103 desktop items, with 99 `auto`, 1 `manual`, and 3 `release`.

Phase 1 acceptance compared 193 desktop artboards and 104 component previews in Chromium against the React 18.3.1 baseline. In the first controlled comparison, 295 matched pixel for pixel. The `BoardCanvas` preview and `DS-Settings-Entry` differed in six pixels and one pixel respectively. Repeated captures produced exact matches for both, and repeated captures within the same React version reproduced the pixel variation. The final build matched all 297 cases, including recaptures. The report is `design/.shots/phase1-parity-final/report.json`.

Phase 2 added the Vite application, API contracts, MSW with an IndexedDB seed, the development scenario panel, and the sign-in and workspace home flows. All seven Phase 2 registry items passed across 10 Playwright tests. The [sign-in review](../../design/iterations/2026-12-01-sign-in.md#prototype-acceptance) and [workspace home review](../../design/iterations/2026-12-02-workspace-home.md#prototype-acceptance) record the walkthroughs. TypeScript, ESLint, five Vitest tests, the Vite build, all 640 design Playwright tests, `design:check`, and the staged harness validator passed. Claude Design sync is pending because this runtime has no artifact publishing access.

Phase 3 added URL-backed workspace search and the pdf.js reader, with a focused passage, search return, file access checks, keyboard selection, comments, and a pinnable contents tree. All 22 Phase 3 registry items passed. The [search review](../../design/iterations/2026-12-01-workspace-search.md#prototype-acceptance) and [PDF review](../../design/iterations/2026-12-01-pdf-viewer.md#prototype-acceptance) record the walkthroughs and the fixes from independent review. The full suite passed 32 prototype tests, 640 design tests, and five unit tests. TypeScript, lint, the Vite build, `design:check`, and the staged harness validator also passed. At the end of Phase 3, Workspace Search was Ready and the PDF Viewer was Partial pending S06-B5. The catalog and canvas install is local. Claude Design publication is pending because this runtime cannot publish the artifacts.

Phase 4 added in-place Tiptap editing, keyboard menus, autosave with offline recovery, page and block access, attachments, reference quotes with Replaces, and session templates with linked records. All 15 Phase 4 registry items passed across a full run of 47 prototype tests. TypeScript, ESLint, five unit tests, the Vite build, the design check, and the staged harness validator passed. The Note Page and PDF Viewer are Ready. Session Plan is Partial pending the recording flow in Phase 6 and the GM board flow in Phase 7. The session preview will adopt the shared editable and resizable peek in Phase 5. Phase 4 changed application code only. The evidence is in the [editor review](../../design/iterations/2026-12-01-note-page.md#prototype-acceptance), [session plan review](../../design/iterations/2026-12-01-session-plan.md#prototype-acceptance), and [PDF review](../../design/iterations/2026-12-01-pdf-viewer.md#prototype-acceptance).

The Phase 4 follow-up connected the Catalog `BlockMenu` to the editor and verified its layout, dismissal, and focus handling. All 48 prototype tests and 640 design tests passed. The updated Catalog bundle is installed locally. [Editor review](../../design/iterations/2026-12-01-note-page.md#prototype-acceptance)

The Phase 4 repeat review used checkout `54b5ce3` and the approved desktop artboards rendered locally. All 48 prototype tests passed and the matrix was regenerated. The comparison and supplemental browser walkthroughs found unmet design or behavioral requirements. That review returned `Partial` for the Note Page, Session Plan, and PDF Viewer. Findings F-27, F-35, F-36, and F-39 have Phase 5 assignments. [Editor repeat review](../../design/iterations/2026-12-01-note-page.md#phase-4-reacceptance) · [Session Plan repeat review](../../design/iterations/2026-12-01-session-plan.md#phase-4-reacceptance) · [PDF repeat review](../../design/iterations/2026-12-01-pdf-viewer.md#phase-4-reacceptance)

The initial follow-up on 2026-12-04 closed F-28 through F-34 and F-37 through F-38. Its verdict set Note Page and PDF Viewer to `Ready`. Session Plan is `Partial` with the Phase 5 findings and the Phase 6 and 7 scenarios recorded. All 54 prototype tests, 640 design tests, and five unit tests passed. TypeScript, ESLint, the Vite build, the design check, and the staged harness validator passed. The KMS Catalog callback change is installed locally. [Editor fixes acceptance](../../design/iterations/2026-12-01-note-page.md#phase-4-fixes-acceptance) · [PDF fixes acceptance](../../design/iterations/2026-12-01-pdf-viewer.md#phase-4-fixes-acceptance) · [Session Plan regression](../../design/iterations/2026-12-01-session-plan.md#phase-4-follow-up-regression)

The pre-Phase-5 follow-up closed F-40, F-42, and F-43. Chromium passed 63 tests and Firefox passed nine affected tests. All 640 design tests and five unit tests passed. The production build rendered the PDF with its bundled worker in both browsers. The Note Page remains `Ready`. The desktop artboard changes are local, with Claude Design sync pending for `6124401`. [Editor follow-up](../../design/iterations/2026-12-01-note-page.md#pre-phase-5-continuation-acceptance) · [PDF follow-up](../../design/iterations/2026-12-01-pdf-viewer.md#pre-phase-5-pdf-follow-up) · [Acceptance matrix](../../prototype/acceptance-matrix.md)

Phase 5 implemented the desktop record database and reused it in Sessions. It closed F-24, F-27, F-35, F-36 and F-39. All eight Screen 4 IDs and the three affected Session Plan IDs passed in both browsers. Full verification passed 71 Chromium, 20 Firefox, 640 design, and five unit tests. TypeScript, ESLint, the production build, the design checker and the staged harness validator passed. Claude Design sync is pending for `b08cf8e`. [Record database acceptance](../../design/iterations/2026-12-01-record-database.md#prototype-acceptance) · [Session reacceptance](../../design/iterations/2026-12-01-session-plan.md#phase-5-reacceptance) · [Acceptance matrix](../../prototype/acceptance-matrix.md)

Phase 6 added the Files library, simulated OCR and speech recognition, helper pairing, transcript editing and recap pages. It resolved the Session template placeholder to the same file block used by the editor and closed F-53. The [acceptance matrix](../../prototype/acceptance-matrix.md) records all 23 automated Phase 6 IDs. The real helper installation and on-device pairing remain `SPECIFIED` under S10-B2. The full browser run covered 100 Chromium and 48 Firefox cases. One Chromium pairing test passed on retry. The final run of 16 affected browser cases passed without retries after waiting for the lock response before advancing the clock. The final Catalog bundle passed 640 design tests. The build, TypeScript, ESLint, five unit tests, design check, and staged harness check passed. Claude Design sync is pending for `b3a64b3`. [Files](../../design/iterations/2026-12-01-file-library.md#prototype-acceptance) · [Audio Processing](../../design/iterations/2026-12-01-audio-processing.md#prototype-acceptance) · [Transcript and Recap](../../design/iterations/2026-12-01-transcript-recap.md#prototype-acceptance) · [Session Plan](../../design/iterations/2026-12-01-session-plan.md#phase-6-prototype-acceptance)

## Decision Log

- [ADR 0056](../../decisions/0056-prototype-as-application-base.md). A desktop prototype that becomes the application, with acceptance from its tests. The user chose desktop only, tests as the basis for status changes, and a prototype that is the base of the real application.
- [ADR 0057](../../decisions/0057-prototype-stack.md). The stack: Vite, TypeScript, React 19, TanStack Router and Query, MSW, Tiptap, pdf.js, Playwright.
- [ADR 0058](../../decisions/0058-kms-catalog-typescript-package.md). KMS Catalog moves to `packages/ui`, with the canvas bundle as a build output.
- [ADR 0061](../../decisions/0061-prototype-phase-design-acceptance.md). Phase acceptance compares the running prototype with approved design and verifies the specifications used to accept the artboards.
- [ADR 0062](../../decisions/0062-prototype-browser-and-interaction-evidence.md). Browser evidence covers Chromium and affected Firefox scenarios, separate input paths and intermediate states.
- [ADR 0063](../../decisions/0063-note-editor-continuation.md). An editable note ends in one continuation line for the next editing action.
- [ADR 0064](../../decisions/0064-record-selection-actions.md). A shared selection bar exposes the count, clear action, property editing and duplication for editable selections.

- [ADR 0065](../../decisions/0065-page-database-acceptance-follow-up.md). The user review distinguishes prototype reacceptance, remaining MVP property behavior, and the two directions of file links.

## Next Step

Start Phase 7 with the GM screen and Settings. Implement board tools, cross-tab chat, dice and pinning, and the Settings dialogs for access, revocation, export, and the AI connection. Verify S09, S12, and the Session Plan's GM board link under S08-B5.
