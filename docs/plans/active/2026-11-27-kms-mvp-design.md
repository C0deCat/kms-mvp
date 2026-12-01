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
- [x] Create the [KMS Catalog design system](https://claude.ai/artifact/9AEpfJdN1f33r4953XmyTJ), install it on the canvas, and rebuild the home with its components ([ADR 0021](../../decisions/0021-kms-catalog-design-system.md)).
- [x] Move edit mode, the account menu, the reset dialog, and the widget states to the components, on the [KMS Catalog page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-kms-catalog).
- [ ] Build screens 2 to 13 with their states.
- [ ] Build the interactive search prototype, run the independent review, and run dialogue acceptance. Close the [open findings](../open-findings.md).

## Current State

Branch `main`. Latest verified commit `11d76d7`. Harness checks pass. Round 2 is published on the canvas page `round-2` and recorded in the style exploration. The canvas source in `design/canvas/project/` matches the published canvas. Style A is confirmed in ADR 0015. The KMS Catalog design system is published, its source is in `design/system/project/`, and it is installed on the canvas in `ds/kms/`. The home and its edit mode, account menu, reset dialog, and widget states are rebuilt from its components on the canvas page `kms-catalog`, after fixes from the user's review and a collapsible sidebar ([ADR 0022](../../decisions/0022-collapsible-sidebar.md)). The default home and reset decisions are in ADR 0016, with edit mode updated and a reset dialog artboard added. The widget header convention is in ADR 0017. The `$impeccable` critique of round 2 scored 27 of 40. Its findings F-10 to F-14 are fixed on the canvas and recorded in ADR 0020. `PRODUCT.md` gives `$impeccable` the product context, and WCAG 2.2 AA is the accessibility standard.

## Decision Log

Decisions are recorded as ADRs in the [decision index](../../decisions/README.md). This plan relies on ADR 0002 to ADR 0022.

## Next Step

Wait for the user's review of the home states on components, recorded in the [design system iteration](../../design/iterations/2026-12-01-kms-catalog-design-system.md#home-states-on-components). Then build screens 2 to 13 from the KMS Catalog components, starting with the search results screen (screen 7) and its open findings F-01 to F-04.
