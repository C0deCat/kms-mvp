# SearchFilters

SearchFilters narrows results by material type. Type filters live on the results screen only, never under the search field on the home.

Give every type its count. A type with no results stays visible but disabled, so the set of types does not jump between queries. Mark the first item `all`. When a type other than “Все” is active, a “Сбросить фильтр” text button appears. “Справочники” counts entries from every connected reference service. `tags={false}` hides the tag filter.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"`: the filters stay in one row that scrolls sideways to the screen edges, each 44 px tall. An active type filter is scrolled to the start of the row, so the user sees which filter hides the results.

Live filters can supply onSelect and onClear. Selection is still controlled by the items.
