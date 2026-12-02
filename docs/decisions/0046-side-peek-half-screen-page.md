# 0046. Side peek as a half-screen editable page

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

[ADR 0004](0004-notion-style-record-databases.md) opens a record in a side peek, and [ADR 0043](0043-record-database-catalog.md) built it as a narrow read-only card beside the table inside the content column. The user's review, with a Notion reference, asked for the open record to take half the screen and work as the full page.

## Decision

- The side peek is a full-height panel on the right that takes half of the window beside the sidebar. The table stays usable on the left and scrolls sideways inside its box.
- The left edge is a resize handle. It is a separator that can be dragged and moved with the arrow keys, and it is limited to between 30% (at least 360 px) and 70% of the window. The chosen width is remembered.
- The peek is the record page. It has an editable title, the property list with editable values and «Добавить свойство», the page body with blocks and the «/» menu, and «Ссылаются на эту страницу». Its header has the save status, «Открыть как страницу» and close.
- A member who can only read sees the same layout without editing controls, and without the properties and blocks they cannot open ([ADR 0027](0027-note-page-editor-and-restricted-blocks.md)).
- There are no previous and next record arrows.

## Consequences

`RecordPeek` gets a split layout with the separator, and `PropertyList` gets an editable mode. The artboard shell places the peek beside the main column. The peek boards on screens 4 and 8 are rebuilt and accepted again.
