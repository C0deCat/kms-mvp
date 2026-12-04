# 0063. Keep an editable continuation at the end of a note

- **Status:** Accepted
- **Date:** 2026-12-04

## Context

A quote, attachment, card or linked view can end a page. These blocks do not all offer the Enter action that splits a text block. The user asked for a blank place to continue editing after the final block. [ADR 0027](0027-note-page-editor-and-restricted-blocks.md) defines in-place editing.

## Decision

- Editable notes end with a text line that accepts typing and «/». Reuse an unrestricted editable empty text block that already ends the body. When inserting content there, keep that empty block after the inserted content.
- Otherwise show an editor-only continuation and add it to the document when the editor enters text or explicitly inserts content. Opening or focusing the line does not save a block. Readers see the published body without the continuation field.

## Consequences

S03-S12 covers entry after attachments, quotes, cards and linked views, reload, and the reader state. The KMS Catalog placeholder is shown in both the [editor artboard](../../design/canvas/project/DS-Page-Editor.dc.html) and the [page states artboard](../../design/canvas/project/DS-Page-States.dc.html).
