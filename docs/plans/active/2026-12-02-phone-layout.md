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
- [ ] **Phase 5: files, screens 5, 6, 10 and 11.**
  - Library: upload, link to a page, access, and OCR states.
  - PDF: navigation, the contents sheet, and the fragment selection, comment and reference.
  - Server processing, with the helper route shown as unavailable.
  - The transcript: correction, Summarize, and saving the recap.
- [ ] **Phase 6: board view, screen 9.**
  - Pan and zoom, the peek, and the no-access placeholder.
  - Chat, dice, the pin, and the roll log.
  - The dice block on a page, moved from Phase 3 (its desktop boards are on the screen 9 page).
  - The view-only notice.
- [ ] **Phase 7: settings, screen 12.**
  - The section list and its sections.
  - Members, revoking a member, and export.
  - The AI connection and its failures.
  - The local helper shown as available on a computer only.
- [ ] **Phase 8: milestone.** Update the screen map, the open findings, [kms-catalog.md](../../design-system/kms-catalog.md) and the [KMS MVP design plan](2026-11-27-kms-mvp-design.md). Run `$doc-gardening` and `$claude-design-sync`, then move this plan to `completed/`.

## Current State

Branch `main`. Latest verified commit `371c7f3`; Phase 4 is done and committed after it. KMS Catalog has 103 components, installed locally and not yet synced. Phone boards: 21 for screens 13, 1 and 7, 23 for screens 3 and 8, and 27 for screen 4, generated from `design/canvas/src/screen-NN.js` with `phoneBoard()`. `design:check` reports 264 artboards with zero errors, and all 373 render tests pass. The screen map shows Phone Accepted for 1, 3, 4, 7, 8 and 13, Out of scope for 2, and Not started for the rest. F-22 to F-25 are open.

## Decision Log

- [ADR 0053](../../decisions/0053-phone-layout-scope.md): phone layout scope and shared phone patterns.

## Next Step

Phase 5: run `$design-iteration` for files on phone, screens 5, 6, 10 and 11, starting with the file library and uploading from the phone.
