# FilterBuilder

FilterBuilder shows nested AND and OR groups. Each condition takes a property, an operator, a value and the corresponding options. The group label and control names provide context without color.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"` inside a full `BottomSheet`: the sheet gives the title, and its `SheetActions` carry «Отмена» and «Применить», so the builder drops its frame, heading and buttons.
