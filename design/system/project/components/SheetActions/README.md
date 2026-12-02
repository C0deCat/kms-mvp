# SheetActions

SheetActions is the action row of a `BottomSheet` ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)). Pass it as the sheet's last child: the sheet lifts it out of the scrolling body and pins it to the bottom edge, so the actions stay in thumb reach while the content scrolls. Buttons share the row equally and are at least 48 px tall. With `stack` they form one column with the first button at the bottom, which suits a confirmation: «Отмена» lowest, the consequential action above it.

Props: `stack` and `children` (the buttons).
