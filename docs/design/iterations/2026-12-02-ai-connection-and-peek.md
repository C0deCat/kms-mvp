# AI Connection and Side Peek

## Scenario and Baseline

The user reviewed the synced screens 12, 4 and 8 and asked for two changes.

- **Screen 12.** A member connects their own AI with a provider, an API address and a key, checks it, and picks a model for each AI task.
- **Screens 4 and 8.** A GM opens a record from a table and works on it as a page, in a half-screen side peek, without leaving the table.

The baseline is `12ffb46`, the synced milestone. Decisions: [ADR 0045](../../decisions/0045-ai-connection-provider-address-models.md) and [ADR 0046](../../decisions/0046-side-peek-half-screen-page.md).

## Shaping

- The user chose the options during planning with `AskUserQuestion`: provider and address, a model per task, and a half-screen editable peek with a resize handle. The options came from products that accept your own AI key and from the user's Notion reference.
- `` was not run as a separate command. The shaping followed its clarify and layout rules: one form with the check before saving, errors kept next to the field they concern, and the peek reusing the page's own components instead of a smaller copy of them.

## Links and Scope

| Scenario | Artboards |
| --- | --- |
| Connect AI and choose models | [not connected](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Settings-Account), [compatible provider](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Settings-KeyCompatible), [checking](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Settings-KeyChecking), [key rejected](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Settings-KeyInvalid), [address does not answer](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Settings-KeyUnreachable), [connected with models](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Settings-KeyConnected), [manual model ID](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Settings-ModelManual), [task without a model](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Settings-ModelUnsupported), [member's account](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Settings-MemberAccount) |
| Pointers to the setting | [search without AI](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-NoAI), [recognition states](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-States), [recap without AI](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Transcript-NoAI) |
| Open and edit a record in the peek | [peek](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Peek), [editing a property](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-PeekEdit), [«/» menu](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-PeekInsert), [resized](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-PeekResized), [player's peek](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-PlayerPeek), [random draw](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-RandomDraw), [session peek](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Peek) |

Components: `AiConnection` replaces `ApiKeyField`. `RecordPeek` gets `layout="split"`, `PropertyList` gets `editable`, `Field` gets `readOnly`, and the artboard shell gets an `aside` slot.

## Independent Review

A separate reviewer rendered screens 12, 4, 8, 7, 10 and 11 and accepted the change with seven minor findings. Six were fixed:

- The action buttons on the three boards that point to AI setup now all read «Подключить AI». Payment copy now says «через ваш доступ к AI».
- A property label keeps its icon on the same line when it wraps.
- The separator's range is 30–70%, where 30% is at least 360 px, and ADR 0046 says the same.
- A failed edit of a saved connection offers «Отмена».
- The checking button shows a turning icon, which stops when reduced motion is set.
- A board shows a model ID entered by hand.

The model selects were also widened so long IDs from compatible providers fit. One finding is kept open as F-21: two connected-state boards show the session page behind the dialog, while the others show an empty backdrop.

## Dialogue Acceptance

| Principle | Status | Evidence |
| --- | --- | --- |
| Suitability, 4.3.1 and 4.3.3 | PASS | The connection asks only for what the provider needs. Named providers fill the address. The peek edits the record next to the table without a page change. |
| Self-descriptiveness, 4.4.1 and 4.4.3 | PASS | Checking, rejected key, unreachable address, connected and unavailable task are distinct states with their own text. The peek shows its save status. |
| Expectations, 4.5.1 and 4.5.7 | PASS | The peek uses the same title, property list, blocks, «/» menu and backlinks as the record page. All pointers name «Настройки › Аккаунт › Доступ к AI». |
| Learning, 4.6.4 | PASS | Hints explain the trailing-slash error, the optional key for a local server, and what still works when a task has no model. |
| Control, 4.7.2 and 4.7.6 | PASS / SPECIFIED | Cancel, Отключить, close and «Открыть как страницу» are visible. Resizing and keyboard behavior are specified below. |
| Error tolerance, 4.8.1 and 4.8.3 | PASS / SPECIFIED | Failures keep the typed values and say which field to fix. Nothing is saved before the check passes. |
| Individualization, 4.9.1 | PASS | The connection and models are per account. The peek width is set by each person and remembered. |

## Specified Behavior

- **Connection check.** «Проверить подключение» sends one test request and reads the model list. It saves the connection only when the check passes, and keeps the typed values on failure. Changing the provider refills the address and clears the models.
- **Model rows.** A model row lists the provider's models for that task. «Ввести вручную…» swaps the select for a text field focused on the model ID. An unsupported task makes the matching feature unavailable everywhere, with the same explanation as missing AI access.
- **Resize separator.** It takes focus. Left and Right change the width by 5%, and Home and End jump to 30% and 70%. Dragging updates `aria-valuenow`. The width is stored per person and device and restored on the next open.
- **Opening and closing the peek.** Opening a row focuses the peek title. Escape or close returns focus to that row's Open control. «Открыть как страницу» keeps scroll and unsaved edits. Edits in the peek save as on the page.
- **Readers.** A reader gets the same peek with no edit targets, and properties and blocks they cannot open are left out, not blanked (ADR 0027).

## Verdict

Accepted on the local artboards under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md). Baseline `12ffb46`. The reviewed version is this commit. `design:check` reported 150 artboards with zero errors and warnings, and all 239 Chromium render tests passed.

## Open Findings

[F-21](../../plans/open-findings.md) tracks the backdrop that differs between screen 12 boards. F-18 still covers relation chips that wrap in the narrower table beside the peek.

## Settings Backdrop

F-21 closed in the [screens 9 and 1 milestone](../../plans/completed/2026-12-02-screens-09-01.md). `SettingsWindow` takes `placement="top"`, which `Dialog` passes to the scrim. Every Settings board in `design/canvas/src/screen-12.js` opens the window at the same height, under the workspace heading, in one 1030 px frame. Before, the centred window showed the heading on short boards and hid it on tall ones, so KeyConnected, ModelManual and ModelUnsupported looked as if they had a different page behind them. The revoke board keeps the window in place behind the confirmation. Behaviour is unchanged, so acceptance stands.
