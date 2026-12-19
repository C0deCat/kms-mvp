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

### Remaining scope and dependencies

Start with F-52, F-47 and F-48. Group typed properties with relations and rollups. Reuse typed data for import and export. Connect PDF loading before OCR and transcription before summaries. Check mobile flows against the working features. Confirm the portable format before C-52-01 and the target environments before provider and device checks.

### Case register

Each line below is a proposed objective from the supplied `kms-mvp-user-story-coverage.md`. Agree detailed checks per slice. All cases start in C.

- [ ] `C-02-01` Release · Replace fixture processing with general archive ingestion. Import an independently exported supported Notion archive and reconcile counts, file bytes and relations against its manifest.
- [x] `C-04-01` B · F-47. Inline date editing is available. An editor saves a date without opening the record and a reader sees the new value without an edit control.
- [x] `C-04-02` B · F-48. NPC disposition and tags offer reusable options. Create a choice on row A and reuse it on B. Single select replaces a value and multi-select retains both.
- [ ] `C-04-03` UI · Extend the name-only property form in records/controls.tsx with type selection and typed storage. Parameterize over the property types in US-04 and verify valid values, invalid input and automatic timestamps.
- [ ] `C-05-01` UI · Expose relation direction and target configuration. Verify a one-way link, then enable the reverse property and check both ends after removal.
- [ ] `C-05-02` UI · Add configurable rollups beyond the fixed projection in records/model.ts. Change a related value and verify the aggregate recalculates.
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
- [ ] `C-56-01` UI · discovery/search.tsx derives references from replacedBy. Project ordinary page citations separately. Cite a fragment without Replaces and verify the authorized backlink and exact destination in search.
- [ ] `C-57-01` UI · Add confirmation to reset in workspace/home.tsx. Cancel preserves the draft and confirm restores the workspace default.
- [ ] `C-57-02` UI · Add authorized publication of the default layout. A new member inherits it and an existing personal layout survives.
- [ ] `C-57-03` UI · Add widget width settings. Toggle half and full width, save and verify persistence for this member only.
- [ ] `C-59-01` Release · S09-B11. Connect server chat delivery. Use independent signed-in clients and verify authorized receipt, no delivery to a revoked audience and no private history on reconnect.

## Progress

- 2026-12-19. Matched the handoff to HEAD. Located the library write and missing note projection for F-52. The first test run reproduced the absent source in Chromium (expected 1, received 0).

- 2026-12-19. FILE-1, FILE-2 and FILE-3 passed. The C-07-01 test in [screen 3](../../../tests/e2e/screen-03.spec.ts) attaches a fresh file, links it from the library, repeats the write through the API, checks the destination as a player and restricts it. The player response loses the ID and title, the backlink text and count return to baseline and the owner retains one link. The focused Playwright run with traces (`C-07-01|F-49|S05-S5|S03-S6`) passed all 11 runs across Chromium and Firefox. F-52 is closed. The regression already covers the B objective.

- 2026-12-19. Both tests first failed at the missing edit controls. CELL-1 through CELL-3 now pass in [screen 4](../../../tests/e2e/screen-04.spec.ts). C-04-01 saves an NPC meeting as the designated editor and a session date as the owner. Escape restores the previous value and focus. C-04-02 replaces a disposition and reuses it after reload, then reuses two tags. The reader sees saved values, has no cell editor and receives 403 on write. A restricted NPC supplies no choices to the player. Screens 4 and 8 passed all 32 runs with traces in Chromium and Firefox. The catalog preview and screen 4 renders completed and 645 design tests passed. F-47 and F-48 are closed.

- 2026-12-19. [PICK-1 through PICK-3 passed](../../design/iterations/2026-12-01-record-database.md#shared-choice-picker). The browser checks found and fixed initial focus. Independent review caught an ambiguous exact match. Rechecked after both fixes. The C-04-02 regression now covers immediate saves, removal, keyboard search, shared color, pointer and keyboard moves, reload and account boundaries. All 32 screen 4 and 8 runs and 646 design tests passed.

## Current State

Branch `main`. Latest verified commit `d6796a9`. Three cases are ready for B and 23 remain in C. The desktop prototype keeps confirmed choices with visible source records, scoped by database and property. Tags use the existing string contract with a comma separator. Both local canvases have the 104-component catalog with ChoicePicker. Sync pending. The note projection checks file access before including a stored library link. The editor opens that file in the library. The external handoff remains the baseline.

## Decision Log

- 2026-12-19. The user prioritizes feature prerequisites over the existing test backlog. See [ADR 0080](../../decisions/0080-feature-prerequisites.md). The user confirmed F-52 first, followed by F-47 and F-48.

- 2026-12-19. The user confirmed the F-47 and F-48 criteria in ADR 0065 for this slice.

- 2026-12-19. The user confirmed the [shared choice picker](../../decisions/0081-shared-choice-picker.md), including color management and reordering.

## Next Step

Collect acceptance for C-04-03. Cover property creation, storage, validation and automatic timestamps. Coordinate relation and rollup configuration with C-05-01 and C-05-02.
