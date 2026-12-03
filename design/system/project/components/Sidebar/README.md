# Sidebar

Sidebar is the Oxford Navy shell: a header with the product name, Create and the collapse button, a scrolling middle with the navigation, and a footer.

It is always the height of the screen and sticks to the top while the page scrolls. The header and the footer stay visible; only the middle scrolls when the navigation does not fit. The collapse button narrows it to 64px with icons only; labels stay available to screen readers and as tooltips. Pass `collapsed` for the initial state. Children are a Home NavItem, NavGroups for the core sections only (Страницы, Базы, Доски, Файлы) and, last, a SidebarFooter with the Settings NavItem (`as="button"`, opens workspace settings) and the account NavItem (`variant="account"`, opens AccountMenu). Place it as the first child of a wrapping flex row; on a canvas give its slot `flex: none; align-self: stretch`. Focus rings on navy use `focus-inverse`. Below 720px it becomes a full-width block above the content.

The app can supply onCreate for the header control and createLabel for its accessible label.
