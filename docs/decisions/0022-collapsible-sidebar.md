# 0022. Make the Sidebar Collapsible with a Fixed Header and Footer

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The sidebar of the workspace home grew with the page and could not be narrowed. Reviewing the [KMS Catalog design system](0021-kms-catalog-design-system.md), the user asked for a sidebar that collapses and fits the screen height.

## Decision

- The sidebar is always the height of the screen and stays in place while the page scrolls.
- Its header (KMS, Create, and the collapse button) and its footer (Settings and the member) are always visible. Only the navigation between them scrolls when it does not fit.
- The collapse button narrows it to a 64px rail of icons. Section labels become dividers, counts are hidden, and each label remains the accessible name and the tooltip of its item.
- Below 720px the sidebar becomes a block above the content.

## Consequences

- `Kms.Sidebar` and `Kms.SidebarFooter` implement this, and the [home on components](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home) uses them.
- The round 2 artboards keep their earlier markup sidebar until they move to the components.
