# Phone Layout

## Task and Acceptance

Design the phone layout of the MVP at 390 × 844 ([ADR 0053](../../decisions/0053-phone-layout-scope.md)). The user decided in chat:

- Pages and files have full functionality on a phone: screens 1, 3, 4, 5, 6, 7, 8, 10, 11, 12 and 13.
- Anything that needs the local helper is excluded and shown as unavailable with its reason. The Notion import (2) is out of scope.
- Boards (9) are view-only: pan, zoom, a card in the peek, the chat and dice. No editing of board items.
- Phone only. Tablets keep the desktop layout with the collapsed sidebar.

Every phase runs with [`$design-iteration`](../../../.agents/skills/design-iteration/SKILL.md): shaping with `$impeccable`, components first with `$design-system-component`, local checks, an independent review, `$iso-9241-dialogue-review` on local renders, the iteration record, and a commit. Phone boards go on each screen's own page, named `DS-<Screen>-Phone-<State>`, generated from `design/canvas/src/screen-NN.js`.

Acceptance:

- The screen map shows Phone Accepted for every screen except 2, which is Out of scope.
- Phone boards have no horizontal page scroll, touch targets of at least 44 px, and no restricted content in reader or player markup.
- Desktop boards are unchanged.
- `npm run design:check` has 0 errors. `npm run test:design` and `python scripts/check-docs.py` pass.
- The canvas and KMS Catalog are synced with `$claude-design-sync`, or this plan records «sync pending» with the commit.

## Progress

- [x] **Phase 0: decisions.** ADR 0053, the overview, US-25, validation scenario 9, and the Phone column in the screen map and the validator.
- [x] **Phase 1: phone foundation in KMS Catalog.** `MobileBar` gains nested and light variants with 44 px targets. New components are `MobileDrawer`, `BottomSheet`, `SheetMenu` and `KeyboardBar` (102 components). `DS-Page-Phone` was reshot with no regressions. The `layout="phone"` variants of existing components (`DataTable`, `RecordPeek`, `FilePeek`, `FileTable`, `SettingsWindow`, `TranscriptTable`, `ChatPanel`, `PdfViewer`, `BoardToolbar`) are built in the phase of the screen that first needs them, components first.
- [x] **Phase 2: shell and entry, screens 13, 1 and 7.** Accepted in the [iteration record](../../design/iterations/2026-12-02-phone-shell-entry.md): 21 boards, `SheetActions`, `layout="phone"` variants, and the `kms-phone` 44 px scope.
  - Sign-in, invitation, and the revoked state.
  - The home with the drawer and the workspace switch.
  - Home edit mode in one column: reorder, add, remove, and reset with its confirmation.
  - Search with filters in a sheet, opening the source and returning, and the no-AI and service-unavailable states.
- [x] **Phase 3: pages, screens 3 and 8.** Accepted in the [iteration record](../../design/iterations/2026-12-02-phone-pages.md): 23 boards and `layout="phone"` sheet variants of the page menus, access panels, picker, template menu and filter. The dice block moved to Phase 6.
  - The GM, editor and reader views, and editing in place.
  - The access sheet, restricting a block, the Replaces role, a personal note, and the dice block.
  - The session plan with its linked view and the GM-screen link.
- [x] **Phase 4: databases, screen 4.** Accepted in the [iteration record](../../design/iterations/2026-12-02-phone-databases.md): 27 boards, record-list selection and calculations, icon tools, and phone variants of the property menu and value picker. F-23 to F-25 are open.
  - The record list with view tabs, and filter, sort and calculation in sheets.
  - The full-screen record page with «Добавить свойство», and templates.
  - The random table draw and the empty table.
- [x] **Phase 5: files, screens 5, 6, 10 and 11.** Accepted in the [iteration record](../../design/iterations/2026-12-02-phone-files.md): 130 phone boards and two adjacent session states.
  - Library: upload, link to a page, access, and OCR states.
  - PDF: navigation, the contents sheet, and the fragment selection, comment and reference.
  - Server processing, with the helper route shown as unavailable.
  - The transcript: correction, Summarize, and saving the recap.
- [x] **Phase 6: board view, screen 9.** Accepted in the [iteration record](../../design/iterations/2026-12-02-phone-boards.md): 51 phone artboards and phone entry points from Home and the Session Plan.
  - Pan and zoom, the peek, and the no-access placeholder.
  - Chat, dice, the pin, and the roll log.
  - The dice block on a page, moved from Phase 3 (its desktop boards are on the screen 9 page).
  - The view-only notice.
- [x] **Phase 7: settings, screen 12.** Accepted in the [iteration record](../../design/iterations/2026-12-02-phone-settings.md): 59 phone Settings artboards and two adjacent recovery states.
  - The section list and its sections.
  - Members, revoking a member, and export.
  - The AI connection and its failures. Linked the recording and recap recovery actions and verified their return paths, closing [F-26](../open-findings.md).
  - The local helper shown as available on a computer only.
- [x] **Phase 8: milestone.** Update the screen map, the open findings, [kms-catalog.md](../../design-system/kms-catalog.md) and the [KMS MVP design plan](../active/2026-11-27-kms-mvp-design.md). Run `$doc-gardening` and `$claude-design-sync`, then move this plan to `completed/`.
  - Accepted in the [iteration record](../../design/iterations/2026-12-02-phone-milestone.md): six phone sign-in states close F-22, the phone filter sheet gives values a full-width row and closes F-23, and the 44 px block-access labels close F-25. F-24 stays open for its own desktop and phone iteration.
  - Synced. The 514 artboards exceed the 512-file limit of one canvas, so the phone boards moved to their own local folder and canvas ([ADR 0055](../../decisions/0055-separate-phone-canvas.md)).

## Current State

Branch `main`. Latest verified commit `32c2474`. Phases 0–8 are done. KMS MVP has 514 artboards on two canvases ([ADR 0055](../../decisions/0055-separate-phone-canvas.md)): 193 desktop boards in `design/canvas/project/` and 321 phone boards in `design/canvas-phone/project/`. KMS Catalog has 103 components. The screen map shows Phone Accepted for 1 and 3–13, and Out of scope for 2. F-22, F-23, F-25 and F-26 are closed. F-24 is open.

Synced at milestone end: the [KMS MVP canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri) as `1796234715-0121`, the [KMS MVP · Phone canvas](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck) as `1796234676-8357`, and KMS Catalog as `1796232684-ae03`. All were read back with no differences.

## Decision Log

- [ADR 0053](../../decisions/0053-phone-layout-scope.md): phone layout scope and shared phone patterns.
- [ADR 0054](../../decisions/0054-interim-sync-at-milestone-pause.md): interim sync at this pause; Phase 8 still syncs.
- [ADR 0055](../../decisions/0055-separate-phone-canvas.md): phone boards on a separate local folder and canvas.

## Resuming in a new thread

The milestone was paused here on purpose. Any runtime can continue it from this section.

**Start.** Read [AGENTS.md](../../../AGENTS.md), [ADR 0053](../../decisions/0053-phone-layout-scope.md) and [ADR 0054](../../decisions/0054-interim-sync-at-milestone-pause.md), this plan, and the phone iteration records for [shell and entry](../../design/iterations/2026-12-02-phone-shell-entry.md), [pages](../../design/iterations/2026-12-02-phone-pages.md), [databases](../../design/iterations/2026-12-02-phone-databases.md), [files and recordings](../../design/iterations/2026-12-02-phone-files.md), [boards, chat, and dice](../../design/iterations/2026-12-02-phone-boards.md) and [Settings and AI recovery](../../design/iterations/2026-12-02-phone-settings.md). Then follow the next open phase.

**Per-phase workflow.**

1. Shape the phase with `$impeccable adapt`, against the accepted desktop boards.
2. Build the phone component variants first with `$design-system-component`: `layout="phone"`, the README, `index.d.ts`, then `npm run design:install-ds`.
3. Add `phoneBoards()` to `design/canvas/src/screen-NN.js` and return `[...desktopBoards(), ...phoneBoards()]` from `boards()`. Use a local `pb(stem, title, height, parts, vals)` that calls `phoneBoard()` from `tools/design/lib/artboard.js`. Build with `npm run design:build -- --page screen-NN`.
4. Place new boards with `tools/design/phone/place.py`, fix heights with `tools/design/phone/heights.mjs --fix`, and check targets with `tools/design/phone/targets.mjs`. See [Phone Boards](../../development/design-workbench.md#phone-boards).
5. Reshoot with `npm run design:shots -- --page screen-NN`, then run `design:check` and `test:design` (`--workers=1` on a loaded machine).
6. Run the independent review as a general-purpose subagent with the filled-in [review brief](../../../.agents/skills/design-iteration/references/review-brief.md), and fix what it finds.
7. Run `$iso-9241-dialogue-review` against the accepted desktop boards.
8. Write the iteration record `docs/design/iterations/2026-12-02-phone-<area>.md` with a `## Scenario and Baseline` section.
9. Update the screen map's Phone column, the open findings and this plan, then commit.

**Conventions from Phases 2–4.**

- Every screen has the root `MobileBar` with the workspace switcher.
- Menus, pickers, access panels and short dialogs are a `BottomSheet`, with `SheetActions` as its last child. Flows link through `backHref`, `closeHref` and `SheetMenu` item `href`s.
- Each role's vals carry only what that role may see. Search the generated player and reader markup for restricted text before review.
- Phone boards link only to phone boards. Map desktop links as `phoneDatabaseLinks()` in `screen-04.js` and `phoneSessionLinks` in `screen-08.js` do.
- Targets are at least 44 px through the `kms-phone` scope. Links inside running text are exempt.
- A feature that needs the PC helper is shown as unavailable with «Доступно на компьютере с помощником».
- Commit messages end with the Co-Authored-By line. The pre-commit hook runs the harness checks and `design:check`.
- Write scripts with non-ASCII text to files, not shell heredocs, and run Python with `PYTHONIOENCODING=utf-8`.

**Phase briefs.**

- **Phase 5, files.** Screen 5: `DS-Files*`, 6 hand-made boards; vary `FileTable` and `FilePeek`. Screen 6: `DS-PDF-*`, 7 boards from `screen-06.js`; vary `PdfViewer`. Screen 10: `DS-Audio-*`, 7 hand-made boards; server processing only, with no pairing or helper boards on a phone. Screen 11: `DS-Transcript-*`, 8 boards from `screen-11.js`; vary `TranscriptTable`. Screens 5 and 10 have no source file yet, so add `screen-05.js` and `screen-10.js` for their phone boards only and keep the hand-made desktop boards.
- **Phase 6, board view.** Screen 9: `DS-Board-*`, 37 boards. View only: pan and zoom, the peek, the no-access placeholder, chat as a full `ChatPanel` sheet, and dice open, roll, error, pin and log. Add the dice block on a page and the view-only notice. `BoardToolbar` gets the view-only set.
- **Phase 7, settings.** Screen 12: `DS-Settings-*`, 36 boards. `SettingsWindow` becomes a section list that opens each section. The local helper section says it works on a computer only.
- **Phase 8, milestone.** Update the docs listed in the Phase 8 item, run `$doc-gardening` and the final `$claude-design-sync`, and move this plan to `completed/`. Settle F-22, and F-23 to F-25 where cheap.

## Next Step

None. The milestone is complete. F-24, the selection bar with bulk actions, needs its own iteration for desktop and phone record lists. The [KMS MVP design plan](../active/2026-11-27-kms-mvp-design.md) holds the next step.
