# DataTable

Desktop tables can supply `renderCell(rowIndex, columnIndex, content)` to wrap a writable value with an editor. Return the original content for read-only cells. The caller owns authorization, focus and persistence.

DataTable is a database view table with typed property headers, cell kinds, the new-record row and the count.

Columns carry the property type icon: `text` for the title, `relation`, `select`, `user` for people, `clock` for edited time. Cells are `{kind, text}` with kind `title`, `relation`, `select` (with `tone`), `person`, `muted` or `empty`. Inside a Widget the table bleeds to the widget edges; pass `flush={false}` elsewhere.

Full pages pass a database config with tabs, tools, active filters, selectable rows, an optional open row and footer calculations. The caller provides rows and columns visible to the active reader. Rollup and date cells display a precomputed value. A linked or widget table can use its existing compact props. A database table without row selection insets its first column so text does not sit against the border.

Desktop dates and rollups use narrow columns. Titles, relations, and text use the space left over. Cells stay on one line by default (ADR 0051). Hover and keyboard focus reveal long values. The title and the optional selection column stay fixed while the table scrolls inside its own container. Supply `minWidth` only when the view requires an explicit width.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"`: each row becomes a card with its title and the view's other properties, labelled by their column, and the footer keeps «Новая запись», the count and the view's calculations, each named by its property. A database config keeps its tabs above the list as one scrolling row, and its tools become icon buttons beside «Новая»; a `search` string adds the search field above them. Tools with `popup` open a sheet. `selectedRows` puts the list in selection mode, which a long press starts: each card shows a 44 px checkbox and selected cards are tinted.

Pass `database.selection` with its actions and clear callback to show the selected-record bar for a nonempty editable selection. The bar stays above the rows on desktop and at the bottom of the scrolling viewport on a phone. Supply `onSelectAll` and `onSelectRow` with `selectedRows` for controlled desktop selection. The header checkbox shows a mixed state when only part of the visible table is selected. [ADR 0064](../../../../../docs/decisions/0064-record-selection-actions.md)

The scroll region has no visible perimeter. The document or widget supplies the background for the pinned column, with opaque hover and selection states.
