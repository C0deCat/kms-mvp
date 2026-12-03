# FilePeek

FilePeek is the side panel of one file. It opens from a row and keeps the list visible. Sections in fixed order: text for search (state, cause of an error, and «Повторить»), linked pages with «Привязать к странице», and access with «Изменить доступ». A file's access can only narrow the access of the pages it is attached to (S-11 of screen 3); say so in `access.description`. `canEdit={false}` removes every editing control for a reader.

On desktop, pass `accessEditor` with AccessPanel props to offer an inline disclosure in the access section. `accessOpen` sets the initial state. Keyboard focus stays on the disclosure when it opens or closes.

With layout="phone", this is a full-width file page with an H1. The phone bar handles back navigation. menuHref, accessHref, and linkHref can link to the corresponding sheets. A read-only phone page offers Open and Download.
