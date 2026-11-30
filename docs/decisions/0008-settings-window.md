# 0008. Use One Settings Window with Account, KMS, and Workspace Levels

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

Only campaign settings were described, and they mixed workspace members with game-system choices. Interface preferences, account data, and module options had no home.

## Decision

One settings window has three groups: Account, KMS, and Workspace. Modules add their own sections to the workspace group. The avatar menu opens the window at Account, and the Settings item at the bottom of the sidebar opens it at Workspace. The contents of each group are listed under [Settings](../product/overview.md#settings).

## Consequences

- Screen 12 in the [screen map](../design/screens.md) covers the window.
- The user's own AI API key belongs to the account group.
