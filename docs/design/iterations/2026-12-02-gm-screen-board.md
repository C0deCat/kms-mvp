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

## Second iteration: Full-viewport board and dice

### Scenario and Baseline

Vika opens the Session 15 board, prepares the game on the Session 14 board, and switches between the board, a card preview and chat during play. Boris reads the shared board and can roll in its chat. The comparison uses the first accepted screen 9 at `08a2041`. The fixed desktop frame is 1440 × 900. The browser checks also cover shorter, narrower windows.

### Shaping

The `$impeccable` shape pass fixed the desk workflow around the canvas. The user chose a closed chat at entry, a workspace-member pin and direct rolls from the message field. Miro's placement of the title and actions informed the composition. The KMS Catalog palette and Russian labels follow the established workspace style. The detector reported the existing warm ground, which was chosen in [ADR 0015](../../decisions/0015-confirm-style-a.md). [Miro board toolbars](https://help.miro.com/hc/en-us/articles/360017730553-Toolbars)

### Links and Scope

- [Screen 9 local canvas page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-09) contains 37 artboards, published in canvas `1796210481-8c5c`.
- [Created](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Created), [workspace navigation](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-GmNav), and [private access](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-GmAccess) cover the GM entry, navigation and privacy. The session handoff uses [Session 14](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Plan) and [Session 15](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Empty).
- [Chat with the dice form hidden](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-GmChat), [menu](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-ChatMenu), [temporary](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-DiceOpen) and [pinned](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-DicePinned) forms, [a result](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Roll), [command error](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-RollCommandError), [form error](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-RollError), [roll log](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-RollLog), and [plain chat](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-NoModule) cover the dice extension.
- [Group access](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-Share), [player chat](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-PlayerChat), [the player's peek from chat](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-PlayerPeekFromChat), and [closed board](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Board-NoAccess) cover roles and return paths.

### Decisions

[ADR 0052](../../decisions/0052-full-viewport-boards-and-dice-on-demand.md) records viewport layout, the overlay placements, dice state and the chat commands. The personal pin is scoped to the current workspace. The Catalog gained board variants for `PageHeader` and `BoardCanvas` and an overlay variant for `ChatPanel`. The existing `AccessPanel` and `RecordPeek` provide panel content. The workbench resolves existing artboard links in the viewer and demonstrates chat interactions with browser-local state.

### Independent Review

An independent agent compared the accepted baseline in Chromium, inspected all 37 artboards, and checked the final chat at 14 widths between 360 and 1024 px at 720 px height. After review, the session return action and breadcrumbs sit below the heading, the reader status sits beside chat, and read-only selections have an outline with no resize handles. A pin indicator distinguishes the persistent form. Responsive headers reserve space for the overlays. The peek restores the invoking chat, and browser-tab storage preserves the preview entries posted before the peek. The reviewer retested these fixes and accepted the iteration.

### Dialogue Acceptance

| Principle | Status | Evidence |
| --- | --- | --- |
| Suitability, 4.3.1–4.3.5 | PASS | Created has explicit feedback. The canvas covers the full 1440 × 900 frame. The form stays out of the default chat composition and the shortcut posts a result with the expression, dice, modifier and total. |
| Self-descriptiveness, 4.4.1–4.4.5 | PASS | The board heading, access label and chat audience identify the current context. The chat menu shows `/roll`. The dice form shows the format and the pinned state. |
| Expectations, 4.5.1–4.5.2, 4.5.7–4.5.8 | PASS | Board controls use KMS conventions. In the workbench, both session entry routes and board-specific preview returns lead to their intended destinations. |
| Learning, 4.6.2, 4.6.4 | PASS | The empty board points to its tools. The dice form and error states give an example in context. |
| Control, 4.7.2, 4.7.6 | PASS / SPECIFIED | The browser tests cover the menu, temporary form, return focus and both commands. Overlay return behavior for the release is specified below. |
| Error tolerance, 4.8.1, 4.8.3, 4.8.9 | PASS / SPECIFIED | Both error states keep the invalid input and have no posted result. Server and retry behavior is specified below. |
| Individualization, 4.9.1, 4.9.6, 4.9.9–4.9.10 | PASS / SPECIFIED | The player has the read-only view and shared chat. A member can access dice with the menu or a command and can reverse pinning. Workspace isolation is specified below. |

### Specified Behavior

- Opening or closing navigation, access, chat or a side peek keeps the board camera and item positions. Escape dismisses the top open overlay first. Closing an overlay returns focus to its trigger. If a peek came from the chat state, restore the open chat along with its filter and draft.
- A role with board permission can use the board chat. A reader gets a neutral placeholder for an inaccessible item and the private-board denial includes no board data. The working release verifies server authorization and delivery to the board's audience.
- The server uses the same validation and roll operation for the form and a slash expression. One successful submission produces one chat result. Errors retain the draft or expression with a linked message. Keeping input also allows retry after a transport failure. Rolls remain in the board history. The preview uses local random rolls and browser-tab history.
- The pin is a durable preference of the workspace member. It applies to that member's board chats across reloads, has no effect on other spaces or members, and can be reversed. The workbench demonstrates scope with browser-local storage. The [release scenarios](../../product/mvp-validation.md) verify the stored preference and server behavior.

### Verdict

Accepted on local artboards under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md). The reviewed version is this commit. The baseline is `08a2041`. All 37 artboards rendered successfully. The shared component previews and adjacent screens 3, 4 and 8 were rechecked. The full suite passed 298 tests. The earlier accepted release requirements for the page dice block continue to apply.

### Open Findings

None new. Synced to Claude Design as canvas `1796210481-8c5c` with KMS Catalog `1796210415-4e87`. See the [completed plan](../../plans/completed/2026-12-02-screen-09-full-viewport.md).

## Prototype acceptance

The approved desktop artboard sources are from `1acf69a`. The reviewed implementation is the Phase 7 commit that adds this section. The full matrix is in `test-results/e2e/`, and the final 1440 px captures are in `test-results/phase-7-final/`. The criteria are the [Phase 7 acceptance record](../../plans/completed/2026-12-02-prototype.md#phase-7-acceptance).

The comparison pairs `DS-Board-Gm` and `DS-Board-GmAccess` with `s09-gm-access.png`, `DS-Board-Player` with `s09-player-view.png`, `DS-Board-Share` with `s09-share.png`, `DS-Board-GmChat` with `s09-gm-chat.png`, `DS-Board-NoModule` with `s09-no-module.png`, and `DS-Board-NoAccess` with `s09-closed.png`. Layout, components, copy and items match. The intended differences are listed in the plan's Decision Log: Shift places an ellipse, choosing the active tool places its item at the centre, the access panel uses native selects, the header of «Схема сюжета» names the general level, and previews show live page titles.

A general-purpose subagent reviewed the captures, a live probe, the code and the matrix with the [review brief](../../../.agents/skills/design-iteration/references/review-brief.md). It accepted with seven minor findings. The closed board now asks the workspace owner and is centred, and the prototype's scenario panel no longer covers the zoom controls. The access controls, the «Схема сюжета» label and the live page title are recorded as intended differences. F-44 now lists S09-B4 in Firefox. The final captures were taken after these fixes.

| Registry item | Status | Observation |
| --- | --- | --- |
| S09-B1 | PASS | The plan action and the template link create the board once, private to Вика, with «Доска создана.». «К плану» and the breadcrumb return to the plan's scroll position. |
| S09-B2 | PASS | The palette is one tab stop with arrows and letters. Arrows move, Shift+arrows resize, Delete removes with «Вернуть». Enter on a preview opens the peek and closing returns focus. |
| S09-B3 | PASS | Inaccessible previews arrive as `hidden` with no title, type or excerpt. A closed and a missing board answer the same. |
| S09-B4 | PASS in Chromium | A message reaches the second tab without a reload. Firefox is `fixme` under F-44. |
| S09-B5 to S09-B10 | PASS | Roll limits, quick dice, the linked error, one result per submit, history after reload, and the pin across boards and members. |
| S09-B11 | SPECIFIED | A release item: server-side chat authorization and delivery. |
| S09-B12 to S09-B20 | PASS | Tools, read-only view for readers, the split peek, sharing «Карта региона», the chat toggle and audience, `/roll`, the board without the module, and the page dice block. |

**Verdict: Accepted** for screen 9 in Chromium, and in Firefox for every `@firefox` case except S09-B4 (F-44). Test stability is tracked in F-57.

## Phase 8 recheck

S09-B4 runs in Firefox again after the F-44 fix described in the [audio recheck](2026-12-01-audio-processing.md#phase-8-recheck). Its second tab now opens like a new browser tab, and the message reaches it without a reload. Three consecutive full runs with no retries passed, which closes F-57 for the board tests.

**Verdict: Accepted** for screen 9 in Chromium and Firefox, with no deferral.

## Prototype follow-up: board drag and resize (F-60)

The user reported on 2026-12-07 that the cursor did not change near the frame handles and that a drag could select text or start the browser's own drag of an image or a card. The criteria are the F-60 row of the [follow-up plan](../../plans/completed/2026-12-07-prototype-review-follow-up.md#task-and-acceptance), decided in [ADR 0071](../../decisions/0071-inline-slash-query-and-board-pointer.md). The accepted GM board artboards are the baseline; their visuals do not change.

- **Catalog.** Through `$design-system-component`, an editor's `BoardItem` gets `kms-bitem--editable`: the move cursor, no text selection, and a non-draggable image and page link. Corner handles show `nwse-resize` or `nesw-resize` and have a 28 px hit area around the 10 px square. The surface keeps the drag cursor while `data-dragging` is set. Readers keep their link and default cursors.
- **App.** A press on an item prevents the browser's default, focuses the item without scrolling, and starts a move or a resize from the pressed corner. Each corner keeps the opposite one fixed, from the item's laid-out size, down to 48 × 40. Keyboard move and resize (S09-B2) are unchanged.
- **Evidence.** `f60.spec.ts` checks the cursors and hit areas, an image and a card drag with no `dragstart`, selection or navigation, and all four corners, in Chromium and Firefox. The board specs `S09` and `S10` still pass. A preview walkthrough dragged the coast map on the GM board.

Dialogue acceptance against GOST R ISO 9241-110-2016: 4.4.5 PASS (the cursor shows what a press will do), 4.7.6 PASS (a drag does what it shows and nothing else). No regressions against the accepted artboards.

**Verdict: Accepted** for F-60.
