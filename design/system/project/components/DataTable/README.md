# DataTable

DataTable is a database view table with typed property headers, cell kinds, the new-record row and the count.

Columns carry the property type icon: `text` for the title, `relation`, `select`, `user` for people, `clock` for edited time. Cells are `{kind, text}` with kind `title`, `relation`, `select` (with `tone`), `person`, `muted` or `empty`. Inside a Widget the table bleeds to the widget edges; pass `flush={false}` elsewhere.

Full pages pass a database config with tabs, tools, active filters, selectable rows, an optional open row and footer calculations. The caller provides rows and columns visible to the active reader. Rollup and date cells display a precomputed value. A linked or widget table can use its existing compact props. A database table without row selection insets its first column so text does not sit against the border.

Cells do not wrap (ADR 0051). In a full-page database the title column, and the selection column before it, stay fixed on the left while a table wider than its box scrolls sideways; a thin line marks the fixed edge.
