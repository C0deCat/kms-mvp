# PageHeader

PageHeader opens a page: breadcrumbs, the save state, the «Доступ» button, the page menu, the serif title, and one meta line. `houseRule` adds the «Домашнее правило» badge with the passage it replaces. `save` is `saved`, `saving`, or `offline`; offline says what happens to the changes. Readers get no save state, and the «Доступ» button only opens a read-only list for them. Children (or `actions`) go before the save state as the page's main actions, so they stay in reach on long pages such as a transcript.

`layout="board"` places the title and optional breadcrumbs beside the workspace navigation control. Set `navigationHref` and `navigationOpen` for the drawer and `backHref` for a session return action. `accessHref` links the access control to its open or closed artboard. Set `modeLabel` for a read-only board. In the application, `onNavigation`, `onBack` and `onAccess` handle these controls in place of following their links.
