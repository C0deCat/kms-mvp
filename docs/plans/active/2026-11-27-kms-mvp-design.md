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
- [x] Move edit mode, the account menu, the reset dialog, and the widget states to the components, on the [KMS Catalog page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-01), now the page of screen 1.
- [x] Screen 7, Workspace Search, with its states, now on [its page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-07), and reference services as a core entity ([ADR 0023](../../decisions/0023-reference-services.md), [ADR 0024](../../decisions/0024-search-results.md)).
- [x] Screen 3, Note Page and Editor, with its views and states, now on [its page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-03): editing in place, restricted blocks, and the Replaces role on a quote ([ADR 0027](../../decisions/0027-note-page-editor-and-restricted-blocks.md)). Accepted on its artboards ([note page acceptance](../../design/iterations/2026-12-01-note-page.md#dialogue-acceptance)).
- [x] Move each designed screen to its own canvas page, `screen-01`, `screen-03`, and `screen-07` ([ADR 0029](../../decisions/0029-canvas-page-per-screen.md)).
- [x] Screens 13, 5, and 10 with their states on `screen-13`, `screen-05`, and `screen-10`, with 18 new components. Independent review and acceptance passed ([sign-in](../../design/iterations/2026-12-01-sign-in.md), [file library](../../design/iterations/2026-12-01-file-library.md), [audio processing](../../design/iterations/2026-12-01-audio-processing.md); ADR 0030 to 0033).
- [x] Add the local [design workbench](../../development/design-workbench.md): our own canvas runtime, a viewer with live reload, static checks, render tests, and import and export with Claude Design ([ADR 0034](../../decisions/0034-local-design-workbench.md)). Its first run fixed an undefined `{{yes}}` on the four screen 7 artboards.
- [x] Design and accept screens 2, 6 and 11 locally (19 artboards). Publication follows the local commit.
- [x] Rebuild screens 2, 6 and 11 from KMS Catalog components, adding eleven new components, and repeat review and acceptance ([ADR 0036](../../decisions/0036-components-for-import-pdf-transcript.md)).
- [x] Move design work to local renders with a sync at milestone end (ADR 0037). Make recordings ordinary files linked from the session template (ADR 0038). Put «Краткое содержание» in the recording header, and give the PDF viewer a toolbar, a contents panel, and long A4 boards (ADR 0039). Screens 6, 10 and 11 are accepted again.
- [x] Build and accept screens 12, 4 and 8 on their own pages in the [completed screens 12, 4 and 8 plan](../completed/2026-12-01-screens-04-08-12.md) ([ADR 0041](../../decisions/0041-screens-04-08-12-milestone.md)).
- [x] Re-check screens 12, 4 and 8 locally, fix what the check finds, and sync the canvas and KMS Catalog to Claude Design with `$claude-design-sync`.
- [x] Rework the AI connection on screen 12 and the side peek on screens 4 and 8 in the [AI connection and side peek plan](../completed/2026-12-02-ai-connection-and-peek.md) (ADR 0045, ADR 0046).
- [x] Build screen 9 with its states on its own page, finish screen 1, and close F-18, F-20 and F-21 in the [screens 9 and 1 plan](../completed/2026-12-02-screens-09-01.md) (ADR 0047 to ADR 0051).
- [x] Design the phone layout in the [phone layout plan](../completed/2026-12-02-phone-layout.md) ([ADR 0053](../../decisions/0053-phone-layout-scope.md)).
- [x] Decide to accept dialogue on artboards and specify the behavior they cannot show, without prototypes ([ADR 0025](../../decisions/0025-acceptance-on-artboards.md)).
- [x] Run the independent review and dialogue acceptance of screen 7 on its artboards, specifying the behavior for F-01 to F-04 ([search acceptance](../../design/iterations/2026-12-01-workspace-search.md#dialogue-acceptance)). Screen 7 is Accepted, and the Replaces linking step moves to screens 3 and 6 ([ADR 0026](../../decisions/0026-replaces-link-in-editor.md)).

- [x] Accept the [shared catalog density pass](../../design/iterations/2026-12-01-kms-catalog-design-system.md#shared-layout-density) on both local canvases ([ADR 0059](../../decisions/0059-shared-catalog-density.md)).

- [x] Accept [collections on the page surface](../../design/iterations/2026-12-01-kms-catalog-design-system.md#collections-on-the-page-surface) on both local canvases ([ADR 0060](../../decisions/0060-collections-on-page-surface.md)).

## Current State

Branch `main`. Latest verified design commit `b08cf8e`. The desktop and phone database selection bars are accepted and synced. Every MVP screen is Accepted. The [phone layout milestone](../completed/2026-12-02-phone-layout.md) gave every screen except the Notion import a phone layout (ADR 0053), on its own canvas (ADR 0055). The [screen 9 revision](../completed/2026-12-02-screen-09-full-viewport.md) is Accepted and synced. It brings the canvas to the full viewport and adds on-demand, pinnable dice to chat (ADR 0052). Screen 1 adds switching and creating workspaces and the empty homes. F-18, F-20 and F-21 are closed. Harness checks pass. Style A is confirmed in ADR 0015. The KMS Catalog TypeScript source is in `packages/ui/`. The artifact is built into `design/system/project/` and installed locally in `ds/kms/` (ADR 0058). Screens 2, 6 and 11 are rebuilt from components and Accepted on `screen-02`, `screen-06` and `screen-11` (ADR 0036). Their third iteration (ADR 0038, 0039) is Accepted on local renders, with screen 10. F-16, F-17 and F-19 are closed. Design work is local, and Claude Design is synced at milestone end (ADR 0037). The last sync, on 2026-12-08, is canvas `1796727227-e661`, phone canvas `1796727245-57ea` and KMS Catalog `1796726768-a258`. On the canvas page `screen-01`, the home and its edit mode, account menu, reset dialog, and widget states are built from the components, with a collapsible sidebar (ADR 0022). On `screen-07`, screen 7 has four static artboards: results, search by meaning, search without AI access, and its states, recorded in the [workspace search iteration](../../design/iterations/2026-12-01-workspace-search.md). Reference services are a core entity with module-defined instances (ADR 0023), and search shows one ranked list with source badges (ADR 0024). Dialogue acceptance runs on artboards and specifies the behavior they cannot show, without prototypes (ADR 0025). Screen 7 is Accepted on that basis. The design system gained five search components for it. On `screen-03`, screen 3 has eight artboards for the note page: GM, editor, reader, access, Replaces, personal note, phone, and states (ADR 0027). It is Accepted. The workspace owner can view all content (ADR 0028), and the design system gained 14 page components and restricted-block tokens for it. Screens 13, 5, and 10 are Accepted on `screen-13`, `screen-05`, and `screen-10`: sign-in and invitations, the file library with its own access model (ADR 0031), and audio recognition with a helper paired once and used on this computer (ADR 0030, 0032). A revoked member's personal notes stay in the workspace (ADR 0033). KMS Catalog has 103 components. Screens 12, 4 and 8 are Accepted with all planned states, the AI connection (ADR 0045) and the half-screen side peek (ADR 0046), and are synced to Claude Design. `PRODUCT.md` gives `$impeccable` the product context, and WCAG 2.2 AA is the accessibility standard. The design workbench renders, checks, and tests the canvas and the design system locally (ADR 0034).

The shared density update, the collections surface and the prototype review follow-up are synced to Claude Design. The Figma mirror (ADR 0072) is prepared: page structure and `design:figma` export are done, and the html.to.design import is pending with the user. The published versions above are the comparison point for the next sync.

## Decision Log

Decisions are recorded as ADRs in the [decision index](../../decisions/README.md). This plan relies on ADR 0002 to ADR 0053, ADR 0059, and ADR 0060.

## Next Step

The phone layout milestone is complete. The next stage is the [desktop prototype](../completed/2026-12-02-prototype.md), now complete. F-24 closed with the [selection bar acceptance](../../design/iterations/2026-12-01-record-database.md#second-iteration--selection-bar). F-06 still tracks the product design source summary.
