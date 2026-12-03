# NavItem

NavItem is one sidebar entry: a page, database, board, folder, the Settings button or the account button.

Pass `current` on the open page. `indent` nests a child page one level. `count` shows a record or file count in mono. `as="button"` for actions such as Settings; `variant="account"` for the member button, with `expanded` while its menu is open. The label doubles as the tooltip when the sidebar is collapsed.

An account item takes its accessible name from the visible account name. The menu state is exposed through aria-haspopup and aria-expanded.
