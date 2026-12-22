# MVP feature prerequisites

## Task and Acceptance

Make the 26 feature-dependent objectives in the user story coverage handoff at `f972dd6` executable. Preserve each original ID. Move a case to B when the named feature works with the required inputs and roles and a repeatable check can exercise it. Record the evidence and remaining test work separately. Existing A and B inventories are outside this milestone.

### Agreed first slice · US-07

The GM links a file from the desktop library to a note. A player opens the same note. Use the existing picker and Backlinks component on [screens 5 and 3](../../design/screens.md). No change to access rules, layout or phone flows.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| FILE-1 | After a library link and reload, the GM and an authorized player see one source with the file name. Opening it reaches that file. Repeating the link adds no duplicate. | [US-07](../../product/user-stories.md#us-07), F-52, S05-S5, GOST 4.4.5 and 4.7.6 | Playwright S05-S5 with a fresh file and a saved page ID, reopen both and follow the link. |
| FILE-2 | An attachment alone adds no incoming source. Existing note and record sources keep their destinations and counts. | [ADR 0065](../../decisions/0065-page-database-acceptance-follow-up.md), F-49, F-52 | S05-S5 compare the same page before attachment, after attachment and after the library action. Rerun F-49. |
| FILE-3 | Restricting the file hides its title, ID, context and count contribution from the player. The owner still sees it. Linking grants no access to either object. | ADR 0031, S03-S6, [MVP-6](../../product/mvp-validation.md), GOST 4.3.4 and 4.8.1 | S03-S6 compare owner and player responses and rendered pages with a visible control in the same workspace. |

Run the focused cases with traces in Chromium and Firefox. Keep the registry IDs in test titles and US-07 and C-07-01 in metadata. The feature check covers the existing desktop prototype. Real endpoint enforcement remains C-49-01.

### Agreed second slice · US-04

Build on `d355e4c` and the [screen 4](../../design/screens.md) desktop database. Use the existing record and session writes. Exercise the NPC meeting date, disposition and tags. Defining arbitrary property types belongs to C-04-03.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| CELL-1 | An authorized editor changes a date from the table without opening a record. Cancel leaves the date intact. The saved date survives reload. | F-47, [ADR 0065](../../decisions/0065-page-database-acceptance-follow-up.md), GOST 4.3.7 and 4.7.6 | S04-B1 C-04-01 in Chromium and Firefox, check the cell and absence of a peek. |
| CELL-2 | A confirmed option is reusable in a second row of the same property after reload. Single selection replaces and multiple selection retains both choices. | F-48, [US-04](../../product/user-stories.md#us-04), GOST 4.4.1 and 4.7.6 | S04-B2 C-04-02 create, replace, reuse and reopen both rows. |
| CELL-3 | A reader sees saved values without editing controls. Only writable rows allow editing. Restricted rows do not supply choices. | S04-B4, MVP-6, GOST 4.3.4 and 4.8.1 | Both cases use separate accounts in one workspace, verify read-only cells and denied writes. |

Run screen 4 regression tests with traces, TypeScript, lint, unit and local catalog checks. Preserve existing defaults for other table consumers.

### Agreed choice picker revision

The GM edits NPC disposition and tags in the desktop table. Compare the user screenshots and working prototype at `ebd392a` with the local catalog preview and the same table in both browsers. Keep the date flow, access rules and phone boards unchanged.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| PICK-1 | One configurable picker shows removable colored values in the search line and separate chips in the table. No radio group, checkboxes or add/save footer. | User references, ADR 0081, GOST 4.3.7, 4.4.1, 4.5.7 | Inspect single and multiple renders against the supplied baseline and screen 4. |
| PICK-2 | Search filters and Enter selects or creates. Single selection persists and closes. Multiple changes persist individually and keep the list open. Escape restores focus. | ADR 0081, CELL-2, GOST 4.6.1, 4.7.6, 4.8.9 | S04-B2 C-04-02 keyboard and pointer cases, reload and reuse. |
| PICK-3 | A color menu and drag or keyboard ordering update the same property across rows after reload. Restricted sources and read-only controls stay hidden. | ADR 0081, CELL-3, GOST 4.3.4, 4.8.1, 4.9.1 | S04-B4 and S04-B2 in Chromium and Firefox. Check color, order, accounts and property isolation. |

### Agreed desktop acceptance · seven mock scenarios

Baseline `e5c39cb` on main. A GM configures records, a participant cites a PDF passage and members personalize their homes. [ADR 0082](../../decisions/0082-desktop-mock-scenarios.md) limits this slice to the desktop prototype with mock services. Phone layouts, production services, imports and other C cases stay outside this slice.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| PROP-1 | The GM creates named fields for all 13 US-04 types. The database retains each type after reload. | US-04, ADR 0004, S04-B3 | C-04-03 parameterized creation in an NPC database. |
| PROP-2 | Editable fields retain valid values, including library files and member references. | US-04, ADR 0081 | C-04-03 compare table and reopened record values. |
| PROP-3 | Invalid input explains the correction and leaves the saved value intact. | US-04, GOST 4.8.8 | C-04-03 submit malformed numbers, dates, URLs and invalid references. |
| PROP-4 | Creation time stays fixed and last edit time advances on save. Both are read-only. | US-04 | C-04-03 compare timestamps before and after editing and reopening. |
| PROP-5 | Readers cannot change schema or data. | S04-B4, S04-B8 | C-04-03 verify absent controls and denied mock writes. |
| REL-1 | The GM chooses the same or another database. Links default to one way. | US-05, Record Databases | C-05-01 check both targets after reload. |
| REL-2 | Chips show the chosen visible properties and open the linked record. | US-05, S04-B1 | C-05-01 follow the chip and return to the original view. |
| REL-3 | Enabling a reverse property mirrors the link. Unlinking clears it at both ends. | US-05 | C-05-01 inspect both records after each change and reload. |
| ROLL-1 | The GM selects a relation, a target property and an aggregation. | US-05 | C-05-02 reopen the configuration and compare results to known values. |
| ROLL-2 | A value edit or unlink recalculates the result. | US-05 | C-05-02 change one target then remove the last link. |
| REL-4 | Restricted targets supply no choices, chip details or aggregate contributions. | MVP-6, S04-B4 | C-05-01 and C-05-02 compare GM and player responses and rendered values. |
| CITE-1 | A quote with no role adds its page to the matching PDF passage in search without promoting it as a house rule. | US-56, S03-S9 | C-56-01 paste a fresh quote, reload and compare with a Replaces control. |
| CITE-2 | The backlink opens the citing page at the quote. The quote opens the exact PDF passage. | PDF Fragments, S07-S4 | C-56-01 distinguish two passages on the same page and check Back. |
| CITE-3 | A restricted citation leaves no title, identifier, placeholder or count for the player. | S03-S6, S07-S11 | C-56-01 restrict the page and compare both accounts with an accessible control. |
| HOME-1 | Reset explains the loss and focuses Cancel. Cancel or Escape preserves the draft and returns focus. | ADR 0016, ADR 0020, DS-Reset | C-57-01 cancel with pointer and keyboard after reordering. |
| HOME-2 | Confirmation restores the current workspace default including widths for this member only. | US-57, DS-Reset | C-57-01 compare with a published layout and a second account. |
| HOME-3 | Only authorized editors can publish the current layout from edit mode. | ADR 0016, DS-Edit | C-57-02 verify editor success and denied player write. |
| HOME-4 | A new member inherits the published layout. An existing personal layout survives publication. | US-57 | C-57-02 compare new and returning accounts after reload. |
| HOME-5 | Each widget offers half and full width in its actions menu and keeps its content during editing. | ADR 0020, DS-Edit | C-57-03 switch both ways by keyboard and pointer and measure widths. |
| HOME-6 | Done saves the chosen width for only that member and workspace. | US-57 | C-57-03 reload, switch workspace and compare another member. |
| REG-1 | Existing date and choice editors retain their saved values and keyboard behavior. | CELL-1, CELL-2, PICK-1 through PICK-3 | Rerun C-04-01 and C-04-02. |
| REG-2 | Search retains query, filters, scroll and focus on return. | S07-S4 | Rerun S07-S4 with citation navigation. |
| REG-3 | Switching workspaces restores the correct home. | S01-B1 | Rerun S01-B1 with different layouts. |

Use the existing campaign fixtures with additional distinct fields, two PDF passages and a fresh member to isolate new assertions. Run Playwright with traces in Chromium and Firefox. Keep registry IDs in titles and case IDs in test metadata. Check role boundaries in mock responses as well as the UI. Review paired baseline and changed captures with matching roles and data. Run typecheck, lint, unit and applicable catalog checks.

Dialogue review coverage from the ISO 9241 checklist follows. Compare the same data before and after each action and retain keyboard traces.

- PROP-1 through PROP-5 and REG-1 cover 4.3.1–5, 4.3.7, 4.4.1–6, 4.5.1–2, 4.5.4–9, 4.7.1–2, 4.7.6, 4.8.1–4, 4.8.8–9 and 4.9.4. Inspect field labels, formats, defaults, focus, saved feedback and correction without losing input.
- REL-1 through REL-4 and ROLL-1 through ROLL-2 cover 4.6.1–7, 4.7.4 and 4.7.8. Check that labels and examples explain direction and computation, that changes can be explored and reversed, and that source records remain reachable.
- CITE-1 through CITE-3 and REG-2 cover 4.3.6, 4.5.3 and 4.7.3. Compare the source excerpt and test the existing slow search notice and return path.
- HOME-1 through HOME-6 and REG-3 cover 4.7.7, 4.8.10, 4.9.1–2 and 4.9.6–10. Compare keyboard and pointer use, warning text and persistence at both widths.
- Excluded are 4.7.5 (no bulk operation), 4.8.5–7 (no automatic corrections, deferred repairs or diagnostic reports) and 4.9.3 and 4.9.5 (no adjustable help levels or paced animation).

The user approved the criteria and [ADR 0083](../../decisions/0083-rollups-and-home-reset.md). Verify each applicable aggregation against known values and reload immediately after confirming reset.

### Remaining scope and dependencies

Start with F-52, F-47 and F-48. Group typed properties with relations and rollups. Reuse typed data for import and export. Connect PDF loading before OCR and transcription before summaries. Check mobile flows against the working features. Confirm the portable format before C-52-01 and the target environments before provider and device checks.

### Case register

Each line below is a proposed objective from the supplied `kms-mvp-user-story-coverage.md`. Agree detailed checks per slice. All cases start in C.

- [ ] `C-02-01` Release · Replace fixture processing with general archive ingestion. Import an independently exported supported Notion archive and reconcile counts, file bytes and relations against its manifest.
- [x] `C-04-01` B · F-47. Inline date editing is available. An editor saves a date without opening the record and a reader sees the new value without an edit control.
- [x] `C-04-02` B · F-48. NPC disposition and tags offer reusable options. Create a choice on row A and reuse it on B. Single select replaces a value and multi-select retains both.
- [x] `C-04-03` B · S04-B9. Typed properties cover all 13 US-04 types with validation and automatic timestamps.
- [x] `C-05-01` B · S04-B10. Relations choose a target database, default to one way and mirror on request.
- [x] `C-05-02` B · S04-B11. Configurable rollups recalculate on edits and unlinking and skip restricted targets.
- [x] `C-07-01` B · F-52. The prototype projects incoming file links in page backlinks. A library link adds one authorized source, an outgoing attachment alone adds none, and a restricted file stays hidden.
- [ ] `C-08-01` Release · Connect arbitrary uploaded PDF bytes to the viewer. Upload a new two-page PDF without an outline and verify both unique page markers and unavailable contents.
- [ ] `C-09-01` Release · Connect a real OCR engine and index its output. Use fresh image-only RU and EN PDFs with known names and numbers. Verify text order, page and search hit.
- [ ] `C-10-01` Integration · Feed saved source versions from mocks/settings.ts into retrieval. Index two editions with different wording and verify only the selected edition supplies the rule after switching.
- [ ] `C-14-01` Integration · Connect a controlled 5etools endpoint. Compare returned title, book, version and destination with the endpoint fixture and verify recovery after a real timeout.
- [ ] `C-22-01` Release · S10-B2. Install, detect and pair a real helper on a supported host. Transcribe a known clip locally and verify its unique phrase without a server audio upload.
- [ ] `C-22-02` Release · Connect server transcription. Submit the same clip and verify a real job identifier and transcript tied to the recording.
- [ ] `C-24-01` Release · Connect a summary provider. Submit a corrected transcript with a unique fact, verify the provider input includes the correction and the saved draft retains the reviewed edits.
- [ ] `C-25-01` UI · Build responsive page and table editing. On a touch viewport edit a note, restrict a block and update a card. Reload and check both roles with no horizontal page overflow.
- [ ] `C-25-02` UI · Adapt file picker, PDF selection and transcript editor. Upload and link a file, copy a fragment reference and save a correction using touch.
- [ ] `C-25-03` UI · Implement read-only mobile boards with chat. Pan, open a card and roll dice while editing tools remain unavailable.
- [ ] `C-25-04` UI · Implement phone-specific availability states. Verify local processing explains its limitation, server processing remains accessible and desktop-only import cannot start.
- [ ] `C-49-01` Release · Enforce authorization on the actual material endpoints and summary pipeline. Verify denied text never reaches a player response or unauthorized model input. Use synthetic markers and a controlled provider.
- [ ] `C-52-01` UI · Extend the archive projection and download schema beyond page IDs and titles in mocks/settings.ts. Export a nested page with a distinctive paragraph and a typed record. Verify authorized content, hierarchy and fields survive. Confirm the portable format before implementation.
- [ ] `C-53-01` Release · S12-B9. Connect a controlled provider and server secret storage. Use a synthetic key, check authorized writes, reject unauthorized changes and inspect logs, screenshots and exports for the marker. Check platform-specific installer separately with US-22.
- [x] `C-56-01` B · S07-B1. Ordinary PDF quotes cite their passage in search with exact return paths.
- [x] `C-57-01` B · S01-B4. Reset asks for confirmation and saves the workspace default immediately.
- [x] `C-57-02` B · S01-B5. Authorized editors publish the default home for new members.
- [x] `C-57-03` B · S01-B6. Half and full widget widths persist per member and workspace.
- [ ] `C-59-01` Release · S09-B11. Connect server chat delivery. Use independent signed-in clients and verify authorized receipt, no delivery to a revoked audience and no private history on reconnect.

### Additional case from category B

- [ ] `B-27-01` Integration. [F-68](../open-findings.md) tracks the missing Russian result for a member with a smaller readable corpus. Keep the original case ID and the access checks from the [B plan](../completed/2026-12-20-category-b-tests.md).

## Progress

- 2026-12-23. B-27-01 moved to C under ADR 0084. The original 26-case register is unchanged.

- 2026-12-19. Drafted acceptance for seven desktop cases against `e5c39cb`. The prototype changes only the draft on reset. DS-Reset warns that the action cannot be undone. The user confirmed immediate persistence and all ten aggregation modes.

- 2026-12-19. Matched the handoff to HEAD. Located the library write and missing note projection for F-52. The first test run reproduced the absent source in Chromium (expected 1, received 0).

- 2026-12-19. FILE-1, FILE-2 and FILE-3 passed. The C-07-01 test in [screen 3](../../../tests/e2e/screen-03.spec.ts) attaches a fresh file, links it from the library, repeats the write through the API, checks the destination as a player and restricts it. The player response loses the ID and title, the backlink text and count return to baseline and the owner retains one link. The focused Playwright run with traces (`C-07-01|F-49|S05-S5|S03-S6`) passed all 11 runs across Chromium and Firefox. F-52 is closed. The regression already covers the B objective.

- 2026-12-19. Both tests first failed at the missing edit controls. CELL-1 through CELL-3 now pass in [screen 4](../../../tests/e2e/screen-04.spec.ts). C-04-01 saves an NPC meeting as the designated editor and a session date as the owner. Escape restores the previous value and focus. C-04-02 replaces a disposition and reuses it after reload, then reuses two tags. The reader sees saved values, has no cell editor and receives 403 on write. A restricted NPC supplies no choices to the player. Screens 4 and 8 passed all 32 runs with traces in Chromium and Firefox. The catalog preview and screen 4 renders completed and 645 design tests passed. F-47 and F-48 are closed.

- 2026-12-19. [PICK-1 through PICK-3 passed](../../design/iterations/2026-12-01-record-database.md#shared-choice-picker). The browser checks found and fixed initial focus. Independent review caught an ambiguous exact match. Rechecked after both fixes. The C-04-02 regression now covers immediate saves, removal, keyboard search, shared color, pointer and keyboard moves, reload and account boundaries. All 32 screen 4 and 8 runs and 646 design tests passed.

- 2026-12-19. All seven desktop cases passed and are ready for B. The first independent review returned five blocking findings: missing typed results, raw UTC timestamps, no Replaces control and query-dependent citations in C-56-01, and no workspace switch in C-57-03. All five were fixed and the second review accepted the slice. Created and edited times now show local time. Every quote inside a found passage now cites it. The widget grip reports its move mode. The full Playwright run with traces in Chromium and Firefox, 646 design tests, typecheck, lint, unit tests and the catalog check passed. Acceptance is recorded for [records](../../design/iterations/2026-12-01-record-database.md#typed-properties-relations-and-rollups), [search](../../design/iterations/2026-12-01-workspace-search.md#ordinary-citations-in-search) and the [home](../../design/iterations/2026-12-02-workspace-home.md#default-home-publication-reset-and-widget-widths). F-62 and F-63 record the untested drag reordering and widget undo. The matrix check found that `956ff5c` had dropped the S01-B3, S04-B8 and S07-S12 registry rows; they are restored.

## Current State

Branch `main`. Latest verified commit `7251ab0`. Ten original cases are ready for B. The 16 remaining original cases and B-27-01 bring the open C total to 17. The desktop prototype keeps confirmed choices with visible source records, scoped by database and property. Tags use the existing string contract with a comma separator. Both local canvases have the 104-component catalog with ChoicePicker. Sync pending. The note projection checks file access before including a stored library link. The editor opens that file in the library. The external handoff remains the baseline.

## Decision Log

- 2026-12-19. The user approved type-specific rollups and immediate reset persistence in ADR 0083.

- 2026-12-19. The user selected seven desktop cases for mock-based Playwright checks in [ADR 0082](../../decisions/0082-desktop-mock-scenarios.md).

- 2026-12-19. The user prioritizes feature prerequisites over the existing test backlog. See [ADR 0080](../../decisions/0080-feature-prerequisites.md). The user confirmed F-52 first, followed by F-47 and F-48.

- 2026-12-19. The user confirmed the F-47 and F-48 criteria in ADR 0065 for this slice.

- 2026-12-19. The user confirmed the [shared choice picker](../../decisions/0081-shared-choice-picker.md), including color management and reordering.

## Next Step

Close F-62 with automated checks, then agree the next slice from the remaining C cases with the user. Integration and release cases need their providers and target environments confirmed first. Sync Claude Design at the milestone end.
