# 0043. Build the record database dialogue from Catalog components

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

[ADR 0004](0004-notion-style-record-databases.md) sets the table, side peek, and template model. Screen 4 has to combine these controls with the Catalog style and the visibility rules in [ADR 0027](0027-note-page-editor-and-restricted-blocks.md).

## Decision

- Extend DataTable for saved views, search and view actions, inline filters, typed rollup and date values, calculation footers, selection, and the Open action.
- Add FilterBuilder, PropertyMenu, RecordPeek, PropertyList, and TemplateMenu. Keep the record peek non-modal beside the table. Reuse the property list in the full record and session plan.
- Apply one permission-filtered projection to rows, columns, relation and rollup values, selection, calculations, and weighted draws.

## Consequences

Full database views opt into the new controls. Linked views and existing widgets can keep their compact table presentation. Screen 8 can reuse the record patterns.
