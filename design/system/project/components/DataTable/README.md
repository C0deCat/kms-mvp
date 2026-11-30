# DataTable

DataTable is a database view table with typed property headers, cell kinds, the new-record row and the count.

Columns carry the property type icon: `text` for the title, `relation`, `select`, `user` for people, `clock` for edited time. Cells are `{kind, text}` with kind `title`, `relation`, `select` (with `tone`), `person`, `muted` or `empty`. Inside a Widget the table bleeds to the widget edges; pass `flush={false}` elsewhere.
