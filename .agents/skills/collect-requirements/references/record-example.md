# Example Acceptance Record

A compact record for a hypothetical slice: returning from a search result to the search. It shows the parts and the kinds of sources, not the full Search acceptance. Paths are relative to a plan in `docs/plans/active/`.

```markdown
## Task and Acceptance

The workspace owner opens a rule passage from Workspace Search and returns to the same results.
In scope: the return path from the PDF reader to search on desktop. Out of scope: phone
layouts and reference service entries. Builds on the Phase 3 search route at commit `abc1234`.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| SR-1 | «← К результатам» and browser Back restore the query, filters, expansion and scroll, and focus the action that opened the passage. | [S07-S4](../../prototype/specified-behaviors.md), GOST 4.7.3 and 4.8.9 via `$iso-9241-dialogue-review` | `S07-S4` Playwright tests in Chromium and Firefox, with a trace |
| SR-2 | The return link and the opened passage match the approved boards in copy, position and component. | [Search boards](../../../design/canvas/project/DS-Search.dc.html), [ADR 0061](../../decisions/0061-prototype-phase-design-acceptance.md) | Paired captures of board and prototype at 1440 px |
| SR-3 | The return keeps working after 29 minutes and starts a fresh search after 31. | [S07-S4](../../prototype/specified-behaviors.md), user, 2026-12-06 | Playwright test with the mocked clock |

Constraints: tests come first and carry the registry ID in their titles; no edits to the vendored `$impeccable`; a local commit per milestone.

Recommendations (not acceptance criteria): `$impeccable` critique suggested a subtle highlight on the restored result. Shown to the user, not adopted.

Open questions: none. Q1 (keep the restore window at 30 minutes or follow the session) was decided by the user on 2026-12-06 and became SR-3.
```

The Decision Log of the same plan then records later changes:

```markdown
- 2026-12-07. Missed obligation. The approved board also shows the result count after return (GOST 4.4.3).
  Added SR-4 with its source, reran the return scenario, and told the user.
- 2026-12-07. Defect against SR-1 in Firefox: focus went to the page heading. Fixed and rechecked, trace linked.
```
