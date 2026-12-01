# 0028. The Workspace Owner Can View All Content

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

[ADR 0027](0027-note-page-editor-and-restricted-blocks.md) lets a member restrict a block to named members, and [US-44](../product/user-stories.md#us-44) lets players control access to their personal notes. Finding F-15 asked whether the workspace owner, usually the GM, can still open a member's personal note or a block restricted without them. The user decided this after the screen 3 acceptance.

## Decision

- The workspace owner can view every page, personal note, and block in the workspace, whatever its access settings. Viewing does not grant editing: in content restricted without them, the owner reads but does not edit.
- Members are told. The access panel of a personal note and the block access popover say that the workspace owner sees everything, and the owner appears in a note's access list as «Владелец пространства» with «Может читать».
- For the owner, a block restricted without them keeps its audience label, for example «Только Аня», so the owner knows who else sees it.

## Consequences

- F-15 is closed. The [personal note artboard](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Page-Private) shows the owner in the access list.
- The no-trace rule of ADR 0027 applies to every member except the workspace owner.
- The [product overview](../product/overview.md) and the [glossary](../design/glossary.md) name the workspace owner.
