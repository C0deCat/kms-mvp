# LinkedView

LinkedView embeds a view of a record database with its own filter. The title links to the database; the subtitle names the source and the filter. Rows the member may not open are left out. `layout='cards'` stacks `RecordCard`s on a phone. A member who cannot open the source gets no trace of the view: `state='noaccess'` renders nothing, the same rule as a restricted block. The author sees `hiddenFor`, a note on the view naming who cannot see it and why, so the gap is visible to the one person who can fix it.

A compact linked table can pass minWidth to DataTable when the visible columns fit the reading column.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"`: the rows become the record list of `DataTable`, each record with its title and the view's other properties, lined up with the page text.
