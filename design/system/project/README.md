KMS Catalog is the interface of KMS, a knowledge system whose first module serves game masters of long tabletop campaigns. It reads like a library card catalog: warm card stock, an Oxford Navy shell, serif headings, and call numbers ruled off in Crimson Carrot. Use it so that the game master finds a verified source in seconds during play.

## Content fundamentals

- Write interface copy in Russian, in sentence case, addressing the member as «вы». English copy follows the same rules.
- Use core words in the shell: «пространство», «страница», «база», «доска», «файлы», «главная по умолчанию». Module words such as «кампания» or «сессия» appear only in content: page titles, records, database names.
- Buttons are verbs that say what happens: «Найти», «Открыть сессию», «Вернуть главную по умолчанию», «Готово». Never «ОК» or «Да».
- A widget title is the member's own name for it («Под рукой»); the line under it names the widget type and source («Первая запись · База «Сессии» · предстоящие, по дате»). Without a title, the type is the heading.
- Empty and error states say what is missing, why, and what to do: «Нет предстоящих сессий. Здесь появится первая сессия с датой позже сегодняшней.» Errors name the cause and the recovery: «Нет связи с сервером KMS. Проверьте подключение и повторите.»
- Never name a source the member cannot access. Say «Нет доступа к источнику» and offer another source.
- Use Russian quotation marks «» and the middle dot « · » between parts of a subline. No emoji anywhere.

## Visual foundations

**Color.** Set the page on `ground` and widgets, tables, menus and dialogs on `surface`. Text is `ink`, secondary text `ink-muted`. The shell, primary buttons, links and call numbers are `navy`; the current sidebar item is `navy-raised`. `carrot` is reserved for two marks: the rule beside a call number and the underline of the workspace switcher. Use `amber` only for the signed-in member's avatar. Tints (`tint-navy`, `tint-navy-strong`) mark relation chips, applied filters, the edit mode bar and widget toolbars. Select values use the `select-*` pairs and always carry a word, so meaning never rests on hue. The warm `tint-restricted` with its full `restricted-line` outline and `restricted-ink` label marks a block that only some members see, and nothing else.

**Type.** Headings are Source Serif 4 (`heading-page` for the search heading, `heading-record`, `heading-widget`, `heading-section`). Everything you operate is IBM Plex Sans (`body`, `ui`, `ui-small`, `caption`, `label`). IBM Plex Mono is for call numbers and counts only (`call-number`, `count`), never for decoration.

**Call numbers.** Every material in a list carries a call number naming its source and place: «PHB 2024 с. 361», «NPC 017», «ЛОК 004», «АУД 013». Set it in `call-number`, `navy`, beside a 1.5px `carrot` rule. This is the system's signature; do not use the rule for anything else.

**Space and shape.** Widgets sit in a wrapping row with a `space-20` gap at half or full width, padded `space-20` by `space-22`. Borders, not shadows, separate things on the page: `line` around widgets, `line-soft` between rows. Shadows are only for things that float: `shadow-menu`, `shadow-popover`, `shadow-dialog`. Radii: `radius-card` for widgets and dialogs, `radius-lg` for the search field and menus, `radius-md` for buttons and chips, `radius-chip` for relation and select values.

**States.** Hover darkens a surface one step (`surface-hover`, `surface-pressed`, `chip-hover`, `navy-hover`). Focus is a solid 2px ring: `focus` on light surfaces, `focus-inverse` on navy. Edit mode draws widgets with a 1.5px dashed `navy` border and keeps their content as it is. Loading uses `Skeleton`; empty and error use `EmptyState`.

**Accessibility.** Every screen meets WCAG 2.2 AA. Text pairs are listed in each color's usage note and all reach 4.5:1. Icon-only buttons carry an `ariaLabel`. Dragging always has a keyboard alternative (the widget actions menu and the drag handle with Space and arrows).

## Iconography

Use `Kms.Icon` for every icon: one stroke set on a 24px grid, 1.5–1.7px strokes with round caps, no fills. The names are in `Kms.iconNames`. Icons are decorative next to a label; give an icon-only control its own label. Never use emoji or Unicode symbols as icons.

## Components

Wrap everything in `Kms.Root`. Screens and layout stay your own markup; use the components for every control and data block they cover.

- Search: `WorkspaceHeading` with the switcher, then `SearchField` right below it. No scope chips.
- Search results: `SearchSummary` (count, query, sort), `SearchFilters` (type filters with counts), `Notice` for a missing capability or an unavailable reference service, then one ranked `SearchResults` list of `SearchResult` rows. House rules come first. Each row shows a source badge, its call number, the matching fragment marked with `kms-mark`, and a labeled action to open it. Entries from a reference service sit in the same list, with an outlined `Справочник <name>` badge and a dashed call number rule, so they never read as workspace material. Use `Skeleton` while loading and `EmptyState` when nothing is found.
- Navigation: `Sidebar` with `NavItem` and `NavGroup` for the core sections only (Страницы, Базы, Доски, Файлы), and a `SidebarFooter` last; Settings in the footer opens workspace settings, the account button opens `AccountMenu` (Аккаунт, Настройки KMS). The sidebar is always the height of the screen: its header (KMS, Create, collapse) and footer stay visible, and only the navigation between them scrolls. It collapses to a 64px icon rail.
- Home: `HomeIntro`, then `Widget`s holding `RecordCard`, `CallNumberList`, `DataTable`, `PagePreview` or `PinnedLinks`. Edit mode: `EditBar`, `StatusLine`, `Widget editing`, `AddWidgetPanel`, `ConfirmDialog`.
- Pages: `PageHeader` (with `Breadcrumbs`, the save state and «Доступ»), then one reading column of about 720px holding `Block`s, `QuoteBlock`, `Attachment`, `ChildPages` and `LinkedView`, closed by `Backlinks`. Pages are edited in place: `Block editable` shows the add button and handle in the gutter, `BlockMenu` opens from the handle, `InsertMenu` from «/», and `RoleMenu` from a quote's role control. Access: `AccessPanel` for a page, `BlockAccessPopover` for one block. A restricted block's label names its audience, «Только Вы, Аня»; members outside it get no trace of the block. On a phone, `MobileBar` replaces the sidebar and `LinkedView layout="cards"` stacks records.
- Data: `RelationChip`, `Select`, `ChoicePicker`, `Person`, `Avatar`, `Chip`, `SplitButton`.

## On a Design canvas

Load, in this order: `tokens.css`, `components/bundle.css` (it also loads the three Google font families), then `components/bundle.js`, which defines `window.Kms`. The canvas host supplies React. The local workbench uses React 19. Mount components with `x-import component-from-global-scope="Kms.<Name>"` inside a `Kms.Root`.
