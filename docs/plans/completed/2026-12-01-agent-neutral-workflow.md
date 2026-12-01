# Agent-Neutral Design Workflow

## Task and Acceptance

Make the design workflow produce the same result in every agent runtime ([ADR 0040](../../decisions/0040-agent-neutral-design-workflow.md)). An audit found rules and tools that only Claude Code had: the components-first rule, board generators in a temporary folder, the canvas format guide, the sync procedure, the review brief, and plans kept outside the repository.

Acceptance:

- `python scripts/check-docs.py` passes, including wrapper parity for the new skills.
- `npm run design:build -- --check` reports 0 differences for the ported screen sources of screens 2, 6 and 11.
- `npm run design:check` has 0 errors. A native `<button>` in a screen board fails it, and so does a hand edit of a generated board.
- `npm run test:design` passes.
- A fresh agent that has only read `AGENTS.md` can explain, citing repository files, how to: add a state that needs a new control, record shaping, run the independent review, sync or skip the sync, and where the plan goes.

## Progress

- [x] Port the board generators to `design/canvas/src/` with the shared shell `tools/design/lib/artboard.js`, add `design:build`, and add the components-first lint to `design:check`.
- [x] Add the project skills `$design-iteration`, `$design-system-component` and `$claude-design-sync`. Mirror the Claude Design type's guide as `$claude-design-canvas`, and vendor `$impeccable` 4.11.1 with its license.
- [x] Record ADR 0040. Update `AGENTS.md`, `CLAUDE.md`, the agent workflow, the design workflow, the workbench, the canvas reference, the catalog page and the harness map. Require a `## Shaping` section in new iteration records.
- [x] Verify, including the cold-start test: a fresh agent answered all seven workflow questions from repository files. It found one real gap, that the pre-commit hook skips design checks without Node, now stated in the agent workflow.
- [x] Commit the milestone as `ddecaed`.

## Current State

Branch `main`. Latest verified commit `ddecaed`. Design output is unchanged: the generated boards are byte-identical, so no Claude Design sync is needed for this milestone. `design:check` reports one warning: an undefined class `heading-widget` on `DS-States`, screen 1.

## Decision Log

- [ADR 0040](../../decisions/0040-agent-neutral-design-workflow.md): components first, generated boards, project skills, plans in the repository, sync as a capability, and recorded shaping.
- [ADR 0037](../../decisions/0037-local-design-sync-at-milestones.md): design locally and sync at milestone end.

## Next Step

Done. Continue the [KMS MVP design plan](../active/2026-11-27-kms-mvp-design.md), running each iteration with `$design-iteration`.
