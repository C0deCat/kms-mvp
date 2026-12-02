# 0051. Names in tables stay on one line

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

F-18: `FileTable` wraps two-word file names such as «Сессия 14 · аудиозапись» while other columns have spare width, and `DataTable` wraps relation chips such as «Северная переправа». Keeping chips on one line pushes «Заметки мастера» past the edge of the full-width НПС table.

## Decision

- Record titles and chips in database cells do not wrap.
- The title column of `DataTable` and the name column of `FileTable` get a minimum width that fits a typical two-word name. In `FileTable`, only a file name longer than that wraps, so the library still fits its page without scrolling sideways.
- A relation chip stays on one line. A name longer than the column is cut with an ellipsis, and the full name appears as a tooltip on hover and keyboard focus and stays in the accessible name.
- A table wider than its container scrolls horizontally inside its box, with the title column fixed on the left and a shadow on the scrolled edge.

## Alternatives

- Wrapping chips onto two lines. Rejected because it makes row heights uneven and breaks scanning.
- Narrower columns everywhere. Rejected because long text columns would become unreadable.

## Consequences

`FileTable` and `DataTable` change. Screens 1, 4, 5, 8 and 10 are reshot. F-18 closes.
