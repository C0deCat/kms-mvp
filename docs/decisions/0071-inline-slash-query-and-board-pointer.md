# 0071. Inline Slash Query and Board Pointer Handling

- **Status:** Accepted
- **Date:** 2026-12-07

## Context

After Phase 8 the user reviewed the running prototype and reported three problems ([F-58, F-59 and F-60](../plans/open-findings.md)):

- The insert menu moves focus into a search field of its own and scrolls twice. The approved editor boards and the Catalog `InsertMenu` show the query as a line after «/», not as a field. [F-45](../plans/open-findings.md) only showed a copy of the slash in the block.
- The workspace sidebar shows two dividers above «Настройки».
- On the board, the cursor does not change at the frame handles, and a drag can select text or start the browser's own drag of an image or a page card.

The user approved the fix in chat on 2026-12-07.

## Decision

- «/» is typed into the block, and focus and the caret stay there. The query is typed after the slash in the block and filters the insert menu. While the menu is open, the block is its combobox: it carries `aria-expanded`, `aria-controls` and `aria-activedescendant`. ↑ and ↓ move the active option, and Enter inserts and removes «/» and the query.
- Nothing is saved while the menu is open. Escape, Space with no match, and Tab close it and keep «/» and the query as text. Deleting the slash closes it, leaving the block as it was.
- The menu, like the other note pickers, scrolls in one area. The query line and the key hint stay in view.
- The «@» page picker and the record, view, quote and file pickers keep their own search fields, as their boards show.
- On a board, an editor's items show the move cursor and each corner handle its resize cursor. A drag suppresses text selection and the browser's own drag. Each corner resizes from that corner.

## Alternatives

- Keep the search field and mirror the query in the block, as F-45 did. Rejected: focus leaves the text, which the user rejected.
- Save the slash and query as the user types. Rejected: an abandoned menu would leave edits in the page history.
- Make every picker inline. Rejected: the page, record and file pickers search other material and their boards show a field.

## Consequences

S03-S2 now says that the block becomes the combobox, and the tests type the query into the block. F-45's display copy of the slash is removed. The Catalog `BoardItem` gains an editable modifier with cursors, larger handle hit areas and non-draggable images and links; the board visuals do not change.
