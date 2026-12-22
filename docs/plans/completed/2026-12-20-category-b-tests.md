# Category B tests

## Task and Acceptance

Write the 41 category B cases of the user story coverage handoff at `f972dd6` as Playwright tests. Each case checks a feature the desktop prototype already has, with the story's actor, clean fixtures and distinct accounts for permission checks. Builds on `1a671a5`. In scope: the desktop mock suite (`tests/e2e/`) and the search service suite (`tests/e2e/service/`). Out of scope: category C, phone layouts, real providers and the existing A inventory except where a B case extends an A test.

Every row below is one B case. The Source column names the story, the handoff case and the registry item. The test carries the registry ID first in its title and `US-xx` and the `B-xx-xx` case ID as Playwright annotations ([ADR 0084](../../decisions/0084-category-b-test-backlog.md)). A test that passes in Chromium and Firefox decides the row, except where the row names one browser.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| B-01-01 | A page added in a new campaign appears only in that campaign's tree after switching away, back and reloading. | US-01, S01-B1 | `S01-B1` test in screen-01, both browsers |
| B-01-02 | After reopening, a campaign workspace exposes TTRPG settings and dice and a blank workspace does not. | US-01, S01-B2, S09-B17, S12-B18 | `S01-B2` test in screen-01, both browsers |
| B-02-01 | After reload, the import report destinations open the imported child page, its file and its relation target by ID. | US-02, S02-B5, S02-B9 | `S02-B9` test in screen-02, both browsers |
| B-03-01 | Renaming the middle of three nested pages keeps the grandchild URL, ancestry, body and an unchanged sibling after reload. | US-03, S03-S3 | `S03-S3` test in screen-03, both browsers |
| B-04-01 | A property added and renamed shows as one column after reload, and row values persist. | US-04, S04-B9 | `S04-B9` test in screen-04, both browsers |
| B-05-01 | The faction link of a newly created NPC opens the faction by ID, and the NPC keeps the relation after return and reopening. | US-05, S04-B10, MVP-2 | `S04-B10` test in screen-04, both browsers |
| B-06-01 | Two views over the same rows keep their own grouping, sort and hidden properties after reload. | US-06, S04-B2 | `S04-B2` test in screen-04, both browsers |
| B-06-02 | A row edited out of a linked view's filter disappears from the plan's view and stays in the source table. | US-06, S08-B3 | `S08-B3` test in screen-08, both browsers |
| B-07-01 | A file linked to two pages lists both in the library after reload, and each opens its own page. | US-07, S05-B17 | `S05-B17` test in screen-05, both browsers |
| B-08-01 | The first and last pages open by number, one beyond the last is rejected with the last page kept, and the error clears on correction. | US-08, S06-B2 | `S06-B2` test in screen-06, both browsers |
| B-09-01 | A failed recognition shows its error. A replacement recovers and its text becomes searchable only after recognition. | US-09, S05-S2, S05-B11 | `S05-S2` test in screen-05, both browsers |
| B-10-01 | A source version changed from 2024 to 2014 persists after reload and leaves a second campaign unchanged. | US-10, S12-B18 | `S12-B18` test in screen-12, both browsers |
| B-11-01 | Tag and type filters together show their intersection, and clearing the tag keeps the type. | US-11, S07-S6 | `S07-S6` test in screen-07, both browsers |
| B-11-02 | The search field reached from the home finds a known note, opens it and returns with the query and workspace, without a seeded URL. | US-11, S07-S4 | `S07-S4` test in screen-07, both browsers |
| B-12-01 | A second paraphrase with no title overlap places the known authorized passage in the top results, above an unrelated distractor. | US-12, PW4-SC3 | `PW4-SC3` test in service/search, service suite |
| B-13-01 | Note, PDF and reference results show excerpt, source label and destination, and each destination contains the cited passage. | US-13, S07-S4, S06-B1 | `S07-S4` test in screen-07, both browsers |
| B-14-01 | A missing title gives the empty state while the reference service is available and the error state during an outage, with local results kept. | US-14, S07-S5 | `S07-S5` test in screen-07, both browsers |
| B-15-01 | A template body change affects only records created after it, also after reload and after editing the later record. | US-15, S04-B3 | `S04-B3` test in screen-04, both browsers |
| B-16-01 | Scenes, events and hooks with two attached NPCs keep their order and link destinations after reload, and a second session stays unchanged. | US-16, S08-B2 | `S08-B2` test in screen-08, both browsers |
| B-17-01 | After moving only the image of three items and reloading, the image has its new coordinates and the text and card keep theirs at the same zoom. | US-17, S09-B13 | `S09-B13` test in screen-09, both browsers |
| B-18-01 | On a shared board, granting and revoking only the restricted card's access keeps the board open and the placeholder follows card access after each refresh. | US-18, S09-B3, S09-B16 | `S09-B3` test in screen-09, both browsers |
| B-19-01 | An invited member sees a denied attachment on an allowed page, downloads it after a file-only grant and reload, and another restricted page stays denied. | US-19, S13-S2, S05-S3 | `S13-S2 S05-S3` test in screen-13, both browsers |
| B-20-01 | Restricting and then lifting one of two adjacent blocks keeps the sibling visible throughout, and the restored block appears once. | US-20, S03-S6 | `S03-S6` test in screen-03, both browsers |
| B-21-01 | 1d6, 2d20+5 and 2d6-2 rolls keep author, time, normalized expression and a total in the legal range in the history after reload. | US-21, S09-B9 | `S09-B9` parameterized test in screen-09, both browsers |
| B-22-01 | Cancelling the route choice and choosing the other route leaves no abandoned job and exactly one active processing entry. | US-22, S10-S1 | `S10-S1` test in screen-10, both browsers |
| B-23-01 | A recognition failure keeps its reason after reload, and one retry gives one completed transcript for the recording. | US-23, S10-S7 | `S10-S7` test in screen-10, both browsers |
| B-24-01 | Two differently named recaps of one recording under different pages each link the source and keep their own audiences. | US-24, S11-B4, S11-B5 | `S11-B5` test in screen-11, both browsers |
| B-26-01 | Saving a recap leaves the linked NPC unchanged. A manual NPC edit and a nested draft note persist after reload, and the recap stays unchanged. | US-26, S11-B4 | `S11-B4` test in screen-11, both browsers |
| B-27-01 | Equivalent Russian and English queries under a PDF filter reach the same document and page anchor both ways, without inaccessible results. | US-27, S07-S8, PW4-05 | `S07-S8` test in service/search, service suite |
| B-43-01 | A player granted edit access changes a shared note that the owner then sees. After a downgrade to read-only the editor is unavailable. | US-43, S03-S4 | `S03-S4` test in screen-03, both browsers |
| B-44-01 | A note shared and made private again denies its saved URL to another player while the author and owner keep access. | US-44, S03-S8 | `S03-S8` test in screen-03, both browsers |
| B-45-01 | A neutral quote leaves the original first. After Replaces and reload the same query puts the replacement first, and it opens the same original. | US-45, S03-S9, S07-S11 | `S07-S11` test in screen-07, both browsers |
| B-46-01 | Revoking a member in campaign A removes A from their switcher and search, while B stays after reload. | US-46, S13-S3 | `S13-S3` test in screen-13, both browsers |
| B-48-01 | With weights 3, 2 and 1 and random values 0.1, 0.6 and 0.95 the draw opens the first, second and third card. `weightedDraw` handles the boundaries. | US-48, S04-B5 | `S04-B5` test in screen-04, both browsers, and a unit test of `weightedDraw` |
| B-49-01 | A unique restricted marker is absent for the player and present for the owner by direct link, search payload, table and board preview, before and after a permission change. | US-49, S03-S6, MVP-6 | `S03-S6` test in screen-03, both browsers |
| B-52-01 | Two exports after creating two related records with Unicode titles contain their IDs, relation targets and titles. | US-52, S12-B6 | `S12-B6` test in screen-12, both browsers |
| B-53-01 | The AI connection status follows the account across a workspace and account switch, and no full key is rendered. | US-53, S12-B2 | `S12-B2` test in screen-12, both browsers |
| B-56-01 | A private comment on the page 181 passage is found by its author and not by a member, and opens the passage. | US-56, S06-B4 | `S06-B4` test in screen-06, both browsers |
| B-57-01 | Reordered and removed widgets persist for the member after save and reload, and another member keeps their own order. | US-57, S01-B6, F-62 | `S01-B6` test in home-layout, both browsers |
| B-57-02 | Removing and re-adding a widget and then cancelling restores the saved layout. | US-57, S01-B4, F-63 | `S01-B4` test in home-layout, both browsers |
| B-59-01 | Messages on two accessible boards stay in their own history and order, and the roll filter applies and clears on each. | US-59, S09-B4 | `S09-B4` test in screen-09, both browsers |

Constraints: tests use clean fixtures, distinct accounts in the same workspace for permissions and reopen saved items by ID. No live credentials in traces. A defect found by a case is fixed when small and local. Otherwise it gets an open finding, the test is marked `fixme` with the finding ID and the case moves to C ([ADR 0084](../../decisions/0084-category-b-test-backlog.md)). Run typecheck, lint and unit tests before each commit.

Out of scope: the 16 remaining C cases, phone flows and real integrations.

Open questions: none. The user chose all 41 cases and the defect rule on 2026-12-20.

## Progress

- 2026-12-20. Mapped all 41 cases to registry items and existing specs. Recorded ADR 0084.
- 2026-12-20. First batch, US-01 to US-16. B-01-01 to B-11-02, B-13-01 to B-16-01 and B-48-01 pass in Chromium and Firefox, with a `weightedDraw` unit test for the B-48-01 boundaries. No prototype defect found. The note path names only the direct parent, so B-03-01 walks the ancestry link by link. The attachment button downloads the file, so B-02-01 checks the persisted file by its download. B-13-01 checks the 5etools destination by URL with the external site stubbed. B-12-01 and B-27-01 are written in the service suite but not yet run: Docker Desktop, which the service database needs, is not running.

- 2026-12-20. Second batch, US-17 to US-26. B-17-01 to B-23-01 and B-26-01 pass in Chromium and Firefox. B-24-01 found that a saved recap makes «Краткое содержание» unavailable for its recording, so a second recap cannot be drafted. That is a product decision, not a small defect: F-64 records it, the test is `fixme` and the case moves to C. Records have no access of their own, so B-18-01 restricts a page card on the shared board. Boris becomes a page member only after accepting, so B-19-01 closes the second page after acceptance.
- 2026-12-20. Third batch, US-43 to US-59. B-43-01 to B-46-01, B-49-01, B-52-01, B-53-01, B-56-01 and both B-57 cases pass in Chromium and Firefox. B-45-01 found a small defect: the mock search matched a page on the text of an ordinary PDF quote, so the citing page ranked above the original it cites. An ordinary quote is already indexed on its original as a citation, so only a Replaces quote now makes the page match the passage. Named member access appears only after the member is known, so B-43-01 grants access to all members. The ready export archive stays after the first download and is assembled again on each download, so B-52-01 prepares it once and downloads it twice. B-57-02 covers the «Вернуть» undo and the Cancel that F-63 asked for.

- 2026-12-23. Docker Desktop and PostgreSQL with pgvector started. The corpus check confirmed 61 fragments. All 33 pytest checks passed with the real embedder available, including the model tests. The initial service run recorded 23 passes and three failures in 26 runs. Chromium timed out waiting for network idle on the unrelated query in B-12-01. Both browsers failed B-27-01.
- B-12-01 now waits for the service response, checks that semantic search is available and waits for the result or empty state. Both Chromium and Firefox passed two repeats each. The check still requires chronicle page 152 in the first three for the paraphrase and excludes it for the distractor.
- B-27-01 passed the owner checks on pages 231 and 152. The Russian member query returned zero results in both browsers. Read-only diagnostics on the same index confirmed [F-68](../open-findings.md). The text and ranking thresholds are unchanged. The final opt-in recheck with KMS_RECHECK_F68=1 reproduced both failures and passed both B-12-01 runs. See `test-results/service-b-final.log` and the traces in `test-results/service-b-final/`. Local evidence is in `test-results/e2e-service-report.json`, `test-results/service-b12-recheck/` and `test-results/search-pytest.xml`.

## Current State

Branch `main`. Latest verified commit `7251ab0`. All 41 cases have tests. The 39 desktop cases, including B-24-01 after the [recap work](../active/2026-12-22-recaps-as-linked-pages.md), and B-12-01 pass. B-27-01 moved to category C under F-68. It remains unaccepted.

## Decision Log

- 2026-12-23. Applied ADR 0084 to the small B-12-01 test correction and the B-27-01 service defect. The ranking policy remains governed by ADR 0079.

- 2026-12-20. Defect rule applied to B-45-01: fixed in the mock search, because ordinary quotes are cited on their original and only Replaces makes a page a house rule ([ADR 0084](../../decisions/0084-category-b-test-backlog.md)).
- 2026-12-20. Defect rule applied to B-24-01: moved to C with F-64 ([ADR 0084](../../decisions/0084-category-b-test-backlog.md)). B-19-01 runs in screen-13, which isolates Firefox for the sign-in popup; its criterion is unchanged.
- 2026-12-20. The user chose to cover all 41 B cases in one milestone and to fix only small defects, moving larger ones to C ([ADR 0084](../../decisions/0084-category-b-test-backlog.md)).

## Next Step

The category B milestone is complete. Track B-27-01 under [feature prerequisites](../active/2026-12-19-feature-prerequisites.md). To reproduce, set `$env:KMS_RECHECK_F68='1'` in PowerShell and run `npm run test:service -- --grep B-27-01`. Remove the fixme when the case passes in both browsers.
