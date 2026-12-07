# BoardCanvas

BoardCanvas is a board's surface (ADR 0048): a dotted canvas holding `items` in board pixels, the tool palette for editors, a read-only mark for readers, and zoom. With no items it shows `emptyTitle` and `emptyDescription` with the actions passed as children. The host supplies the page header and chat.

`viewport` covers the viewport without a frame. Board items share the same coordinates across overlays. The host can provide `--kms-board-top` for the header clearance and `--kms-board-right-inset` to keep zoom and the empty prompt clear of the active right panel.

In viewport layout the header carries the read-only status. Read-only canvases keep the selected outline and hide resize handles. While the host drags, it sets `data-dragging` on the surface (`move`, `nwse`, `nesw` or `pan`) through `surfaceProps`; the surface then keeps that cursor over everything and suppresses text selection (F-60).

With layout="phone", the canvas fills its parent and all items are read-only. Drag or use the arrow keys to pan, pinch or use the zoom buttons to scale, and fit to recover the whole scene. A tap still follows an available card link. camera sets the initial x, y and scale. cameraKey keeps the preview camera across boards for that viewer. modeHref opens an explanation of the phone mode.
