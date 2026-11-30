# 0016. Set the Default Home from Edit Mode and Confirm the Reset

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

[ADR 0009](0009-personal-workspace-home.md) lets editors change the workspace default home but did not say where. In round 2, “Вернуть главную пространства” in edit mode replaced the member's layout at once, with no confirmation or undo. Both were open findings F-08 and F-09 after the [round 2 review](../design/iterations/2026-11-28-claude-design-style-exploration.md#round-2-feedback).

## Decision

- Edit mode shows “Установить как главную по умолчанию” to the left of “Вернуть главную пространства”. Only members with permission to change the workspace default see it. It makes the member's current layout the workspace default for new members.
- “Вернуть главную пространства” opens a modal confirmation dialog. The dialog says what is replaced and that it cannot be undone. Its buttons are “Отмена” and “Вернуть главную”, and focus starts on “Отмена”.

## Consequences

- The [Workspace Home](../product/overview.md#workspace-home) section and [US-57](../product/user-stories.md#us-57) describe both actions.
- The round 2 edit mode artboard shows the new button, and a new artboard shows the dialog. F-08 and F-09 are closed.
