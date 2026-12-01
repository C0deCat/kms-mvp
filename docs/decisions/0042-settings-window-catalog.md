# 0042. Compose the Settings window from Catalog components

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

[ADR 0008](0008-settings-window.md) defines Settings destinations and entry points. Screen 12 needs a consistent way to show settings sections, membership and invitations, credentials, and the active versions of rule sources.

## Decision

- Add SettingsWindow and SettingRow to KMS Catalog. Reuse Dialog for the window and existing fields, buttons, notices, device lists, and confirmation for its content.
- Use MemberList for member and pending-invitation rows, ApiKeyField for masked credential states, and SourceVersionList for the rule-source version controls.
- Keep the workspace destinations readable for a member and omit their owner-only actions. Account and KMS destinations are personal and remain available to that member.

## Consequences

Screen 12 can show an owner and a member in the same window structure. Component previews identify the supported states. The release must enforce workspace write permissions when requests reach the server.
