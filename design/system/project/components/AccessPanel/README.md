# AccessPanel

AccessPanel sets who may open a page: named members with «Может редактировать», «Может читать», or «Нет доступа», and the level for everyone else in the workspace. `inherited` says where the settings come from. It is a non-modal panel under the «Доступ» button; changes apply at once. The add field has a visible label (`addLabel`). For a member who can only read, pass `readOnly`: the panel shows the page's levels without controls.

The optional `closeHref` connects the close control to the artboard that opened the panel.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"` inside a full `BottomSheet` titled like the panel: the sheet gives the title and the close button, so the panel drops its own. A level choice opens a second sheet with a back button.

With `layout="inline"`, embed the editor under an existing section heading. The host supplies the disclosure control.

## Interactive use

Pass `onLevelChange(index, level)` to turn each changeable level into a select. `index` is the member row, or `general` for the last row. `levels` and `generalLevels` set the options; the defaults are «Может редактировать», «Может читать» and «Нет доступа». `onAdd(name)` adds a member from the field, which offers `addOptions` as suggestions; Enter or «Добавить» submits. `onClose` handles the close button, and `headingRef` lets the application focus the title. Without these props the panel stays static, as on the artboards.
