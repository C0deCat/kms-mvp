# 0049. Board chat with module extensions, and dice as a TTRPG extension

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

US-21 asks for simple dice rolls with a roll log. Dice are a domain feature that a module contributes ([ADR 0005](0005-core-and-modules.md)). The user asked for a chat beside the board in which rolls are an extension, so that the core stays general and the dice clearly look added by the module.

## Decision

- Every board has a chat in a side panel on the right, opened and closed from the board header. The chat belongs to the board: everyone who can open the board reads and writes it, so the chat of a private GM screen is visible only to the GM. Messages carry the author and time.
- Modules extend the chat. An extension adds a control to the composer and its own message kind. Extension parts carry the module's badge, for example «Модуль НРИ», and sit on a tinted strip, so they read as an add-on rather than part of the core chat.
- The TTRPG module adds dice. When open, the form has an expression field, quick dice (d4 to d20 and d100) and «Бросить». [ADR 0052](0052-full-viewport-boards-and-dice-on-demand.md) defines when it opens and how to pin or use it from the chat composer. A roll is posted as a roll message with the author, time, expression, each die, the modifier and the total.
- Expressions take the form NdM with an optional integer modifier, from 1d2 to 100d1000. An invalid expression is not posted: the field keeps what was typed and explains the format, for example «Нужен вид NdM+K, например 2d20+5».
- The roll log is the chat filtered to rolls, through «Только броски» in the chat header.
- When the module is off in the workspace, the chat has no dice strip and no roll messages are created.
- Chat messages reach other open viewers without a reload. This is the one limited exception to the real-time collaboration deferred to later releases. Board editing is not concurrent in the first release.

## Alternatives

- A workspace-wide dice tray. Rejected by the user in favour of rolls in the board's own conversation.

## Consequences

KMS Catalog gets `ChatPanel`, `ChatMessage`, `DiceComposer` and `RollResult`. US-59 adds the board chat. US-21 is satisfied by the chat extension and the dice block ([ADR 0050](0050-dice-block.md)).
