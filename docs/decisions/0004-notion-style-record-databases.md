# 0004. Model Record Databases on Notion with Table Views Only

- **Status:** Accepted
- **Date:** 2026-11-28

## Context

The user wants record databases to work and look like Notion databases. Notion offers many layouts and property types, which is too much for the first release. The [Notion database reference](../references/notion-databases.md) summarizes the behavior studied.

## Decision

The first release follows Notion's database behavior with these limits:

- only the table layout, with saved table views as tabs;
- records open in a side peek that expands to a full page;
- rollup and person properties are added to the basic types;
- linked views can be embedded in pages and session plans;
- record templates are created from the New menu.

KMS applies its own visual style and does not reuse Notion branding or assets. The full model is in [Record Databases](../product/overview.md#record-databases).

## Alternatives

- Board, list, gallery, calendar, and timeline layouts, plus status and formula properties. Deferred to [US-55](../product/user-stories.md#us-55).
- Center peek. Not needed because the side peek keeps the table usable.

## Consequences

- Notion import reports unsupported layouts and properties.
- The screen map and validation scenarios check views, the side peek, and linked views.
