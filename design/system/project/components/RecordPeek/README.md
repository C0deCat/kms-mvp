# RecordPeek

RecordPeek shows a record beside its database. The default `card` layout is a non-modal card. `layout="split"` is the side peek from [ADR 0046](../../../../../docs/decisions/0046-side-peek-half-screen-page.md): a full-height panel on the right half of the window, mounted as an aside beside the main column. The table stays usable on the left.

In the split layout the left edge is a resize separator. You can drag it or move it with the arrow keys in 5% steps, between 30% (at least 360 px) and 70% of the window, and the width is remembered. `width` sets it, and `resizing` shows the active handle. The bar holds the save status, «Открыть как страницу» and close. The body is the record page: the title, then children, usually an editable `PropertyList`, page `Block`s with the «/» menu, and `Backlinks`. For a reader without edit rights, pass a non-editable list and blocks, and leave out what they cannot open.
