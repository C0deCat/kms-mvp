# 0044. Use the record and editor components for session plans

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

[ADR 0004](0004-notion-style-record-databases.md) gives session plans a record page and linked views. [ADR 0038](0038-recordings-are-files-linked-from-template.md) locates the recording link in the template body. Screen 8 connects those pieces to the editor and the future GM screen.

## Decision

- Build Session Plan with PropertyList, RecordPeek, and the editor's Block, InsertMenu, PagePicker, LinkedView and Backlinks. The insert menu offers a record card; the picker shows records the member can open and a card references the source record.
- A new linked view gets the current session filter while remaining a view of the source database. Player renders and their linked records use the same filtered permission projection as screen 4.
- Open the recording creation flow from the unresolved link, keeping the link text as its name. The private GM screen action is visible to the GM and its destination is deferred to screen 9.

## Consequences

Screen 8 tests preparation, insertion, and the entry to existing recording creation. The GM screen remains tracked as an open finding until screen 9 is designed.
