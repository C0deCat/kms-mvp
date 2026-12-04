# FilterBuilder

FilterBuilder shows nested AND and OR groups. Each condition takes a property, an operator, a value and the corresponding options. The group label and control names provide context without color. An interactive host passes the property, operator, and value change callbacks, and maintains its own draft until Apply. Nested groups support their own operator, add and remove controls.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"` inside a full `BottomSheet`: the sheet gives the title, and its `SheetActions` carry «Отмена» and «Применить», so the builder drops its frame, heading and buttons. Each condition puts the property, the operator and the remove button on one row, and the value on its own full-width row below, so long values such as «Северная переправа» are not clipped.
