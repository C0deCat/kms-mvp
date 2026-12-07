# FilePeek

FilePeek is the side panel of one file. It opens from a row and keeps the list visible. Sections in fixed order: text for search (state, cause of an error, and the applicable recovery action), linked pages with «Привязать к странице», and access with «Изменить доступ». File access comes from the workspace, folder, or file override under ADR 0031. A linked page shows the reference to members who can open both entities. `canEdit={false}` removes every editing control for a reader.

On desktop, pass `accessEditor` with AccessPanel props to offer an inline disclosure in the access section. `accessOpen` sets the initial state. Keyboard focus stays on the disclosure when it opens or closes.

With layout="phone", this is a full-width file page with an H1. The phone bar handles back navigation. menuHref, accessHref, and linkHref can link to the corresponding sheets. A read-only phone page offers Open and Download.

The live file panel can receive headingRef, onClose, onDownload, onLink and onAccess. Use linkContent and accessContent to place live editors inside their corresponding sections. Static artboards can keep using links and preview props.

## Application props

`onMenu`, `menuOpen` and `menuContent` open the file menu from «…» in place of `menuHref`. `canChangeAccess={false}` hides «Изменить доступ» for a member who may link the file but not change its access. With `onAccess`, the disclosure reads «Свернуть настройки доступа» while `accessOpen` is true, and `accessContent` replaces the access label and its source.
