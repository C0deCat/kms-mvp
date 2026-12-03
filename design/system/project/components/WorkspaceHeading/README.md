# WorkspaceHeading

WorkspaceHeading is the page heading of the workspace home: the search heading with the workspace switcher.

One per page, directly above SearchField. The switcher is the workspace name in quotes with the Crimson Carrot underline; it opens the workspace menu. Use core words only: “пространство”, never a module word such as “кампания”.

Pass `expanded` with a `WorkspaceMenu` child to show the open switcher: the chevron turns up and the menu hangs under the heading.

The app passes onToggle, buttonRef, and headingRef to open the menu, return focus to its trigger, and focus the heading after workspace creation. Use `prefix`, `displayName`, and `changeLabel` to localize the search heading and switcher. The default labels are Russian.
