# SearchSummary

SearchSummary heads the results: how many results the query found and the sort order.

Repeat the query exactly as submitted, in «guillemets». Pass `shown` when a type filter narrows the list, so the heading reads “Показано 3 из 8”. Only the count is a status region, so a new count is announced without the sort control. The sort control is hidden when nothing is shown.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"`: a smaller heading, and the sort control is 44 px tall. Sorting opens a `BottomSheet` with a `SheetMenu`.
