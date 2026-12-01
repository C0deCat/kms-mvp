# KMS MVP Design

## Task and Acceptance

Design the main MVP screens on the Claude Design canvas. First, choose the overall style through rounds of workspace home versions with the user. Then build the design system and the remaining screens from the [screen map](../../design/screens.md) in the chosen style. Acceptance follows the [design workflow](../../design/design-workflow.md), ending with the dialogue review on the artboards ([ADR 0025](../../decisions/0025-acceptance-on-artboards.md)).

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
- [x] Screen 7, Workspace Search, with its states on the [KMS Catalog page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-kms-catalog), and reference services as a core entity ([ADR 0023](../../decisions/0023-reference-services.md), [ADR 0024](../../decisions/0024-search-results.md)).
- [x] Screen 3, Note Page and Editor, with its views and states on the [KMS Catalog page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-kms-catalog): editing in place, restricted blocks, and the Replaces role on a quote ([ADR 0027](../../decisions/0027-note-page-editor-and-restricted-blocks.md)). Accepted on its artboards ([note page acceptance](../../design/iterations/2026-12-01-note-page.md#dialogue-acceptance)).
- [ ] Build screens 2, 4 to 6, and 8 to 13 with their states.
- [x] Decide to accept dialogue on artboards and specify the behavior they cannot show, without prototypes ([ADR 0025](../../decisions/0025-acceptance-on-artboards.md)).
- [x] Run the independent review and dialogue acceptance of screen 7 on its artboards, specifying the behavior for F-01 to F-04 ([search acceptance](../../design/iterations/2026-12-01-workspace-search.md#dialogue-acceptance)). Screen 7 is Accepted, and the Replaces linking step moves to screens 3 and 6 ([ADR 0026](../../decisions/0026-replaces-link-in-editor.md)).

## Current State

Branch `main`. Latest verified commit `1cba43d`. Harness checks pass. Style A is confirmed in ADR 0015. The KMS Catalog design system is published, its source is in `design/system/project/`, and it is installed on the canvas in `ds/kms/`. The canvas source in `design/canvas/project/` matches the published canvas. On the canvas page `kms-catalog`, the home and its edit mode, account menu, reset dialog, and widget states are built from the components, with a collapsible sidebar (ADR 0022). Below them, screen 7 has four static artboards: results, search by meaning, search without AI access, and its states, recorded in the [workspace search iteration](../../design/iterations/2026-12-01-workspace-search.md). Reference services are a core entity with module-defined instances (ADR 0023), and search shows one ranked list with source badges (ADR 0024). Dialogue acceptance runs on artboards and specifies the behavior they cannot show, without prototypes (ADR 0025). Screen 7 is Accepted on that basis. The design system gained five search components for it. Below the search rows, screen 3 has eight artboards for the note page: GM, editor, reader, access, Replaces, personal note, phone, and states (ADR 0027). It is Accepted, with F-15 (who can open a personal note) open, and the design system gained 14 page components and restricted-block tokens for it. `PRODUCT.md` gives `$impeccable` the product context, and WCAG 2.2 AA is the accessibility standard.

## Decision Log

Decisions are recorded as ADRs in the [decision index](../../decisions/README.md). This plan relies on ADR 0002 to ADR 0027.

## Next Step

Ask the user to decide F-15, whether the GM can open a member's personal note, and record it as an ADR. Wait for the user's review of the [home states on components](../../design/iterations/2026-12-01-kms-catalog-design-system.md#home-states-on-components), then run dialogue acceptance on screen 1. Continue with the remaining screens. Screen 6 must copy a fragment reference that takes the Replaces role on a page (ADR 0026).
