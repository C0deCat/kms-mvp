# Sidebar

Sidebar is the Oxford Navy shell: the product name, the create button, navigation groups and a footer.

Children are a Home NavItem and NavGroups for the core sections only: Страницы, Базы, Доски, Файлы. The footer (`footer` prop, or a SidebarFooter as the last child) holds the Settings NavItem (`as="button"`, opens workspace settings) and the account NavItem (`variant="account"`, opens AccountMenu). Give the sidebar `flex: 1 1 248px` in a wrapping row so it stacks on a phone. Focus rings on navy use `focus-inverse`.
