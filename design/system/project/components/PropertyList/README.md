# PropertyList

Desktop applications can pass `onEdit` and an `editor` for an in-place property field. The host manages the edit and saves the result.

PropertyList shows typed record properties in a definition list. Use the same cell data as DataTable or an array of values. `always` is the default display, `whenFilled` hides an empty value, and `hidden` leaves it out.

`editable` makes each value an edit target with the accessible name «Изменить «…»». Relation chips stay links, an empty value reads «Пусто», and «Добавить свойство» follows the list. `locked` keeps a value read-only. `editing` opens the value picker under that row, with a search field and the options, and marks the selected one.

On a phone pass `layout="phone"` ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)). Labels center on their values, each edit target is at least 44 px tall, and the value picker does not open in place: the page shows it as a `BottomSheet` with a search field and a `SheetMenu` of options.
