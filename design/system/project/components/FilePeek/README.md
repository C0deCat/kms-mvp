# FilePeek

FilePeek is the side panel of one file. It opens from a row and keeps the list visible. Sections in fixed order: text for search (state, cause of an error, and «Повторить»), linked pages with «Привязать к странице», and access with «Изменить доступ». A file's access can only narrow the access of the pages it is attached to (S-11 of screen 3); say so in `access.description`. `canEdit={false}` removes every editing control for a reader.
