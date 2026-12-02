# GM Screen and Group Board

## Scenario and Baseline

Vika follows the GM-screen link in the Session 15 plan and gets an empty board that only she can see. During Session 14 she keeps her GM screen open beside the chat, rolls dice there, and returns to the plan. She shares the board «Карта региона» with the group. Boris reads it, rolls in its chat, and finds a placeholder where a card he may not open is pinned. A link to Vika's GM screen tells him nothing. On an NPC page, Vika keeps dice blocks for hit points and a check. Screen 9 is new. The screen 8 handoff uses `5a94608` as the baseline. This iteration is part of the [screens 9 and 1 milestone](../../plans/completed/2026-12-02-screens-09-01.md).

## Links and Scope

[Screen 9 · GM Screen and Group Canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-09) has 15 artboards generated from `design/canvas/src/screen-09.js`. Screen 8's plans gain the GM-screen link from the template.

| Scenario | Artboards |
| --- | --- |
| Open or create the session's GM screen, and go back | [Session 14 plan](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Plan), [Session 15 plan](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Empty), [board created](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Created), [GM screen](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Gm) |
| Edit the board | [Selected note and adding a card](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Edit), [card in the side peek](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Peek) |
| Roll in the chat | [Roll posted](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Roll), [only rolls](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-RollLog), [invalid expression](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-RollError), [chat without the module](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-NoModule) |
| Share a group board | [Access panel](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Share), [GM view](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Group), [player view](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Player), [link to a closed board](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-NoAccess) |
| Dice block on a page | [Insert menu](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-DiceInsert), [blocks with history](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-DiceBlock), [invalid expression](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-DiceEdit) |

## Shaping

- The user decided in chat that each session gets its own board, that dice extend a board chat and must look like an extension, and that pages get a dice block ([ADR 0048](../../decisions/0048-gm-screen-board-per-session.md), [ADR 0049](../../decisions/0049-board-chat-and-module-extensions.md), [ADR 0050](../../decisions/0050-dice-block.md)).
- The `$impeccable` pass ran in this context on the rendered boards, a degraded single-context run. The independent review below is the separate assessment. The detector flagged only the confirmed warm ground ([ADR 0015](../../decisions/0015-confirm-style-a.md)).
- That pass re-laid the items out for the canvas beside the chat, which is narrower. It also moved the player's read-only mark off the board title, and listed the board in the sidebar of the workspace that has no module.

## Decisions

- **New Catalog components** (98 in all):
  - `BoardCanvas`, `BoardToolbar` and `BoardItem` (note, text, shape, arrow, image, page preview, and the `hidden` placeholder);
  - `ChatPanel` and `ChatMessage`;
  - `ModuleBadge` with the dashed `kms-ext` frame, which marks what a module adds;
  - `DiceComposer`, `RollResult` and `DiceBlock`.
- **New tokens:** `note-amber`, `note-sky` and `note-moss`, tinted from the reference palette. Ink reads at least 13.6:1 on each.
- **Changes to existing pieces:** `InsertMenu` takes `moduleBlocks`. Unresolved links take `missingNote` so the note agrees in gender. The sidebar fixture can list the member's boards.
- **Screen 8 changes:** the Sessions template body carries «Экран мастера: [[{Название} · экран мастера]]». «Открыть экран мастера» opens Session 14's board, and for Session 15 it creates the board.

## Independent Review

A general-purpose subagent reviewed the 15 boards and the screen 8 handoff with the [review brief](../../../.agents/skills/design-iteration/references/review-brief.md). It accepted them with seven minor findings, and all are fixed:

1. The group chat's audience left out Аня, who can edit. It now names all four members.
2. «(ещё не создана)» didn't agree with «экран мастера». The note now reads «ещё не создан».
3. The header actions wrapped under the breadcrumbs when the chat was open. The back action is now «К плану», with a hint, and «Чат» is an icon button with a name.
4. The module-free board's sidebar highlighted «Главная». «Схема сюжета» is now current.
5. The insert menu was filtered, so its order was hidden. It is now unfiltered, with «Модуль НРИ» last.
6. The card that opened the peek had no state, and the peek no source. The card is now selected, and the peek shows «Базы › НПС».
7. The closed-board page had a stray rule. It is now an `AuthCard`, as on screen 13.

## Dialogue Acceptance

| Principle | Status | Evidence |
| --- | --- | --- |
| Suitability, 4.3.1–4.3.4 | PASS | The board holds notes, a map, rule and NPC previews, and shapes. Rolls happen next to them. Hit points live on the NPC page. |
| Self-descriptiveness, 4.4.1–4.4.3 | PASS | Breadcrumbs name the session. «Только вы» and the chat's audience say who sees what. Rolls show each die, the modifier and the total. The player's board says «Только просмотр». |
| Expectations, 4.5.1, 4.5.7, 4.5.8 | PASS | The template link behaves like the recording link. Peek, access panel, picker and insert menu are those of screens 3, 4 and 8. |
| Learning, 4.6.2, 4.6.4 | PASS | The empty board and the empty chat say what goes there. The format hint sits under the expression field. |
| Control, 4.7.2, 4.7.6 | PASS / SPECIFIED | «К плану», the breadcrumbs, closing the chat and closing the peek all return. Keyboard behaviour is specified below. |
| Error tolerance, 4.8.1, 4.8.3, 4.8.9 | PASS | An invalid expression is explained, kept and not posted, in both the chat and the block. |
| Individualization, 4.9.1 | PASS | Players get no tools, a neutral placeholder and a blank closed-board page. A workspace without the module gets a plain chat. |

## Specified Behavior

- **Board links.** «Открыть экран мастера» and the template link open the session's board. The first time, they create it empty with only its creator in its access list, and resolve the link. «К плану» and the breadcrumb return to the plan where it was left. Creating twice reuses the same board.
- **Tools.** The tool palette is one tab stop with ↑ and ↓ between tools and the letter shortcuts shown in each tool's name. Escape returns to Выбор. Items move with the arrow keys, Shift+arrow resizes, and Delete removes with an undo. Enter on a preview opens the side peek, and closing it returns focus to the preview.
- **Access.** Each preview is checked against the viewer's access every time the board loads. Without access it renders as the placeholder, and its title, type and excerpt are never sent to the viewer. A link to a board the viewer cannot open answers the same whether the board exists or not.
- **Chat.** Messages reach other open viewers without a reload ([ADR 0049](../../decisions/0049-board-chat-and-module-extensions.md)). The log announces new messages politely. «Только броски» keeps the composer.
- **Rolls.** The roll is computed on the server and posted with its author and time. Expressions run from 1d2 to 100d1000 with an integer modifier. Quick dice append «+1dN» to the field. Enter in the field rolls. An invalid expression keeps focus in the field with the message linked to it.
- **Dice block.** The block stores its last five rolls. Readers can roll but not edit. Inside a restricted block, it follows that block's audience.

## Verdict

Accepted on the local artboards under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md). Baseline `5a94608` for screen 8. Screen 9 is new. The reviewed version is this commit. `design:check` reported 172 artboards and 98 components with zero errors and warnings, and all 271 render tests passed. F-20 is closed.

## Open Findings

None new.
