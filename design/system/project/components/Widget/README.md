# Widget

In the desktop prototype, pass `onWidth` and `onMove` for an interactive menu with arrow-key navigation. The options entry stays unavailable until widgets have settings. Use `onRemove` and `onDropWidget` for removal and drag reordering. The grip toggles a keyboard move mode, reports it with `aria-pressed` and announces it in a live region.

Widget is one block of the personal home: a header with an optional title over the widget type and source, then its content.

Set `width` to `half` or `full`; place widgets in a wrapping flex row with a 20px gap (on a canvas, put the flex basis on the slot). `title` is the member’s own name for the widget; without it the `kind` is the heading (ADR 0017). `subtitle` names the type and source: text, or a list of parts joined with a middle dot where a part with `href` is a link, for example `["Первая запись", {text: "База «Сессии»", href: "#"}, "предстоящие, по дате"]`. `actionLabel` with `actionHref` adds a link at the right of the header (“Все изменения”). `toolsInHeader` puts a first child with class `kms-widget__tools` (filter chips, sort, New) at the right of the header, as in a database view. In edit mode pass `editing`: the content stays as it is but inert, and a toolbar adds the drag handle, the actions menu and remove; render edit-mode widgets as `li` children of an `ol`. `menuOpen` shows WidgetActionsMenu. Content is yours: CallNumberList, RecordCard, DataTable, PinnedLinks, PagePreview or EmptyState.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) widgets stack in one column, and in edit mode `layout="phone"` drops the width from the toolbar, makes its controls 44 px, and opens the actions as a `BottomSheet` instead of WidgetActionsMenu (move up, move down, parameters and remove).

Use `appearance="inline"` for a collection that belongs to the page surface. Its heading, tools, list and table share the widget column without an outer frame. Editing adds the dashed reorder boundary.
