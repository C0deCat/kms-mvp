# 0015. Confirm Style A as the KMS Interface Style

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

[ADR 0013](0013-style-direction-a.md) built round 2 on direction A and made the style final only after the user confirmed it. Round 2 applied the core and module model, the settings entry points, and the personal home to the workspace home in three artboards, recorded in the [style exploration](../design/iterations/2026-11-28-claude-design-style-exploration.md#round-2). The user confirmed style A after reviewing round 2.

## Decision

Style A is the KMS interface style. It is the basis for the design system artifact and for every remaining screen.

- **Ground and surfaces.** Warm card stock #F6F2EA, with #FFFDF8 for widgets, tables, and menus.
- **Shell.** Oxford Navy #0D2C54 for the sidebar, primary buttons, and links, with #1B4275 for the current item.
- **Type.** Source Serif 4 for headings and widget titles, IBM Plex Sans for the interface, and IBM Plex Mono for call numbers and counts.
- **Signature.** Each material carries a call number separated by a Crimson Carrot #F6511D rule. The same color underlines the workspace switcher and is used only for these marks.
- **Text colors.** #1E2430 for body text and #5A5F6B for secondary text. Every text pair meets at least 4.5:1, as recorded in the round 2 contrast evidence.

## Alternatives

- Direction B, Reference, and direction C, Run-through. They stay on the `round-1` page for comparison.

## Consequences

- The next step is the design system artifact with these tokens and the components used on the round 2 artboards. It is installed on the canvas, and the home is rebuilt with its components.
- Screen 1's style in the [screen map](../design/screens.md#design-status) is Confirmed. Other screens start in this style.
- Open design questions from round 2 are tracked in the [open findings](../plans/open-findings.md). Confirming the style does not settle them.
