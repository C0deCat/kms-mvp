# Workspace Home: Switching, Creating and Empty Homes

## Scenario and Baseline

Vika runs several workspaces. She switches from «Пепел Вейрмута» to a blank workspace, then creates a new campaign workspace from the TTRPG template and lands on its default home. Boris accepts an invitation and sees his first home in «Пепел Вейрмута». The baseline is `4c4c131`, the accepted home, edit mode, account menu, reset dialog and widget states recorded in the [KMS Catalog record](2026-12-01-kms-catalog-design-system.md#home-states-on-components). This iteration is part of the [screens 9 and 1 milestone](../../plans/completed/2026-12-02-screens-09-01.md) ([ADR 0047](../../decisions/0047-screens-09-01-milestone.md)).

## Links and Scope

[Screen 1 · Workspace Home](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-01) gains seven boards generated from `design/canvas/src/screen-01.js`. The five hand-made boards stay as they are, apart from the renamed GM screen and the database name.

| Scenario | Artboards |
| --- | --- |
| Switch the workspace | [Switcher open](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home-Switch), [blank workspace](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home-Blank) |
| Create a workspace | [Name and template](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home-Create), [creating](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home-Creating), [error](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home-CreateError), [new home from the template](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home-New) |
| A new member's first home | [Invitation accepted on screen 13](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Auth-Invite), [first home](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home-Member) |

## Shaping

- `$impeccable critique` ran on the first build of the seven boards, in this context rather than with two subagents (a degraded run). The independent review below is the separate assessment. The detector flagged only the warm ground. That is the confirmed Style A palette ([ADR 0015](../../decisions/0015-confirm-style-a.md)), so the flag is a known false positive.
- The critique removed the close and «Создаём…» buttons from the creating state, since they did nothing, and said that the new home opens when creation finishes. It also reworded the member notice so it names personal notes ([ADR 0028](../../decisions/0028-workspace-owner-sees-all.md)).

## Decisions

- The switcher's menu is the new `WorkspaceMenu`, hung under `WorkspaceHeading` with `expanded`. It lists the person's workspaces with role and state, checks the current one, and ends with «Создать пространство».
- Creating a workspace reuses `Dialog`, `Field`, `ModeChoice` (the template cards) and `TaskProgress`. The TTRPG template is a module contribution ([ADR 0005](../../decisions/0005-core-and-modules.md)). The new workspace opens on its default home with a dismissible confirmation and «Пригласить участников».
- A blank workspace shows a start panel with a page, a database, files and the Notion import (screen 2). Like the empty home tile, the panel is markup built from tokens and Catalog buttons.
- A member's first home is the workspace default ([ADR 0016](../../decisions/0016-default-home-and-reset.md)), with a dismissible welcome. `Notice` takes `dismissible`.
- The GM screen on the home is the session's board «Сессия 14 · экран мастера» ([ADR 0048](../../decisions/0048-gm-screen-board-per-session.md)). `Ширма мастера` joins the glossary's Avoid column, and the style rounds are archived pages.

## Independent Review

A general-purpose subagent reviewed all 12 boards against `4c4c131` with the [review brief](../../../.agents/skills/design-iteration/references/review-brief.md) and accepted them with seven minor findings:

1. DS-Edit and DS-Reset rendered taller than their 1720 px frames. This was not new. Fixed: both frames are 1900 px.
2. «Экран мастера» pointed to `#artboard-DS-Board-Gm`, which screen 9 creates. Kept: the link resolves when screen 9 lands in this milestone. The widget's shorter label stands next to the session header's «Открыть экран мастера».
3. «Книжный клуб» in the menu led nowhere. Fixed: the menu lists the two workspaces that have boards.
4. The generated background home is shorter than DS-Home. Kept: it is a reduced backdrop behind the menu and the dialog.
5. One database had two names, «NPC» and «НПС». Fixed: the home and page boards say «НПС», the name in the sidebar. Call numbers keep «NPC 017».
6. The creating state cannot be cancelled. Kept, with the reason specified below.
7. The member intro repeated the welcome, and neither banner could be dismissed. Fixed: the standard intro line, and `dismissible` banners.

## Dialogue Acceptance

| Principle | Status | Evidence |
| --- | --- | --- |
| Suitability, 4.3.1–4.3.4 | PASS | Switching is one step from the heading the home already shows. Creating asks only for a name and a starting point. The template home is ready to use. |
| Self-descriptiveness, 4.4.1–4.4.3 | PASS | The menu shows each role and the current workspace. Template cards say what they create. The creating state says what is happening and what follows. |
| Expectations, 4.5.1, 4.5.7, 4.5.8 | PASS | The menu, dialog and home reuse the components of screens 1, 10 and 12. One database name is used throughout. |
| Learning, 4.6.2, 4.6.4 | PASS | The empty widgets and the blank workspace's start panel say what will appear and how to begin. |
| Control, 4.7.2, 4.7.6 | PASS / SPECIFIED | «Отмена» closes the form and the error state, and Escape closes the menu. The creating step cannot be cancelled. |
| Error tolerance, 4.8.1, 4.8.3, 4.8.9 | PASS | A failed create keeps the name and template, with «Повторить». |
| Individualization, 4.9.1 | PASS | The member's home hides the GM screen and counts a hidden link. Welcome and confirmation banners can be dismissed. |

## Specified Behavior

- **The switcher.** The heading button opens the menu with focus on the current workspace. ↑ and ↓ move through the items and Enter switches. Escape and a click outside close the menu and return focus to the button. Switching loads the other workspace's home, sidebar and search scope.
- **Creating.** «Создать пространство» is available once the name is not empty. After it is pressed, the dialog cannot be closed until the server answers, because a half-created workspace would be left behind. Success opens the new home with focus on the heading. A failure returns to the form with what was entered.
- **Banners.** The confirmation and the welcome show once. Closing them is remembered for this member in this workspace.

## Verdict

Accepted on the local artboards under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md). Baseline `4c4c131`. The reviewed version is this commit. `design:check` reported 157 artboards and 89 components with zero errors and warnings, and all 247 render tests passed.

## Open Findings

None new. The «Экран мастера» link resolves with screen 9 in this milestone.

## Prototype Acceptance

**Verdict** Accepted for the desktop prototype. Reviewed implementation and [matrix](../../prototype/acceptance-matrix.md) at `42d21ff` against the accepted home artboards and the three specified behaviors above. The Chromium walkthrough included the owner home, switcher, creation form and error, new template home, and member welcome. The Vite preview confirmed that members see counts for materials they can access.

| Registry item | Status | Observation |
| --- | --- | --- |
| S01-B1 | PASS | The switcher focuses the current workspace. Arrow keys move, Enter switches, and Escape or an outside click closes and restores focus. The home, sidebar, and search scope follow the new workspace. |
| S01-B2 | PASS | A whitespace-only name keeps submission disabled. The dialog stays open while the request is pending. Failure retains the name and template, and retry opens the new home and focuses its heading. |
| S01-B3 | PASS | Welcome and confirmation dismissals persist by member and workspace, including when the person reloads immediately after closing a banner. |

The review checked suitability, self-descriptiveness, expectations, learning, control, error tolerance, and individualization for these scenarios. The browser checks caught two regressions during implementation. The account button now uses the visible account name, and banner dismissal is recorded locally before the mock request completes. The final run passed the affected cases and the accessibility checks. Phase 3 expands the search handoff into screen 7.

## Phase 8 evidence (P8D-1)

The criteria are P8D-1 of the [Phase 8 acceptance record](../../plans/completed/2026-12-02-prototype.md#phase-8-acceptance). The 1440 px captures are in `test-results/phase-8-evidence/`, and the board renders in `design/.shots/canvas/`. Every test for this screen carries `@firefox` and passes in Chromium and Firefox.

The comparison pairs `DS-Home` with `s01-home.png`, the switcher board with `s01-switch.png`, and the create dialog boards with `s01-create.png`, `s01-creating.png` and `s01-create-error.png`. It found differences in the established home, now fixed: the session card lacked two players and the NPC row, recent materials lacked the PDF fragment and the recording, the NPC table had fewer columns and rows, the chronicle preview was cut short, the pins were in another order, and widgets lacked their subtitles. The switcher now marks an empty workspace «пустое», as the board does, through an `empty` flag on the workspace summary. Intended differences: the home has no «Все изменения» link and no NPC view tools or footer, because those belong to the database screen.

| Registry item | Status | Observation |
| --- | --- | --- |
| S01-B1 | PASS | The switcher opens on the current workspace; arrows and Enter switch, Escape and an outside click return focus. Pointer and keyboard paths, Chromium and Firefox. |
| S01-B2 | PASS | Creation is enabled for a non-empty name, cannot close while the server works, focuses the new heading, and offers «Повторить» after an error. Chromium and Firefox. |
| S01-B3 | PASS | The banners show once and remember dismissal per member and workspace. Chromium and Firefox. |

Dialogue acceptance against GOST R ISO 9241-110-2016: 4.4.3, 4.5.4, 4.7.6, 4.8.1 and 4.9.1 PASS. No regressions against the accepted artboards.

**Verdict: Accepted** for screen 1 in both browsers.

## Prototype follow-up: sidebar footer (F-59)

The user noticed on 2026-12-07 a double divider above «Настройки». The workspace sidebar passed a `SidebarFooter` into `Sidebar`'s `footer`, which already wraps it in `.kms-sidebar__footer`, so two borders and two paddings stacked. The criteria are the F-59 row of the [follow-up plan](../../plans/completed/2026-12-07-prototype-review-follow-up.md#task-and-acceptance). The sidebar now passes the footer contents, as the boards show: one footer, one divider. `f59.spec.ts` passes in Chromium and Firefox, and the preview shows the single divider.

Dialogue acceptance against GOST R ISO 9241-110-2016: 4.4.5 PASS. No regressions against the accepted artboards.

**Verdict: Accepted** for F-59.

## Default home publication, reset and widget widths

**Scenario and baseline.** A member personalizes their home and resets it to the workspace default, and an editor publishes the current layout as that default. Baseline `e5c39cb`. Criteria HOME-1 to HOME-6 and REG-3 are in the [acceptance record](../../plans/active/2026-12-19-feature-prerequisites.md#agreed-desktop-acceptance--seven-mock-scenarios), with [ADR 0083](../../decisions/0083-rollups-and-home-reset.md) for immediate reset. The changed surfaces are the edit bar, the reset dialog, and the interactive `Widget` and `WidgetActionsMenu` in the catalog.

### Shaping

No `$impeccable` command was run. The reset dialog, edit bar and widget actions menu follow the accepted DS-Edit and DS-Reset boards.

### Independent review

A separate reviewer first returned Not accepted with five blocking findings: missing typed results, raw UTC timestamps in the created and edited cells, no Replaces control in C-56-01, citations that depended on the query term inside one passage, and a C-57-03 check that never switched workspace. All five were fixed and the reviewer accepted the slice on the second pass. The minor findings were addressed in the same change: a URL correction checked in the interface, the reader's missing schema controls, return and reload checks for links, the reset warning text, a second member after reset, `aria-pressed` and a live announcement on the widget grip, and the widget options entry kept visible but unavailable. Two untested interactions stay open as F-62 and F-63.

### Specified behavior and dialogue acceptance

| Registry item | Status | Observation |
| --- | --- | --- |
| S01-B4 | PASS | C-57-01 opens reset with Cancel focused and the warning that the change cannot be undone. Escape and Cancel keep the reordered draft and return focus to the reset button. Confirmation restores the workspace default, including widths, immediately and after reload, and another member's home is unchanged (HOME-1, HOME-2). Chromium and Firefox. |
| S01-B5 | PASS | C-57-02 hides publication from a member and returns 403 to their write. The owner publishes from edit mode, a new member inherits the layout, and the member's personal layout survives until they reset (HOME-3, HOME-4). Chromium and Firefox. |
| S01-B6 | PASS | C-57-03 switches width by keyboard and pointer, keeps widget content while editing, saves on Done, and keeps the width for this member and workspace only, after reload, in another workspace and for another member (HOME-5, HOME-6). Chromium and Firefox. |
| S01-B1 | PASS | REG-3. Switching workspaces restores each home in the full run. |

Dialogue acceptance against GOST R ISO 9241-110-2016: 4.7.7, 4.8.10, 4.9.1, 4.9.2 and 4.9.6–4.9.10 PASS. No regressions against the accepted home boards.

**Verdict: Accepted** for the desktop prototype in both browsers. Open findings: [F-62 and F-63](../../plans/open-findings.md) cover drag reordering, the grip move mode and undo after removing a widget, which are implemented but have no automated check.
