# 0054. Interim sync when a long milestone pauses

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

[ADR 0037](0037-local-design-sync-at-milestones.md) syncs Claude Design only at the end of a milestone. The phone layout milestone ([ADR 0053](0053-phone-layout-scope.md)) has eight phases, and the user paused it after Phase 4 so that another thread or agent could continue it later. Without a sync, the 71 accepted phone boards and the new phone components would exist only in the repository until Phase 8, and the canvas links in the phase records would not open. The user asked in chat to sync at this pause.

## Decision

- A long milestone may have an interim sync when work pauses and hands off to another thread, agent or runtime, if the user asks for it.
- An interim sync runs `$claude-design-sync` in full, from a clean tree after the last accepted phase: read and merge claude.ai edits, publish KMS Catalog and the canvas, mark both versions, and read them back.
- The active plan records the interim versions in Current State, and the screen map records them as an interim sync of that milestone.
- The milestone still ends with its own sync. The next sync compares against the interim versions recorded in `design/sync.json`.

## Consequences

- The published canvas shows accepted work from earlier phases while later phases are still local.
- An interim sync does not close the milestone or move its plan.
- Only accepted phases are synced. Work in progress stays local, as ADR 0037 requires.
