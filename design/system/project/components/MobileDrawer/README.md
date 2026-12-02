# MobileDrawer

MobileDrawer is the workspace sidebar on a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)). It opens from the menu button of `MobileBar` as a navy panel over the left 86 % of the screen, with a scrim over the rest. The head has the product name, «Создать» and a close button. `header` holds the workspace switcher, the children are `NavGroup` and `NavItem` as in `Sidebar`, and a `SidebarFooter` child (or the `footer` prop) holds Settings and the account `NavItem`, pinned below the scrolling list. Navigation items are at least 44 px tall.

Props: `product`, `label`, `createLabel`, `header`, `footer`, `contained` (default true: the drawer fills the nearest positioned box, as on an artboard; false fixes it to the window), and `children`.

The phone board drawer can link back to the board with closeHref and omit its create action. Use modal=false for static artboard renders.
