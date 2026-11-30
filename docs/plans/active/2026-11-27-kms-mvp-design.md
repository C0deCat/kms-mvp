# KMS MVP Design

## Task and Acceptance

Design the main MVP screens on the Claude Design canvas. First, choose the overall style through rounds of workspace home versions with the user. Then build the design system and the remaining screens from the [screen map](../../design/screens.md) in the chosen style. Acceptance follows the [design workflow](../../design/design-workflow.md), ending with the dialogue review once a prototype exists.

## Progress

- [x] Make the project Claude-compatible: [CLAUDE.md](../../../CLAUDE.md), skill wrappers, and the `$impeccable` junction.
- [x] Define Notion-style record databases ([ADR 0004](../../decisions/0004-notion-style-record-databases.md)).
- [x] Round 1 of the style exploration: three directions on the [canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-round-1).
- [x] Record the user's feedback on round 1 and the product decisions it raised ([ADR 0005](../../decisions/0005-core-and-modules.md) to [ADR 0009](../../decisions/0009-personal-workspace-home.md)).
- [x] Triage the architecture draft stories ([ADR 0011](../../decisions/0011-triage-architecture-draft-stories.md)).
- [x] Put the canvas source and the harness map in the repository ([ADR 0012](../../decisions/0012-canvas-source-in-repository.md), [ADR 0014](../../decisions/0014-harness-map-and-checks.md)).
- [x] Round 2 in style A with the recorded decisions, on the [round 2 page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-round-2): the home, its edit mode, and the account menu.
- [x] The user confirms style A ([ADR 0015](../../decisions/0015-confirm-style-a.md)).
- [ ] Create the design system artifact, install it on the canvas, and rebuild the home with its components.
- [ ] Build screens 2 to 13 with their states.
- [ ] Build the interactive search prototype, run the independent review, and run dialogue acceptance. Close the [open findings](../open-findings.md).

## Current State

Branch `main`. Latest verified commit `61ca4b9`. Harness checks pass. Round 2 is published on the canvas page `round-2` and recorded in the style exploration. The canvas source in `design/canvas/project/` matches the published canvas. Style A is confirmed in ADR 0015. No design system artifact exists yet. The default home and reset decisions are in ADR 0016, with edit mode updated and a reset dialog artboard added. The widget header convention is in ADR 0017. The `$impeccable` critique of round 2 scored 27 of 40 and opened findings F-10 to F-14. `PRODUCT.md` gives `$impeccable` the product context, and WCAG 2.2 AA is the accessibility standard.

## Decision Log

Decisions are recorded as ADRs in the [decision index](../../decisions/README.md). This plan relies on ADR 0002 to ADR 0019.

## Next Step

Create the design system artifact from style A as recorded in [ADR 0015](../../decisions/0015-confirm-style-a.md): tokens and the components used on the round 2 artboards. Agree with the user first which of findings F-10 to F-14 change the widget components. Then install the design system on the canvas and rebuild the home with its components.
