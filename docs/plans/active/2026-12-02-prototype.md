# Desktop Prototype

## Task and Acceptance

Build a desktop prototype of the MVP with mocked data, in the React ecosystem, that becomes the base of the real application ([ADR 0056](../../decisions/0056-prototype-as-application-base.md), stack in [ADR 0057](../../decisions/0057-prototype-stack.md)). Use it to see the design in motion and to finish GOST R ISO 9241-110-2016 acceptance of every desktop `SPECIFIED` item. Playwright tests come first, and their results are the evidence for changing each item's status. Phone items stay specified for the release.

Acceptance of the whole plan:
- every desktop item in the [specified behavior registry](../../prototype/specified-behaviors.md) is `PASS`, or stays `SPECIFIED` as a `release` item;
- every screen's iteration record has a «Prototype acceptance» section;
- the Prototype column of the [design status](../../design/screens.md#design-status) is Ready for every screen;
- the desktop parts of the [MVP validation scenarios](../../product/mvp-validation.md) run end to end.

A phase is done when:
- `tsc`, lint, Vitest and Playwright pass;
- every registry item of its screens has a test or a recorded manual walkthrough;
- the screens' records, the design status and the [open findings](../open-findings.md) are updated;
- the phase is committed locally.

## Progress

- [x] Phase 0. Decisions and registry:
  - ADR 0056 to 0058;
  - the [specified behavior registry](../../prototype/specified-behaviors.md) with IDs for every desktop item;
  - the [prototype overview](../../prototype/README.md);
  - harness map rows and a registry check in the validator.
- [ ] Phase 1. KMS Catalog in `packages/ui` ([ADR 0058](../../decisions/0058-kms-catalog-typescript-package.md)):
  - npm workspaces;
  - port of the 103 components to TSX with their CSS and tokens;
  - an ES module and IIFE build, with the IIFE written to `design/system/project/components/`;
  - React 19 for the canvas runtime;
  - screenshot parity of every component preview and desktop artboard;
  - `design:check` verifies the built bundle;
  - an updated `$design-system-component`.
- [ ] Phase 2. Application skeleton and screens 13 and 1:
  - `apps/web`, the router, providers, `packages/contracts`, and MSW with the seeded database;
  - the scenario panel and accessibility helpers;
  - the shell: sidebar, workspace switcher, creating a workspace;
  - the Playwright harness with clock, axe and the matrix script;
  - the `web` entry in `.claude/launch.json` and checks in the pre-commit hook;
  - tests and acceptance of S13 and S01.
- [ ] Phase 3. Screens 7 and 6:
  - search with URL state, timing, reference services, missing AI and house rules;
  - the PDF viewer with pdf.js, the passage and return, selection, comments and contents;
  - tests and acceptance of S07 and S06.
- [ ] Phase 4. Screens 3 and 8:
  - the Tiptap editor with keys, the insert menu, saving, offline and conflict, access, restricted blocks and Replaces;
  - the session plan with cards and the linked view;
  - tests and acceptance of S03 and S08.
- [ ] Phase 5. Screen 4:
  - a `$design-iteration` for F-24, the selection bar;
  - tables, views, AND/OR filters, the resizable peek, templates and weighted draws;
  - tests and acceptance of S04.
- [ ] Phase 6. Screens 5, 10 and 11:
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
  - the desktop parts of MVP validation scenarios 1 to 15 as end-to-end tests;
  - a summary acceptance, the design status at Ready, and `$doc-gardening`.

## Current State

Branch `main`. Latest verified commit `5b4c048`. Phase 0 is done: the decisions, the registry, the plan and the validator check are committed, and harness checks pass. No code exists yet. The registry lists 102 desktop items: 98 `auto`, 1 `manual` and 3 `release`. The harness map gains rows for `apps/`, `packages/` and `tests/e2e/` in the phases that create them, because every row must match a tracked file.

## Decision Log

- [ADR 0056](../../decisions/0056-prototype-as-application-base.md). A desktop prototype that becomes the application, with acceptance from its tests. The user chose desktop only, tests as the basis for status changes, and a prototype that is the base of the real application.
- [ADR 0057](../../decisions/0057-prototype-stack.md). The stack: Vite, TypeScript, React 19, TanStack Router and Query, MSW, Tiptap, pdf.js, Playwright.
- [ADR 0058](../../decisions/0058-kms-catalog-typescript-package.md). KMS Catalog moves to `packages/ui`, with the canvas bundle as a build output.

## Next Step

Start Phase 1:
1. Add the workspaces.
2. Capture baseline screenshots of every component preview and desktop artboard.
3. Port the catalog to `packages/ui` with the dual build.
4. Prove parity on React 19, or record the fallback to React 18.3 in ADR 0057.
