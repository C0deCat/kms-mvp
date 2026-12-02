# AccessPanel

AccessPanel sets who may open a page: named members with «Может редактировать», «Может читать», or «Нет доступа», and the level for everyone else in the workspace. `inherited` says where the settings come from. It is a non-modal panel under the «Доступ» button; changes apply at once. The add field has a visible label (`addLabel`). For a member who can only read, pass `readOnly`: the panel shows the page's levels without controls.

The optional `closeHref` connects the close control to the artboard that opened the panel.
