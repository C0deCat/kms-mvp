# KMS Catalog Design System

## Scenario and Baseline

A game master opens the workspace home before Session 14 to search, check the next session, and reach recent and pinned material. The baseline is the round 2 home in the [style exploration](2026-11-28-claude-design-style-exploration.md#round-2), with the critique fixes. The user confirmed style A ([ADR 0015](../../decisions/0015-confirm-style-a.md)) and asked to move on to the design system.

## Links and Scope

- [KMS Catalog design system](https://claude.ai/artifact/9AEpfJdN1f33r4953XmyTJ), described in the [design system guide](../../design-system/kms-catalog.md).
- [Home on components](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home) on the canvas page [1 · Workspace Home](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-01).
- Scope: the home in its normal state. Edit mode, the account menu, the reset dialog, and the widget states remain on the round 2 page as markup.

## Decisions

- The tokens copy the round 2 values exactly, in one light theme, recorded in [ADR 0021](../../decisions/0021-kms-catalog-design-system.md).
- `focus-inverse` (#FFB400) is added for focus on navy, where the source ring #0077B6 reaches only 2.87:1. It reaches 7.83:1 on navy and 5.66:1 on navy-raised.
- To be usable from canvas markup, `Sidebar` accepts a `SidebarFooter` child, `Widget` takes `actionLabel` and `actionHref`, and `RecordCard` takes property values as plain data.
- After the fixes below, the home on components differs from the round 2 home only in two places. The NPC count reads “4 записи”, matching the view below it, a minor issue the critique noted. The sidebar collapses and keeps its header and footer in view ([ADR 0022](../../decisions/0022-collapsible-sidebar.md)).

## Verification

All 30 component previews were rendered against a stub React in Node to catch script errors, and the bundle passes a syntax check. The canvas copies of `tokens.json`, `tokens.css`, `bundle.css`, and `bundle.js` match the repository by SHA-256. The first version was not viewed in a browser.

## User Feedback and Fixes

The user found the first version rough: some buttons had lost their labels. A comparison with the [round 2 home](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round2-Home) in the built-in browser found these defects, now fixed:

- **Missing labels.** A primary button rendered as a link, such as «Открыть сессию», showed navy text on navy: the root link color outranked the button color. Base link and focus styles now have zero specificity.
- **Sidebar.** It took its width from the canvas slot and stopped short of the screen height. It now has a fixed 248px width and the full screen height.
- **Database view header.** Filter, sort, and «Новая» sat under the header. `Widget` now takes `toolsInHeader`, and the table reaches the widget edges inside a canvas slot.
- **Sublines.** The source is a link again: a subtitle can be a list of parts with links.
- **Player avatars.** They were larger than in round 2 and wrapped the fourth player. People in record properties use 20px avatars.
- **Previews.** The confirmation dialog preview showed only the scrim, and preview frames had white below their content. The dialog is centered, and previews fill their frame with the ground color.

The user also asked for a collapsible sidebar whose header and footer are always visible while the middle scrolls, recorded in [ADR 0022](../../decisions/0022-collapsible-sidebar.md).

The [home on components](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home) was checked in the built-in browser in the full-window view: labels, the full-height sidebar, collapsing and expanding, a 560px tall window with a scrolling sidebar middle, the database view header, and the table width. The design system's component previews were checked once before the fixes.

## Home States on Components

The user asked to move the remaining round 2 screens to the components. They are on the same canvas page, generated from the home artboard so the sidebar, header, and data stay identical:

| Artboard | What it shows |
| --- | --- |
| [Главная · настройка · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Edit) | Edit mode with `EditBar`, `StatusLine` with undo, `Widget editing` for each widget with the NPC actions menu open, and `AddWidgetPanel`. |
| [Главная · меню аккаунта · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Menu) | The home with `AccountMenu` docked above the sidebar footer and the account button pressed. |
| [Главная · подтверждение сброса · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Reset) | Edit mode with `ConfirmDialog` open near the top over the scrim. |
| [Главная · состояния виджетов · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-States) | Every widget state with `EmptyState`, `PinnedLinks` with a hidden link, `Skeleton`, an error, and the empty home. |

Three component changes came with them. `AccountMenu` takes `docked`, so it sits above the sidebar footer outside the scrolling middle, which would clip it. `ConfirmDialog` takes `placement="top"`. A half-width widget no longer grows to fill a row when it is alone, which edit mode shows after a widget is removed; below 1100px it still takes the whole row. The empty home tile stays markup built from tokens and buttons.

All four artboards were checked in the built-in browser at 1440 by 900.

The user later found that the reset dialog showed only the scrim on the canvas. The canvas leaves modal dialogs (`[role="dialog"][aria-modal="true"]`) out of its renders. `ConfirmDialog` now takes `modal={false}`, which the [reset artboard](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Reset) uses. In the product the dialog stays modal. The dialog was checked on the published canvas. An open canvas may keep the previous stylesheet until the page is reloaded.

## Shared Control Borders and Sidebar

[ADR 0041](../../decisions/0041-screens-04-08-12-milestone.md) fixes F-17 and F-19 before screen 12. The baseline is `2140905`.

- F-17: `--line-control` is #96856D and measures 3.52:1 against `--surface` (#FFFDF8). It defines the boundary of text, number, and select fields, pairing codes, and editable access selectors. The `Select` display badge keeps its state fills and label.
- F-19: the database group in the shared sidebar fixture lists НПС, Локации, Фракции, Сессии, and Случайные встречи in the campaign workspace. Current hand-authored boards use the same group and retain role-specific counts and current destinations. The empty import workspace still has no databases. Style archives keep their historical navigation.
- Verification: Chromium rendered screens 1, 2, 3, 5, 6, 7, 10, and 11 and the Field, CodeField, and AccessPanel previews. The screenshots were checked for control boundaries, sidebar consistency, and clipping around changed content. All 142 render tests passed.

## Names in Tables

[ADR 0051](../../decisions/0051-table-column-wrapping.md) closes F-18 in the [screens 9 and 1 milestone](../../plans/completed/2026-12-02-screens-09-01.md). The baseline is `6bfdcfe`.

- `RelationChip` stays on one line. A name wider than 15 em ends in an ellipsis, and the full name stays in the `title` tooltip and the link text.
- `DataTable` cells in a full-page database don't wrap. The selection and title columns stay fixed on the left while the table scrolls sideways, with a thin line at the fixed edge, an opaque background, and the hover, selected and open tints.
- The name label in `FileTable` keeps at least 216 px (158 px when compact). Table cells ignore `min-width`, so the label carries it. Cell padding drops from 22 to 14 px, keeping the first cell's 22 px. «Сессия 14 · аудиозапись» and «Карта побережья.png» stay on one line, and only longer names such as «Бестиарий побережья, скан.pdf» may wrap. The library and the compact table beside the side panel fit without scrolling sideways.
- Verification: Chromium rendered screens 1, 4, 5, 8 and 10. The screenshots were checked for wrapped names, clipped columns and the fixed column. `design:check` reported 150 artboards with zero errors and warnings, and all 239 render tests passed. Behaviour is unchanged, so acceptance stands.

## Verdict

Verification Needed. The user reviews the design system and the home with its states on components. Dialogue acceptance runs on the artboards, as decided in [ADR 0025](../../decisions/0025-acceptance-on-artboards.md).
