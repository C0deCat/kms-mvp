# TemplateMenu

TemplateMenu lists record templates beside a separate action for editing each template. Pass create and edit destinations and keep readOnly when editing is unavailable.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"` inside a `BottomSheet` with `flush`: «Пустая запись», the templates, and, for editors, «Изменить шаблоны» and «Новый шаблон» as a `SheetMenu`.
