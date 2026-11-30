# Widget

Widget is one block of the personal home: a header with an optional title over the widget type and source, then its content.

Set `width` to `half` or `full`; place widgets in a wrapping flex row with a 20px gap. `title` is the member’s own name for the widget; without it the `kind` is the heading (ADR 0017). `actionLabel` with `actionHref` adds a link at the right of the header (“Все изменения”). `subtitle` names the type and source, for example “Первая запись · База «Сессии» · предстоящие, по дате”. In edit mode pass `editing`: the content stays as it is but inert, and a toolbar adds the drag handle, the actions menu and remove; render edit-mode widgets as `li` children of an `ol`. `menuOpen` shows WidgetActionsMenu. Content is yours: CallNumberList, RecordCard, DataTable, PinnedLinks, PagePreview or EmptyState.
