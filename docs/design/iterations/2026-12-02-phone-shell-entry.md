# Phone Layout: Sign-in, Home and Search

## Scenario and Baseline

Phase 2 of the [phone layout plan](../../plans/completed/2026-12-02-phone-layout.md) ([ADR 0053](../../decisions/0053-phone-layout-scope.md)).

- **Борис**, a player, opens his invitation on a phone, signs in with Google and accepts. If he can no longer enter a workspace, he is told why and sees his other workspaces.
- **Вика**, the GM, opens the workspace home on her phone. She switches or creates a workspace, reaches every part of the workspace through the drawer, and adjusts her home in one column.
- At the table, Вика searches «короткий отдых» and opens the house rule. The workspace stays in view. Without AI access, or when 5etools is down, the exact matches still work.

Expected outcome: everything the desktop offers on screens 13, 1 and 7 can be done on a phone at 390 × 844. The one exception is widget width, which a single column does not need.

## Boards and Scope

- **Baseline.** Commit `a2a40e7`. No phone boards existed for screens 1, 7 and 13. The accepted desktop boards set the content and behavior: DS-Home, DS-Edit, DS-Reset, DS-Home-Switch and DS-Home-Create; DS-Search, DS-Search-NoAI and DS-Search-States; DS-Auth-SignIn, Invite, Revoked and States.
- **Boards.**

| Page | Boards |
|---|---|
| [screen-13](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#page-screen-13) | [SignIn](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Auth-Phone-SignIn), [Invite](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Auth-Phone-Invite), [Accept](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Auth-Phone-Accept), [Error](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Auth-Phone-Error), [Revoked](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Auth-Phone-Revoked) |
| [screen-01](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#page-screen-01) | [Home](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Home-Phone), [Drawer](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Home-Phone-Drawer), [Switch](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Home-Phone-Switch), [Create](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Home-Phone-Create), [Edit](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Home-Phone-Edit), [Widget](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Home-Phone-Widget), [EditMore](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Home-Phone-EditMore), [Reset](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Home-Phone-Reset) |
| [screen-07](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#page-screen-07) | [Results](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone), [Sort](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone-Sort), [NoAI](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone-NoAI), [AIFail](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone-AIFail), [Filtered](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone-Filtered), [Loading](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone-Loading), [Empty](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone-Empty), [Service](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone-Service) |

The boards are generated from `design/canvas/src/screen-13.js`, `screen-01.js` and `screen-07.js` with the new `phoneBoard()` helper in `tools/design/lib/artboard.js`. The desktop boards on these pages stay hand-made.

## Shaping

`$impeccable adapt` (web, desktop to phone) set the approach:

- One column.
- The root bar names the workspace, and that name is the workspace switcher.
- Bottom sheets replace dropdowns and dialogs.
- Tables become record cards.
- Search filters become one row that scrolls sideways.
- Hover-only affordances are gone, and touch targets are 44 px.

It also found two problems in the first renders: the database table scrolled sideways inside a widget, and the two-column pinned links cut their titles.

## Decisions

- **Root bar.** The workspace name in `MobileBar` is the switcher (`switcher`), so the phone home has no separate «Поиск в пространстве «…»» heading. The search field comes straight under the bar.
- **Search screen.** It is a nested screen titled «Поиск», with «Пространство «Пепел Вейрмута»» under the title. It keeps the workspace in view as F-01 requires.
- **Sorting.** Sorting opens a sheet with «Сначала самые подходящие», «Сначала новые» and «Сначала старые», and says that house rules stay first. Desktop specified the same lists (S-10, S-11); the phone shows them.
- **Edit mode.** The widget toolbar keeps the handle, «Ещё» and remove, but no width. «Ещё» opens a sheet: move up, move down, parameters and remove. The two default-home actions move from `EditBar` to a sheet behind its «Ещё».
- **Creating a workspace.** The create dialog becomes a full-height sheet with its actions pinned to the bottom.
- **Components.** New: `SheetActions`, the action row of a sheet, passed as its last child. New `layout="phone"` variants on `SearchField`, `SearchSummary`, `SearchFilters`, `DataTable` (a card list), `PinnedLinks` (one column), `EditBar` and `Widget`. New `MobileBar` props: `switcher` and `switcherOpen`. `MobileDrawer` takes a `SidebarFooter` child for Settings and the account. KMS Catalog has 103 components.
- **Touch targets.** `phoneBoard()` gives every phone board root the class `kms-phone`. Inside it, KMS Catalog gives buttons, chips, fields, relation chips and standalone links 44 px targets; links inside a sentence keep their size. The relation chip keeps its 22 px look and gets a transparent border, so its target is 44 px tall. In a record card this makes rows with relations taller than plain rows, which is acceptable for reliable taps.
- **Active filter.** On a phone the type filter row scrolls sideways, so `SearchFilters` brings an active filter to the start of the row. The user sees which filter hides results ([Filtered](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone-Filtered)).
- **AuthCard.** On a narrow card the account row wraps, so «Войти другим аккаунтом» moves under the name instead of cutting the address. This also changes the desktop [DS-Auth-Revoked](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Auth-Revoked), where the address «boris.kim@example.com» used to be cut. Every other desktop board on these pages renders unchanged, pixel for pixel.

## Independent Review

A general-purpose subagent reviewed the 19 boards against seven criteria (390 px width, 44 px targets, parity with desktop, the workspace in view, sheets and the drawer, data parity, general rules) and measured every control in headless Chromium. Verdict: not accepted, with three blocking findings. All were fixed, and the measurement was repeated.

| No. | Finding | Severity | Resolution |
|---|---|---|---|
| 1 | The «Ещё» button of the phone `EditBar` was 28 × 44, the close button of `AddWidgetPanel` 18 × 36, and «Вернуть» in the status line 85 × 32. | Blocking | Fixed by the `kms-phone` scope: every button is at least 44 × 44. |
| 2 | Buttons, chips and the split button chevron on home, search and sign-in were 30–40 px tall, mostly `size="sm"`. «Настроить» had an inline 36 px height. | Blocking | Fixed by the `kms-phone` scope. «Настроить» now uses the class `kms-btn--customize`, so the scope can override it; desktop renders unchanged. The phone search boards no longer pass `size="sm"`. |
| 3 | Standalone links were 20–32 px tall: record titles and relation chips in the record cards, «Все изменения», «Открыть оригинал», and the reference chips in search results. | Minor | Fixed: 44 px tall in the `kms-phone` scope. |
| 4 | DS-Home-Phone, DS-Home-Phone-Edit, DS-Auth-Phone-Accept and DS-Auth-Phone-Revoked were shorter than their content. | Blocking | Fixed: the heights were measured in the browser and written to the sources and `canvas.json`. All 21 frames now equal their content height. |
| 5 | Two states of DS-Search-States had no phone board: the AI service failure and the type filter with no results. | Minor | Fixed: [AIFail](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone-AIFail) and [Filtered](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck#artboard-DS-Search-Phone-Filtered). |
| 6 | The home search placeholder was cut at «Страницы, записи, файлы,». | Minor | Fixed: the phone placeholder is «Поиск в пространстве». |
| 7 | Desktop sign-in states have no phone boards: an expired invitation, an invitation sent to another address, already a member, declined, waiting for the Google window, and no connection. | Note | Carried over: they are the same `AuthCard` with other text, whose phone layout the five auth boards verify. Tracked as [F-22](../../plans/open-findings.md). |

After the fixes, the measurement finds no control under 44 px except links inside sentences and the radio inside a `ModeChoice` card, whose whole card is the label. `design:check` reports 215 artboards, 103 components, 0 errors and 0 warnings; all 324 render tests pass.

## Dialogue Acceptance

`$iso-9241-dialogue-review` on the working tree after the fixes, against baseline `a2a40e7`. There were no phone boards before, so the baseline is the accepted desktop dialogue of screens 1, 7 and 13. The review used the local shots of the 21 phone boards at 390 px. The canvas was not synced.

**Verdict: Accepted.** No regressions against the desktop dialogue and no material gaps.

| Scenario | Subclauses | Result |
|---|---|---|
| Sign-in and invitation | 4.3.1, 4.4.1, 4.4.3, 4.5.9, 4.8.3, 4.8.10 | PASS. The invitation says who invited, the role, the address and the deadline before sign-in; after sign-in the account shows with «Сменить аккаунт» and Accept or Decline. The Google failure names the cause and offers a retry. Revoked access says what is no longer available and lists the other workspaces. |
| Home and navigation | 4.3.2, 4.4.5, 4.5.4, 4.5.7, 4.9.6 | PASS. The bar names the workspace and is its switcher. The drawer carries the whole sidebar with Settings and the account. Widgets keep their content in one column; the table becomes record cards with labelled properties. |
| Switching and creating a workspace | 4.3.4, 4.4.4, 4.7.2, 4.8.1 | PASS. The switch sheet marks the current workspace. The create sheet keeps the name field, the template choice with «Кампания НРИ» selected, and Cancel. |
| Home edit mode | 4.4.3, 4.5.2, 4.7.4, 4.8.10, 4.9.9, 4.9.10 | PASS. «Настройка главной» states that changes save at once and only the user sees them. Removing a widget offers «Вернуть». Reordering moves to the widget sheet. Resetting asks in an alertdialog that names the consequence. Widget width is not offered, which a single column does not need. |
| Search and recovery | 4.3.1, 4.4.3, 4.5.3, 4.7.5, 4.8.3, 4.8.9 | PASS. The workspace stays under the title. Sorting, type filters, loading, no results, a filter with no results, no AI access, AI failure and 5etools unavailable each say what happened and keep the query. |

Known limits: the review ran on static boards. Keyboard and screen reader order on phone, and gestures, are specified below.

## Specified Behavior

- **P-1. Sheets.** A bottom sheet moves focus to its title, traps focus while open, and returns it to the control that opened it. Escape, the close button, a tap on the scrim and a downward swipe close it, except the reset alertdialog, which closes only by its buttons.
- **P-2. Drawer.** The drawer opens from the menu button, traps focus, closes on Escape, the scrim, a left swipe or choosing an item, and returns focus to the menu button.
- **P-3. Sorting.** Choosing an order in the sort sheet applies it at once, closes the sheet, and keeps house rules first (S-11).
- **P-4. Reordering.** In edit mode a widget moves by holding its handle and dragging, or by «Переместить выше» and «Переместить ниже» in its sheet. Each move is saved at once and announced.
- **P-5. Filters.** The filter row scrolls sideways by swipe. An active filter is brought into view when results load.
- **P-6. Returning.** The back button of the search screen returns to the screen it came from, at the same scroll position. Opening a result and coming back keeps the query, filter and sort (S-4).
- **P-7. Keyboard.** On a phone with a hardware keyboard, the search field accepts Enter to search, and the tab order follows the visual order of each screen.

## Open Findings

- [F-22](../../plans/open-findings.md): the remaining desktop sign-in states have no phone boards.
