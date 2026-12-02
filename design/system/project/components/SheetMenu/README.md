# SheetMenu

SheetMenu is a list of actions inside a `BottomSheet` with `flush` ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)). It replaces desktop menus such as `BlockMenu`, `WidgetActionsMenu` and the overflow menus on a phone. Each row is at least 52 px tall, with an icon, a label, an optional `hint` below it, and on the right a check for a chosen option, a chevron for a nested level, or a `meta` value. `heading` rows group items, `separator` rows split them, `danger` marks a destructive action, and `unavailable` keeps an item visible but inactive with its reason in `hint`, such as the local helper on a phone. A menu where no item has an icon, such as a list of property values, drops the icon column.

Props: `label` and `items` (`{ label, hint, icon, meta, heading, checked, chevron, danger, unavailable, separator }`).
