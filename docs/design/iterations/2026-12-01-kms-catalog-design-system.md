# KMS Catalog Design System

## Scenario and Baseline

A game master opens the workspace home before Session 14 to search, check the next session, and reach recent and pinned material. The baseline is the round 2 home in the [style exploration](2026-11-28-claude-design-style-exploration.md#round-2), with the critique fixes. The user confirmed style A ([ADR 0015](../../decisions/0015-confirm-style-a.md)) and asked to move on to the design system.

## Links and Scope

- [KMS Catalog design system](https://claude.ai/artifact/9AEpfJdN1f33r4953XmyTJ), described in the [design system guide](../../design-system/kms-catalog.md).
- [Home on components](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home) on the canvas page [KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-kms-catalog).
- Scope: the home in its normal state. Edit mode, the account menu, the reset dialog, and the widget states remain on the round 2 page as markup.

## Decisions

- The tokens copy the round 2 values exactly, in one light theme, recorded in [ADR 0021](../../decisions/0021-kms-catalog-design-system.md).
- `focus-inverse` (#FFB400) is added for focus on navy, where the source ring #0077B6 reaches only 2.87:1. It reaches 7.83:1 on navy and 5.66:1 on navy-raised.
- To be usable from canvas markup, `Sidebar` accepts a `SidebarFooter` child, `Widget` takes `actionLabel` and `actionHref`, and `RecordCard` takes property values as plain data.
- The home on components differs from the round 2 home in three places. The filter, sort, and New controls of the NPC view sit in a row under the widget header, not in it. The First record subline is plain text without a link. The NPC count reads “4 записи”, matching the view below it, a minor issue the critique noted.

## Verification

All 30 component previews were rendered against a stub React in Node to catch script errors, and the bundle passes a syntax check. The canvas copies of `tokens.json`, `tokens.css`, `bundle.css`, and `bundle.js` match the repository by SHA-256. The rendered previews and the home on components were not viewed in a browser.

## Verdict

Verification Needed. The user reviews the design system and the home on components. Dialogue acceptance starts once the prototype exists.
