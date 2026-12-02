# Phone Layout: Boards, Chat, and Dice

## Scenario and Baseline

Phase 6 of the [phone layout plan](../../plans/completed/2026-12-02-phone-layout.md) adapts screen 9 to 390 × 844 under [ADR 0053](../../decisions/0053-phone-layout-scope.md). The accepted full-viewport desktop design is [the second board iteration](2026-12-02-gm-screen-board.md#second-iteration-full-viewport-board-and-dice) at `410c9e3`. The comparison snapshot for this phase is `b693919`.

On a phone, Vika opens the private GM screen from Session 14, or follows the first-use link from Session 15. She moves around the scene, opens a record and returns to the same board view or chat. Boris opens the shared board, sees only permitted previews, and rolls in its chat. Vika can also configure and use reusable dice blocks on the NPC page.

## Shaping

`$impeccable adapt` kept the desktop board's item positions and gave the phone the whole area below the title bar. The camera moves the whole scene, and the phone toolbar leaves room for zoom and a directional pad. The card preview becomes a page. The chat opens in a full-height sheet with an independently scrolling log and a message row that stays available while the dice form is open.

## Links and Scope

The 51 phone artboards are on [screen 9](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#page-screen-09). The generated files below are available locally before the milestone sync.

| Flow | Representative local artboards | Coverage |
| --- | --- | --- |
| GM board | [Board](../../../design/canvas-phone/project/DS-Board-Phone-Gm.dc.html), [Pan](../../../design/canvas-phone/project/DS-Board-Phone-GmPan.dc.html), [Zoom](../../../design/canvas-phone/project/DS-Board-Phone-GmZoom.dc.html), [Direction controls](../../../design/canvas-phone/project/DS-Board-Phone-GmPanControls.dc.html), [Phone mode](../../../design/canvas-phone/project/DS-Board-Phone-GmInfo.dc.html), [Created](../../../design/canvas-phone/project/DS-Board-Phone-Created.dc.html) | Session launch and return, first-use empty board, whole-board fit, and navigation drawer. |
| Shared board and preview | [Player board](../../../design/canvas-phone/project/DS-Board-Phone-Player.dc.html), [Player drawer](../../../design/canvas-phone/project/DS-Board-Phone-PlayerNav.dc.html), [Card preview](../../../design/canvas-phone/project/DS-Board-Phone-PlayerPeek.dc.html), [Preview from chat](../../../design/canvas-phone/project/DS-Board-Phone-PlayerPeekFromChat.dc.html), [Denial](../../../design/canvas-phone/project/DS-Board-Phone-NoAccess.dc.html) | Per-item placeholder, board-wide denial, authorized preview and return to its origin. |
| Chat and dice | [Chat](../../../design/canvas-phone/project/DS-Board-Phone-GmChat.dc.html), [Menu](../../../design/canvas-phone/project/DS-Board-Phone-ChatMenu.dc.html), [Pinned](../../../design/canvas-phone/project/DS-Board-Phone-DicePinned.dc.html), [Result](../../../design/canvas-phone/project/DS-Board-Phone-Roll.dc.html), [Log](../../../design/canvas-phone/project/DS-Board-Phone-RollLog.dc.html), [Error](../../../design/canvas-phone/project/DS-Board-Phone-RollError.dc.html), [Chat without module](../../../design/canvas-phone/project/DS-Board-Phone-NoModule.dc.html) | Hidden and temporary form, personal pin and unpin, slash commands, invalid form and command, successful roll and filter, and player posting. |
| Dice on a page | [Insert](../../../design/canvas-phone/project/DS-Board-Phone-DiceInsert.dc.html), [Set up](../../../design/canvas-phone/project/DS-Board-Phone-DiceSetup.dc.html), [Blocks and history](../../../design/canvas-phone/project/DS-Board-Phone-DiceBlock.dc.html), [Expression error](../../../design/canvas-phone/project/DS-Board-Phone-DiceEditError.dc.html) | Add, edit, correct, roll and inspect each block's history. |

The phone layouts for Home and the Session Plan link to the new board states. The phone board returns to the invoking session or to the group's board list.

## Decisions

- `BoardCanvas` and `BoardToolbar` use `layout="phone"` for read-only items, a movable camera and accessible alternatives to gestures. The phone mode sheet explains the restriction and the current audience. [Phone layout scope](../../decisions/0053-phone-layout-scope.md)
- `ChatPanel` uses the same posting and dice behavior in a full-height phone sheet. Chat access and board viewing access are independent. [Board chat](../../decisions/0049-board-chat-and-module-extensions.md) · [Dice on demand](../../decisions/0052-full-viewport-boards-and-dice-on-demand.md)
- `DiceBlock` stacks its editor fields and uses the same expression validation as chat. The latest result and five-entry history belong to their own block. [Page dice block](../../decisions/0050-dice-block.md)

## Independent Review

An independent reviewer inspected the 51 phone artboards and adjacent Home and Session Plan states, exercised the flows in Chromium, and compared the 37 desktop artboard files with `b693919`.

| Review finding | Resolution |
| --- | --- |
| Fit failed when the board included SVG arrows. One digit made the Move icon SVG path invalid. | Fit now converts rendered bounds to board coordinates, including arrows. The icon path was corrected. Chromium verified touch pan, pinch, Fit and arrow-key controls. |
| The board remained reachable behind its overlays after the renderer removed the markup's inert attribute. | The rendered KMS backdrop now carries inert and is excluded from the accessibility tree behind the sheet. |
| The dice form pushed Send out of view and hid the format error. | The phone composer keeps the message row visible and puts the expression error immediately below the invalid input. The review checked the full message and the composer at 390 × 844 and 320 × 568. |
| Saving a page dice block ignored edited values, and history could grow past five results. | The editor validates the current fields, preserves invalid input for correction and retains the saved configuration. The five latest preview rolls stay with the block. |
| The Factions anchor had no phone target, the insert result was clipped, and the card message was out of order in the roll fixture. | The drawer uses the shared navigation treatment for the entry without a phone fixture. The insertion sheet starts with the dice query. The card link is ordered by time. |

The recheck accepted the phone artboards. All explicit Phase 6 artboard links resolve. The nine player variants and the generic denial fixture contain no restricted board data. All 37 desktop board files match the baseline. The phone frame and touch-target checks passed on all 51 boards.

`npm run design:check` reported 447 artboards, 103 components, and zero errors or warnings. All 562 design tests passed with one worker, including six mobile board tests. The staged documentation harness passed.

## Specified Behavior

1. **Camera and access.** Pan keeps the board point under the gesture, and pinch scales around the midpoint. Pinch, buttons and keyboard use the same camera. Direction buttons support moving without a drag. Fit recovers all items. A drag beginning on a card moves the camera and does not open it. Tapping an authorized card opens its preview. Closing a sheet or card restores the previous camera, scroll and focus. The first-use session link creates the session board once, with its default private access. The release checks board and item permissions before loading data. A direct denial reveals no name, audience or content, and a restricted card shows the neutral placeholder.
2. **Chat and rolls.** Open chat on demand and preserve its draft when the member visits a card. Start with the form hidden unless the workspace member pinned it. Menu and `/roll` focus the expression. A completed slash expression and the form call the same server roll operation and post once. Preserve invalid input where it was entered. A successful temporary roll closes the form and restores message focus. Unpinning hides it across that member's workspace chats. The roll filter is available with the form closed. Apply access checks to chat and the dice extension before showing either.
3. **Page dice.** Members who may edit the page can configure or correct a block. Anyone who can see it can roll. Label and expression stay editable through validation, and the saved expression governs future rolls without changing past expressions. Keep the result and five most recent entries with each block, including author and time. Apply the block audience to the configuration and results. The production service verifies roll values and persistence.

## Dialogue Acceptance

| Status | GOST subclauses | Observation |
| --- | --- | --- |
| PASS | 4.3.1, 4.3.2, 4.3.7 | Entering a board exposes its viewing mode and camera actions. First-use creation, chat rolls and page rolls show their results. |
| PASS | 4.4.1, 4.4.3, 4.4.5, 4.5.2, 4.5.7 | Named controls and visible mode, pin, error and success states make the current action clear. The camera and draft stayed in place across the tested visits. |
| PASS | 4.6.1, 4.6.4, 4.7.2, 4.7.5, 4.9.6 | The phone mode explains access and editing availability. Move, zoom, Fit, chat and the roll filter support different ways to find what is needed. |
| PASS | 4.8.1, 4.8.2, 4.8.3, 4.8.9 | Invalid rolls keep their expressions and show the required format. The player fixtures and generic denial preserve the least available information. |
| SPECIFIED | 4.7.3, 4.7.6, 4.9.7, 4.9.10 | Preview interactions were exercised with Chromium and synthesized touch. Real-device gestures, assistive technology, access revocation and production persistence are release checks. |

## Verdict

**Accepted** for Phase 6 on the local artboards under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md). The reviewed design is `9c2e423`, compared with the accepted desktop artboards in `b693919`. Release verification covers the specified behavior.

## Open Findings

The independent review closed its findings for this phase.
