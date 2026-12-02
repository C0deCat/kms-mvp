# Phone Layout: Milestone Findings

## Scenario and Baseline

Phase 8 of the [phone layout plan](../../plans/completed/2026-12-02-phone-layout.md) settles the open phone findings F-22 to F-25 before the milestone sync, under [ADR 0053](../../decisions/0053-phone-layout-scope.md). The baseline is `6f83d85`, the end of Phase 7.

Boris opens an invitation link on his phone and meets any of the sign-in states the desktop already covers: an expired or declined invitation, a different signed-in address, an invitation he already accepted, the Google window still open, or no connection. Vika builds an advanced filter for the НПС table on her phone and reads every condition value in full. Vika restricts a page block to chosen members with touch-sized choices.

## Shaping

No `$impeccable` command was run. The phase carries accepted desktop states and an accepted phone pattern over without new interaction. The sign-in boards reuse the `AuthCard` composition of the five accepted phone auth boards. The filter fix follows the remedy named in F-23.

## Links and Scope

| Flow | Local boards | Coverage |
| --- | --- | --- |
| Sign-in and invitation states (F-22) | [Expired](../../../design/canvas-phone/project/DS-Auth-Phone-Expired.dc.html), [Other address](../../../design/canvas-phone/project/DS-Auth-Phone-OtherAccount.dc.html), [Already a member](../../../design/canvas-phone/project/DS-Auth-Phone-AlreadyMember.dc.html), [Declined](../../../design/canvas-phone/project/DS-Auth-Phone-Declined.dc.html), [Google window](../../../design/canvas-phone/project/DS-Auth-Phone-Pending.dc.html), [No connection](../../../design/canvas-phone/project/DS-Auth-Phone-Offline.dc.html) | Every card of the desktop [DS-Auth-States](../../../design/canvas/project/DS-Auth-States.dc.html) board now has a phone board. The failed sign-in card was already `DS-Auth-Phone-Error`. |
| Advanced filter (F-23) | [DS-Database-Phone-Filter](../../../design/canvas-phone/project/DS-Database-Phone-Filter.dc.html), and `DS-Session-Phone-ViewSettings` through the shared component | The property, the operator and the remove button share a row. The value gets a full-width row below. |
| Block access (F-25) | [DS-Page-Phone-BlockAccess](../../../design/canvas-phone/project/DS-Page-Phone-BlockAccess.dc.html) | Unchanged. The member label is the 44 px target and the checkbox inside it activates with it. |

The phase adds 6 phone boards on `screen-13`, for 514 artboards on the local canvas. KMS Catalog keeps 103 components. Only phone-scoped CSS changed: `.kms-dbpanel--sheet .kms-filterline`. No desktop board changed.

## Decisions

- The phone sign-in states keep the desktop titles, descriptions and actions. Two phone wordings differ. The Google window state says «вернитесь на вкладку с ним», because a phone browser has no window behind it. The other-address button says «Войти другим аккаунтом», because the full label ran edge to edge in the 390 px card. The Google mark on the button still names the provider. [ADR 0053](../../decisions/0053-phone-layout-scope.md)
- Actions lead to phone boards only. «К моим пространствам» and «Открыть пространство» open the phone home. «Повторить» after a lost connection returns to the invitation.

## Independent Review

A general-purpose subagent reviewed the working tree against `6f83d85` with the [review brief](../../../.agents/skills/design-iteration/references/review-brief.md). It ran `targets.mjs` and rendered screens 3, 4, 8 and 13. Verdict: accepted, with four minor findings.

| Review finding | Resolution |
| --- | --- |
| The phone other-address button drops «Google» from the desktop label. | Kept and recorded in Decisions: the full label filled the button edge to edge on the first render. |
| `GoogleButton` on the other-address and Google window boards has no link, and «Сменить аккаунт» has no target. | Known and kept. The action leaves for Google, the desktop board has the same gap, and `GoogleButton` takes no `href`. |
| In the nested filter group the property select cut «Отношение» to «Отношени». | Fixed: the property column is now `1.25fr` against `1fr` for the operator, and the value fits. |
| On `DS-Page-Phone-BlockAccess` the link «База «НПС»» under the sheet is still reachable, because the page behind the sheet is not inert. | Known since Phase 3, not caused by this change. Specified below for the release. |

## Specified Behavior

1. **Sheets.** While a bottom sheet is open, the page behind it is inert. Focus stays in the sheet and returns to the trigger when it closes.
2. **Sign-in.** «Войти другим аккаунтом» starts the Google account chooser and, after sign-in with the invited address, continues to `DS-Auth-Phone-Accept`. While the Google window is open, the button stays focusable with `aria-busy` and announces the state. After a lost connection, «Повторить» retries the same link without losing the invitation.
3. **Filter.** Removing a condition keeps the values of the other conditions. Focus moves to the next condition, or to «Добавить условие» when none is left.

## Dialogue Acceptance

`$iso-9241-dialogue-review` on the local renders, working tree after `6f83d85`.

| Status | GOST subclauses | Observation |
| --- | --- | --- |
| PASS | 4.4.1, 4.4.3, 4.8.3 | Each sign-in state names its cause and the next step: ask for a new invitation, switch the account, open the workspace, finish in the Google tab, or retry. |
| PASS | 4.5.7 | Phone sign-in states share the `AuthCard` layout and actions with the desktop states and the earlier phone boards. |
| PASS | 4.7.2, 4.7.3 | Every state offers a way forward that stays on phone boards. A lost connection keeps the invitation valid and returns to it. |
| PASS | 4.4.5, 4.3.2 | Filter values such as «Северная переправа» and properties such as «Отношение» show in full. The remove button sits on its condition's first row inside the named group «Условие N». |
| PASS | 4.7.6, 4.9.1 | Member choices in the block access sheet are 44 px labels. `targets.mjs` reports no small targets on the changed boards apart from the covered page link. |
| SPECIFIED | 4.5.8, 4.7.6, 4.8.9 | Inert background behind sheets, focus return, the Google round trip and condition removal. See Specified Behavior. |

## Verdict

**Accepted locally.** No regressions against `6f83d85`. `npm run design:check` reported 514 artboards and 103 components, with zero errors or warnings. All 640 tests in `npm run test:design` passed. Screens 3, 4, 8 and 13 and the `FilterBuilder` preview rendered without issues.

## Open Findings

- Closes [F-22](../../plans/open-findings.md), [F-23](../../plans/open-findings.md) and [F-25](../../plans/open-findings.md).
- [F-24](../../plans/open-findings.md), the selection bar with bulk actions, stays open. It changes desktop and phone record lists alike, so it needs its own iteration.
