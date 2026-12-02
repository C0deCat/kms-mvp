# 0050. Dice block on pages

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

Besides rolls during play, members roll the same thing again and again on a page: a stat check on a character, an NPC's hit points, a trap's damage. The user asked for a dice block for these local rolls.

## Decision

- The TTRPG module adds «Бросок кубиков» to the page insert menu, in a module group under the core blocks.
- The block holds a label and an expression of the form NdM±K, the same rules as the chat ([ADR 0049](0049-board-chat-and-module-extensions.md)). Members who can edit the page change both in place. Anyone who can see the block can press «Бросить».
- The block shows the last result as a large total with each die and the modifier. Below it, «История» lists the last five rolls with the author and time. The history belongs to the block and is visible to anyone who can see the block.
- An invalid expression is explained inside the block, and «Бросить» is unavailable until it is fixed.
- A dice block inside a restricted block follows that block's audience ([ADR 0027](0027-note-page-editor-and-restricted-blocks.md)).

## Consequences

KMS Catalog gets `DiceBlock`, which reuses `RollResult`. `InsertMenu` lists module blocks in their own group. Screen 9 shows the block on a character page.
