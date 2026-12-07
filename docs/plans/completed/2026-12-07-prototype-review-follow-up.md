# Prototype Review Follow-Up

## Task and Acceptance

Fix the three problems the user found in the running prototype after Phase 8 ([ADR 0071](../../decisions/0071-inline-slash-query-and-board-pointer.md)). The user approved this record with the plan in chat on 2026-12-07.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| F-58 | «/» opens the insert menu with focus and the caret still in the block after the slash. The query is typed in the block and filters the menu. ↑ and ↓ move the active option, exposed through `aria-activedescendant` on the block. Enter inserts and removes «/» and the query. Esc and Space with no match close the menu and leave «/» and the query as saved text. Backspace over the slash closes the menu with focus and the caret in the same block. Nothing is saved while the menu is open. The menu has one scroll area, and its query line and foot stay visible. | User review 2026-12-07, [F-58](../open-findings.md), [F-45](../open-findings.md), S03-S2, [editor board](../../../design/canvas/project/DS-Page-Editor.dc.html), Catalog `InsertMenu`, GOST 4.4.5, 4.7.6 | `F-58` tests in both browsers and the updated `S03-S2` tests |
| F-59 | The workspace sidebar has one footer with one divider, as on the boards. | User review, [F-59](../open-findings.md), Sidebar boards, GOST 4.4.5 | `F-59` test and a paired capture |
| F-60 | For an editor with Выбор, an item shows the move cursor and each corner handle its resize cursor, with a hit area of at least 20 px. A drag moves the item without selecting text or starting the browser's own drag of images and links. Each corner resizes from that corner and keeps the opposite corner fixed. A reader's items keep their link and default cursors. Keyboard move and resize under S09-B2 are unchanged. | User review, [F-60](../open-findings.md), S09-B2, GOST 4.4.5, 4.7.6 | `F-60` tests in both browsers and the `S09-B2` tests |

Constraints: the «@» page picker and the record, view, quote and file pickers keep their search fields. Catalog changes go through `$design-system-component`. Each test title starts with its ID. A full run passes before the findings close.

## Progress

- [x] Record ADR 0071, the findings and the S03-S2 wording.
- [x] F-59: pass the footer contents to `Sidebar` without a second `SidebarFooter`.
- [x] F-58: type the slash query in the block, a controlled insert list without a field, one scroll area. `f58.spec.ts`, `f59.spec.ts` and the migrated slash tests pass in both browsers.
- [x] F-60: Catalog cursors, handle hit areas and non-draggable media; corner-aware resize and drag handling on the board.
- [x] Update the tests, run both browsers, one full run, the matrix, and the preview walkthrough. The full run at `9eef39e` passed 344 of 345; the one failure was a Firefox `page.goto` load timeout in an F-58 test that passed in every other run. The walkthrough found the menu covering an empty block, fixed by repositioning after each render.
- [x] Record the prototype follow-up in the note page, GM board and home iteration records and close the findings.

## Current State

Complete. Latest verified commit `1394ed5`: the full run passed 347 of 347 tests in Chromium and Firefox, and the regenerated [acceptance matrix](../../prototype/acceptance-matrix.md) shows F-58, F-59 and F-60 as PASS. The findings are closed in the [open findings](../open-findings.md) and the note page, GM board and workspace home iteration records.

## Decision Log

- 2026-12-07. `NoteText` ignores echoes of text it reported itself, because React renders a reported text after ProseMirror has applied the next keystroke; without this, fast typing after the slash reset the editor in Firefox.
- 2026-12-07. Cancelling a picker opened at a slash puts the caret back where the slash was, so a refocused block does not restore an older caret a frame later.
- 2026-12-07. F-60 does not capture the pointer on the surface: the window already receives the moves, and capture would retarget the click that opens a page card. Placing tools show the default cursor over items, because a press on an item selects it rather than placing.
- 2026-12-07. A resize starts from the item's laid-out size, so a card without a stored height no longer jumps to 120 px when pulled from a north corner.
- 2026-12-07. The walkthrough showed the insert menu placed before an empty block moved as the slash was typed, covering the block. An open popup is now repositioned after every render, not only on resize and scroll.
- 2026-12-07. [ADR 0071](../../decisions/0071-inline-slash-query-and-board-pointer.md): the slash query is typed in the block, nothing is saved while the menu is open, and board drags suppress selection and the browser's own drag.

## Next Step

None. The next prototype review reopens work through a new plan.
