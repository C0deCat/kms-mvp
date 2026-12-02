# 0052. Full-viewport boards and dice on demand

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

Screen 9 placed the board inside the standard page frame. The persistent workspace sidebar and dice composer competed with the board for space. The user asked for a full-viewport canvas using [Miro's toolbar placement](https://help.miro.com/hc/en-us/articles/360017730553-Toolbars) as a reference and chose a closed chat at entry, a personal pin shared across a workspace's board chats, and quick rolls through the chat composer.

## Decision

- A board fills the KMS viewport. The title, workspace navigation and session return controls sit at the top left. The chat and board access controls sit at the top right. Workspace navigation, access, and chat open over the board and preserve its camera and item positions. Session links and permission rules follow [ADR 0048](0048-gm-screen-board-per-session.md).
- The chat starts closed. The dice form starts hidden unless the member has pinned it. The chat menu opens the dice form temporarily and offers to pin or unpin it. Pinning opens the form and saves a preference for that member in the current workspace. Unpinning hides it.
- Submitting `/roll` in the chat composer opens the form and focuses its expression field. Submitting `/roll 2d20+5` uses the same roll operation as the form and posts one result in the current board chat. A failed expression stays editable where it was typed and is never posted. On success the temporary form closes and focus returns to the message field. It can also be closed manually. A quick die sets a one-die expression of that size.
- The dice form, available commands, roll filter and result messages are contributed by the TTRPG module. Existing roll history is accessible without opening the form. Chat access and roll validation remain governed by [ADR 0049](0049-board-chat-and-module-extensions.md).

## Consequences

US-21 and US-59 cover the chat entry points and preference. The screen 9 artboards show the affected states. Release validation covers server-side rolls and durable member preferences. The dice block on pages continues to follow [ADR 0050](0050-dice-block.md).
