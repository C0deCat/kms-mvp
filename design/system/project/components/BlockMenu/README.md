# BlockMenu

BlockMenu opens from the block handle: turn into another type, «Кто видит блок…», duplicate, copy a link, move, and delete. Drag the handle to move with the pointer; the menu offers the same moves for the keyboard.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"` inside a `BottomSheet` with `flush`: the same actions become a `SheetMenu`, and «Превратить в…» and «Кто видит блок…» open a second sheet. It opens from «Действия с блоком» on `KeyboardBar` or by a long press on the block.

For the interactive desktop menu, handle `onAction` in the editor. Use `first` and `last` for move availability, `canConvert` and `canChangeAudience` to omit unavailable actions, and `copyBlock` to include copying a block with its audience. The editor anchors the menu and owns dismissal, submenu navigation, and focus restoration.
