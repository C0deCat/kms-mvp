# EditBar

EditBar heads the home in edit mode: what is being edited, the default-home actions and “Готово”.

“Установить как главную по умолчанию” shows only for members allowed to change the workspace default (`canSetDefault`). “Вернуть главную по умолчанию” opens ConfirmDialog (`resetOpen` while it is open). The bar’s `id` labels the widget list.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"`: the bar keeps its title and «Готово», and the two default-home actions move to a `BottomSheet` behind the «Ещё» button (`moreOpen` while it is open).
