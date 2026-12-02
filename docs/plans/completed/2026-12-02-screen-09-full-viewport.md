# Screen 9 Full-Viewport Board and Dice

## Task and Acceptance

Revise the GM screen and group board using the local artboards. Vika can open or create the GM board and return to the plan. Vika and Boris can use the chat at the audience allowed by the board. The canvas covers the viewport, navigation and chat open over it, and board access is visible at the top right. The chat opens with dice hidden unless pinned. The menu and `/roll` reach the form, and `/roll <expression>` can post a result. Cover both filmstrip states and the release scenarios for access, keyboard focus and preference persistence. Compare with the accepted screen 9 baseline `08a2041`.

## Progress

- [x] Record the user decisions in ADR 0052.
- [x] Update KMS Catalog and rebuild screen 9.
- [x] Inspect local renders and verify the affected states and handoffs.
- [x] Complete independent review and dialogue acceptance and record the findings.
- [x] Publish and read back the artifacts in a sync-capable runtime.

## Current State

Branch `main`. Latest verified design commit `2237444`. Screen 9 is Accepted on 37 artboards. `design:check` reports 194 artboards with zero errors and warnings, and all 298 tests pass. The revision is synced as canvas `1796210481-8c5c` and KMS Catalog `1796210415-4e87`. Neither artifact had edits made on claude.ai since the last sync, and every published file reads back with the same sha256 as the repository. The canvas type is still release `1796193933-22a0`, and its reference files are unchanged.

## Decision Log

- [ADR 0052](../../decisions/0052-full-viewport-boards-and-dice-on-demand.md) defines the board layout and dice interaction.
- [ADR 0048](../../decisions/0048-gm-screen-board-per-session.md) and [ADR 0049](../../decisions/0049-board-chat-and-module-extensions.md) define board and chat access.

## Next Step

None. The plan is complete. The [KMS MVP design plan](../active/2026-11-27-kms-mvp-design.md) holds the next step.
