# 0047. Screen 9, screen 1 and the open findings as one milestone

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

Screen 9 (GM Screen and Group Canvas) is the last MVP screen not started, and F-20 tracks the missing destination of «Открыть экран мастера» on screen 8. Screen 1 lacks creating and switching workspaces and the empty home. F-21 (a Settings backdrop) and F-18 (wrapping file names and relation chips) are open. The user asked for all of them in one milestone.

## Decision

- One session closes F-21, then F-18, then finishes screen 1, then builds screen 9, and commits after each part. F-18 comes before the screens because it changes the shared `FileTable` and `DataTable`, which screen 1 widgets and screen 9 previews reuse.
- Every part runs with `$design-iteration`. Screens 1 and 9 change navigation and permissions, so both get an independent review.
- The plan is [Screens 9 and 1](../plans/completed/2026-12-02-screens-09-01.md).

## Alternatives

- Parallel sessions per part. Rejected because every part changes the KMS Catalog bundle and `canvas.json`.

## Consequences

When the milestone ends, every screen in the [screen map](../design/screens.md) is designed and accepted, and the canvas and KMS Catalog are synced.
