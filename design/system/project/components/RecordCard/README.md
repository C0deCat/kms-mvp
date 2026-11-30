# RecordCard

RecordCard shows one database record with its call number, title and properties, as in the First record widget.

Pass each property value as text, a node, or a DataTable cell spec (`{kind, text, tone}`) or a list of them, so a canvas can pass plain data: `{kind: "select", text: "Запланирована", tone: "info"}`, `[{kind: "person", text: "Аня"}]`. Keep to five or six properties; actions go after it in a `kms-actions` row of Buttons.
