# BoardCanvas

BoardCanvas is a board's surface (ADR 0048): a dotted canvas holding `items` in board pixels, the tool palette for editors, a read-only mark for readers, and zoom. With no items it shows `emptyTitle` and `emptyDescription` with the actions passed as children. The host supplies the page header and chat.

`viewport` covers the viewport without a frame. Board items share the same coordinates across overlays. The host can provide `--kms-board-top` for the header clearance and `--kms-board-right-inset` to keep zoom and the empty prompt clear of the active right panel.

In viewport layout the header carries the read-only status. Read-only canvases keep the selected outline and hide resize handles.
