# SearchField

SearchField is the workspace search: a labeled field, the Ctrl K hint and the “Найти” button.

Place it right under WorkspaceHeading. Give `label` the full scope, for example “Поиск в пространстве «Пепел Вейрмута»”. No scope chips under it: type filters belong on the results screen.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"`: the field is 48 px tall with a shorter placeholder, the Ctrl K hint is dropped, and «Найти» stays beside the field.
