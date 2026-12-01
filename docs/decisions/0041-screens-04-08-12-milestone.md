# 0041. Screens 12, 4 and 8 as one sequential milestone

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

Screens 4 (Record Database and Entity Card), 8 (Session Plan) and 12 (Settings) are not started. The user asked for a plan that another session can run. All three screens change the shared KMS Catalog bundle (`bundle.js`, `bundle.css`, `index.d.ts`) and `design/canvas/project/canvas.json`, so parallel sessions would conflict. Open findings F-16, F-17 and F-19 affect the same components and boards.

## Decision

- A single session builds the screens in the order 12, 4, 8 and commits after each screen. Settings comes first because it closes F-16. Screen 8 reuses the table, peek and linked view from screen 4.
- Before the screens, the milestone closes F-17 with a control border token of at least 3:1, and F-19 with the one sidebar fixture on every current board.
- F-18 stays open. Screen 9 stays in the [KMS MVP design plan](../plans/active/2026-11-27-kms-mvp-design.md).
- The plan is [Screens 12, 4 and 8](../plans/completed/2026-12-01-screens-04-08-12.md).

## Alternatives

- Three parallel worktrees. Rejected because of merge conflicts in the shared bundle and the canvas file.
- Three sequential sessions. Rejected because each new session would need to rebuild the context.

## Consequences

- Screens 2, 3, 5, 6, 10 and 11 are reshot after the token change, but their acceptance does not need to be repeated unless the change affects how they work.
- The «Открыть экран мастера» action on screen 8 links to screen 9, which is not designed yet. It is recorded as an open finding.
