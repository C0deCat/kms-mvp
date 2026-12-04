# TemplateMenu

TemplateMenu lists record templates beside a separate action for editing each template. Pass create and edit destinations for canvas boards. Desktop application callers can pass callbacks for a blank record, template creation, and each template's create and edit actions. Set `readOnly` when editing is unavailable.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"` inside a `BottomSheet` with `flush`: «Пустая запись», the templates, and, for editors, «Изменить шаблоны» and «Новый шаблон» as a `SheetMenu`.
