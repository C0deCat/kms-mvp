# Screen 9 Full-Viewport Board and Dice

## Task and Acceptance

Revise the GM screen and group board using the local artboards. Vika can open or create the GM board and return to the plan. Vika and Boris can use the chat at the audience allowed by the board. The canvas covers the viewport, navigation and chat open over it, and board access is visible at the top right. The chat opens with dice hidden unless pinned. The menu and `/roll` reach the form, and `/roll <expression>` can post a result. Cover both filmstrip states and the release scenarios for access, keyboard focus and preference persistence. Compare with the accepted screen 9 baseline `08a2041`.

## Progress

- [x] Record the user decisions in ADR 0052.
- [x] Update KMS Catalog and rebuild screen 9.
- [x] Inspect local renders and verify the affected states and handoffs.
- [x] Complete independent review and dialogue acceptance and record the findings.
- [ ] Publish and read back the artifacts in a sync-capable runtime.

## Current State

Branch `main`. Latest verified design commit `410c9e3`. Screen 9 is Accepted locally on 37 artboards. All 298 tests passed. Sync pending since `410c9e3`. This runtime has no Claude Design artifact read and publish tool. The prior published canvas is `1796194592-53a2` with KMS Catalog `1796194575-a0ba`.

## Decision Log

- [ADR 0052](../../decisions/0052-full-viewport-boards-and-dice-on-demand.md) defines the board layout and dice interaction.
- [ADR 0048](../../decisions/0048-gm-screen-board-per-session.md) and [ADR 0049](../../decisions/0049-board-chat-and-module-extensions.md) define board and chat access.

## Next Step

Publish the Catalog and canvas and read them back using the [milestone sync workflow](../../development/design-workbench.md#syncing-with-claude-design).
