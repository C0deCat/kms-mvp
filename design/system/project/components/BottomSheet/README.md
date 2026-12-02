# BottomSheet

BottomSheet holds menus, pickers, access panels, filters and short dialogs on a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)). It rises from the bottom edge over a scrim, with a grab handle, a serif `title`, an optional `description`, a close button, a scrolling body, and an action row: pass `SheetActions` as the last child (the `actions` prop does the same from code). A `backLabel` adds a back button for a second level, such as choosing a person inside the access sheet. `full` makes it nearly full height for long content such as a filter builder. A confirmation uses `role="alertdialog"` with the destructive action in `actions`.

Props: `title`, `label` (when there is no title), `description`, `role`, `modal`, `scrim`, `contained` (default true), `full`, `flush` (no body padding, for `SheetMenu`), `closable`, `closeLabel`, `backLabel`, `actions`, `stackActions` (one column, the first action at the bottom), `style`, and `children`.
