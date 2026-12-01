# 0033. Keep a Revoked Member's Personal Notes in the Workspace

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The independent review of screen 13 asked what happens to a member's personal notes ([US-44](../product/user-stories.md#us-44)) when their access to the workspace is revoked ([US-46](../product/user-stories.md#us-46)).

## Decision

- Personal notes of a revoked member stay in the workspace. The workspace owner can read them ([ADR 0028](0028-workspace-owner-sees-all.md)). The former member can no longer open or export them.
- If the member is invited again, their notes are theirs again with the access they had.
- The revoke confirmation in Settings tells the owner that the member's personal notes stay in the workspace.

## Consequences

- Screen 12 adds the note to the revoke confirmation. Screen 13 needs no change: the revoked state shows nothing of the workspace.
