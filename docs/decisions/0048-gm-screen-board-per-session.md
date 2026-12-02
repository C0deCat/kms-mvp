# 0048. The GM screen is a board per session

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

The core has four kinds of content: pages, databases, boards and files ([ADR 0005](0005-core-and-modules.md)). A board is the canvas of US-17. The Sessions template body links «the GM screen board», and US-18 asks for private and group boards. Screen 8 shows «Открыть экран мастера» without a destination or a way back (F-20). The user chose one board per session.

## Decision

- The Sessions template puts a second link in the session body, «Экран мастера: [[{Название} · экран мастера]]», next to the recording link. Like the recording link ([ADR 0038](0038-recordings-are-files-linked-from-template.md)), it stays unresolved until the board exists. «Открыть экран мастера» in the session header and the link in the body both open the board, and on first use they create the empty board with that name and open it.
- A new GM screen board is private: its access lists only the member who created it, shown as «Только вы». The workspace owner can still open it ([ADR 0028](0028-workspace-owner-sees-all.md)).
- A board opened from a session keeps the session in its breadcrumbs, «Сессии › Сессия 14 › Сессия 14 · экран мастера», and shows «К плану сессии» in its header. Both return to the session record at the place it was left.
- A group board is the same kind of content, created from the page tree or the session, and shared through `AccessPanel`. Members with Can read see the board without editing controls.
- Access to a board and access to each item on it are checked separately. An item that previews a page, record or file the viewer cannot open is replaced by a neutral placeholder, «Нет доступа к материалу», with no title, type or excerpt (US-18, US-49).
- Board items in the first release: text, note, shape, arrow, image and page preview. A page preview opens its record in the side peek ([ADR 0046](0046-side-peek-half-screen-page.md)).

## Consequences

Screen 9 shows the creation, use, sharing and player views of boards. Screen 8 gets the resolved GM-screen link. F-20 closes when screen 9 is accepted.
