# PropertyMenu

PropertyMenu names the selected property and shows the allowed actions. Pass the display type, property title, and action labels and destinations. Protected actions can use unavailable and a reason.

On a phone pass `layout="phone"` inside a `BottomSheet` that carries the property name and type ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)). The actions become `SheetMenu` rows, and «Удалить свойство» is marked as dangerous. A phone has no column headers, so the sheet opens from the property list in the view settings.
