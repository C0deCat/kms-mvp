# 0060. Collections on the page surface

- **Status:** Accepted
- **Date:** 2026-12-03

## Context

The density pass in ADR 0059 reduced row spacing. File lists and record tables still had a separate framed surface. The user asked to align collections with the surrounding page and use horizontal separators between rows.

## Decision

Use the page surface for file lists, database tables, and linked views. Scroll inside a wide table and use the host surface for its pinned column. Collection widgets use the inline appearance. In edit mode a dashed boundary identifies the reorder target. Individual rows may use a background for selection, focus, or another visible state.

## Consequences

Apply the layout in KMS Catalog and install it in both canvases. Compare renders with the accepted density baseline and review affected artboards at their native sizes.
