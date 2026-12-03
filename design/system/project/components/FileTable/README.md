# FileTable

FileTable is the file library list (screen 5): name with type, text state, access, linked pages, size, and date. Numbers are right-aligned in tabular figures. A selected row (its side panel is open) gets the navy tint and `aria-current` on its name. Show only files the viewer can open; a hidden file leaves no row, no count, and no total (US-49). Linked pages show at most two chips and «и ещё N». `compact` drops size and date while the side panel is open, so the table fits beside it without scrolling sideways.

The name column has a minimum width of 248 px (184 px when `compact`), which keeps a typical two-word name such as «Сессия 14 · аудиозапись» on one line (ADR 0051). Only a longer name wraps, so the full table still fits the library.

With layout="phone", files are a vertical list. The name opens the file details and the row shows text and access states. Size, date, and linked pages are available on the file page.

Desktop rows show the first linked page and a count of any others. FilePeek shows the full list. The phone file row is one link containing the title, format, text state, and access.

Tables and phone lists use the page surface. Horizontal separators distinguish rows, and the phone list's file icons and total align with the page gutter.
