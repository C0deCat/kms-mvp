# MobileBar

MobileBar is the top bar on a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)). Without `title` it is the root bar of a workspace screen: a button that opens the `MobileDrawer`, the workspace name, and search. With `title` it is the bar of a nested screen: a back button, the title with an optional `subtitle`, up to two `actions`, and «Ещё». Every button is 44 by 44 px.

Props: `workspace`, `switcher` (the workspace name becomes a button that opens the workspace sheet), `switcherOpen`, `search` (false hides search), `drawerOpen`, `title`, `subtitle`, `back` (false hides back), `backLabel`, `backHref`, `backIcon` (`close` for a full-screen editor), `actions` (`{ icon, label, text, pressed, popup }`; `text` shows the label as a text button, such as «Готово»), `more`, `moreLabel`, `moreOpen`, and `light` for a white bar over content such as a record page or the PDF viewer.

Nested actions can provide links and expanded state. Use titleHeading when the mobile bar carries the page heading. A root bar can also link to its drawer.
