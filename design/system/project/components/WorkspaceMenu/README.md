# WorkspaceMenu

WorkspaceMenu is the menu of the workspace switcher on the home heading (screen 1). It lists the person's workspaces with their role or state, checks the current one, and ends with «Создать пространство». Pass it as the child of `WorkspaceHeading` with `expanded`, which hangs it under the heading.

`items` are `{ name, meta, href, current }`; the current workspace is a checked `menuitemradio`. `focused` marks the item with keyboard focus (the create item is `items.length`). The menu uses core words only: «пространство», never a module word.

With onSelect and onCreate, the app handles selection and creation. The optional hrefs remain available to canvas previews.
