# Session Plan

## Scenario and Baseline

Vika prepares Session 14 from the Sessions database, reuses an existing NPC card and a filtered view, and later has a named place to attach the session recording. Boris reads the shared plan. The first screen 8 iteration uses `e3a3e28` as the baseline for record navigation and the existing recording steps from screen 10.

## Shaping

- `$impeccable shape` used the approved brief and project context. The plan keeps properties above a one-column body, the recording link near the start of that body, and the GM screen entry in the page header.
- `clarify` separates the NPC picker, linked view setup, and recording creation. The empty plan keeps the four section headings so the GM can start without rebuilding the outline.

## Links and Scope

[Screen 8 · Session Plan](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-08) has 15 artboards.

| Scenario | Artboards |
| --- | --- |
| Open and expand a session record | [Sessions table](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Database), [peek](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Peek), [plan](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Plan) |
| Create a session from the template | [Template menu](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Templates), [empty Session 15](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Empty) |
| Add an existing card | [Insert menu](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Insert), [picker](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Picker), [no results](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-PickerEmpty), [card added](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-CardAdded) |
| Embed the NPCs for Session 14 | [Insert view](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-ViewInsert), [source and filter](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-ViewSettings), [embedded on the plan](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Plan) |
| Follow the recording link and create a file | [Session 14 prompt](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Recording), [Session 15 prompt](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-RecordingNext), [chosen-file step on screen 10](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-Start), [resolved link](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-RecordingLinked) |
| Read the shared plan and enter the GM screen | [Player view](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Player), [GM entry](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Session-Plan) |

## Decisions

[ADR 0044](../../decisions/0044-session-plan-catalog.md) records the reusable Catalog dialogue. [ADR 0038](../../decisions/0038-recordings-are-files-linked-from-template.md) governs the file name and unresolved link. [ADR 0027](../../decisions/0027-note-page-editor-and-restricted-blocks.md) governs in-place editing and hidden blocks. [ADR 0041](../../decisions/0041-screens-04-08-12-milestone.md) puts the GM screen destination in screen 9.

## Independent Review

A separate reviewer checked the local artboards against `e3a3e28` and the adjacent screen 4 and screen 10 transitions. The first review found a missing destination on the screen 10 unresolved link and a missing recording-to-plan backlink. It also noted that the illustrated route did not match the resolved file and that linked-view setup lost surrounding blocks. The new links connect both directions, the Session 14 prompt shows the server route, and view setup retains the plan. The reviewer accepted the corrected renders.

## Dialogue Acceptance

| Principle | Status | Evidence |
| --- | --- | --- |
| Suitability, 4.3.1–4.3.4 | PASS | The record holds properties, scenes, NPCs, events and hooks. The existing-card result and the linked table support distinct preparation tasks. |
| Self-descriptiveness, 4.4.1 and 4.4.3 | PASS | The picker names its purpose, has a no-results state, and leaves the source visible on a card. Unresolved and resolved audio links are visually distinct. |
| Expectations, 4.5.1, 4.5.7 and 4.5.8 | PASS / SPECIFIED | The Sessions table uses the same peek and record patterns as screen 4. The recording creation title inherits the correct session name. |
| Learning, 4.6.2 and 4.6.4 | PASS | New plans show an editable outline. The linked view identifies its source and session filter. |
| Control, 4.7.2 and 4.7.6 | PASS / SPECIFIED | Cancel is visible in recording and view setup. Focus handling and return behavior are specified below. |
| Error tolerance, 4.8.1 and 4.8.3 | PASS / SPECIFIED | No matching cards prompts correction. Recording creation is unavailable until a file is chosen. The release handles duplicate names and preserves entered data. |
| Individualization, 4.9.1 | PASS | The player view includes shared narrative and allowed record data. GM-only controls, blocks and private recording links are absent from that view. |

## Specified Behavior

- Enter on a Sessions row to open its peek. Expand the same record; close or go back to the originating row. Starting from the template copies the outline, gives the session a new ID, and substitutes its name in the missing recording link.
- The slash menu opens at the active block. Selecting the card type opens the record picker and moves focus to search. Arrow keys and Enter select a visible record. Escape closes one level and returns focus to the editor. The resulting card references the record by ID, so edits to the original are reflected on the plan.
- Configure a linked view with the source database and this session's record ID. Independent filters apply to the embed. Applying or cancelling the setup preserves the surrounding plan blocks. Add or edit operations affect the source only for authorized members. Recompute visible rows, links, and counts for the reader, and omit an inaccessible source and restricted blocks without a trace.
- Opening the dashed link offers to create a recording named after the link. Cancel restores focus to the still-unresolved link. A successful create resolves it to the file and the recording lists the session under «Связанные страницы». The server example resolves to the uploaded file. The local route keeps the audio on this computer and resolves to the recording with only its transcript available in KMS. Reuse the selected-file, route validation, and retry behavior from the [audio iteration](2026-12-01-audio-processing.md#specified-behavior). If the name already exists, ask whether to link the existing authorized file.
- The private GM screen action is available to the GM. Its target, permissions and return path are accepted on screen 9: «Открыть экран мастера» and the template link «Экран мастера: …» open the session's board, or create it when it is missing. «К плану» returns to the plan ([GM screen iteration](2026-12-02-gm-screen-board.md#specified-behavior)).

## Verdict

Accepted on the local artboards under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md), through the designed GM-screen entry point. Baseline `e3a3e28`. The reviewed version is the screen 8 milestone snapshot in this commit. The workbench found zero errors and warnings, and all 230 Chromium render tests passed.

## Open Findings

F-20 tracks the destination and return from «Открыть экран мастера». See [open findings](../../plans/open-findings.md).

## Prototype Acceptance

**Original Phase 4 verdict** Accepted for the desktop preparation dialogue. Reviewed implementation `1238599` against the Sessions table, peek, template, card picker, linked-view settings, and player artboards in this record. The previous prototype baseline is `cf8265b`. The [acceptance matrix](../../prototype/acceptance-matrix.md) indexes the Chromium traces.

| Registry item | Status | Observation |
| --- | --- | --- |
| S08-B1 | PASS | Enter opens the selected session beside the table. Close and the return from the expanded page restore focus to the originating row. The template gives a new record its own ID, a four-part outline, and a matching recording link name. |
| S08-B2 | PASS | The slash menu hands focus to record search. Escape returns one level, arrows and Enter choose an authorized record, and editing the source name updates its card. |
| S08-B3 | PASS | Apply and Cancel preserve the surrounding session content. The linked view selects the session's rows, including records created from the view. Data and actions respect the reader's access, with inaccessible sources absent and visible row counts and call numbers computed from the projection. |
| S08-B4 | SPECIFIED | Phase 6 verifies recording creation and resolution from the named link. |
| S08-B5 | SPECIFIED | Phase 7 verifies entry to and return from the GM board. |

The visual review found a first-load layout issue in the side peek and a default creation control visible to readers. The corrected Chromium run checks the peek's position beside the table and the absence of reader creation and edit controls. Phase 5 covers the shared editable and resizable record peek.

### Phase 4 reacceptance

**Repeat-review verdict — Changes Required (2026-12-04).** Reviewed app implementation `fbb8758` against the approved local desktop artboards in checkout `54b5ce3`. At 1440 × 900, Vika opened Session 14, created another session from the template, added an NPC by record ID and applied or cancelled a linked view. Boris read the plan with filtered access. The historical verdict above used the narrower test evidence. [ADR 0061](../../decisions/0061-prototype-phase-design-acceptance.md) · [Test matrix](../../prototype/acceptance-matrix.md)

| Registry item | Repeat review | Observation |
| --- | --- | --- |
| S08-B1 | PASS | Enter opened Session 14 beside the table, Close and Return restored row focus, and Expand opened the same ID. Creation gave Session 15 a new ID, the outline and its own recording link. The peek remains read-only under F-27. The title-only table and direct template action differ from the approved record controls under F-35. |
| S08-B2 | PASS | The slash picker focused search, reported no matches, returned through both levels on Escape, and inserted the authorized record by ID. The test verified that a source rename updated the card. The design still requires record context in the picker and properties on the card. See F-39. |
| S08-B3 | FAIL | Applying or cancelling the fixed session filter preserved surrounding content. The registered test passed for permission-aware source edits and the projected rows. The approved independent condition and group controls are absent, leaving the full requirement unmet. See F-36. |
| S08-B4 and S08-B5 | SPECIFIED | Recording creation remains assigned to Phase 6 and the GM-board handoff to Phase 7. |

The side peek gap is known from the earlier review. The table, record presentation, and filter gaps were observed against the approved artboards in this recheck. F-27, F-35, F-36, and F-39 are assigned to Phase 5 for the shared record components. [Open findings](../../plans/open-findings.md)

Paired evidence is in `test-results/phase-4-reacceptance/`. The `artboard-DS-Session-*.png` renders correspond to `prototype-session-*.png`. The browser logs are `session-pdf-walkthrough.txt` and `additional-specified-cases.txt`. [Peek artboard](../../../design/canvas/project/DS-Session-Peek.dc.html) · [Picker artboard](../../../design/canvas/project/DS-Session-Picker.dc.html) · [Filter artboard](../../../design/canvas/project/DS-Session-ViewSettings.dc.html)


### Phase 4 follow-up regression

The full Chromium run on `9309e74` passed the automated S08-B1 through S08-B3 paths with the editor fixes in place. Session Plan remains `Partial`. The equalized table and template controls, editable and resizable peek, full linked-view filter, and record context remain Phase 5 work under F-27, F-35, F-36, and F-39. The S08-B3 result in the artboard comparison remains `FAIL` for the missing independent filter controls. [Acceptance matrix](../../prototype/acceptance-matrix.md) · [Open findings](../../plans/open-findings.md)

## Phase 5 reacceptance

The shared record database closes the Session Plan discrepancies carried from Phase 4. The baseline is `7eed82b`. The reviewed implementation and matrix commit is `b08cf8e`. Compare the owner and player tests in the [acceptance matrix](../../prototype/acceptance-matrix.md) with the local [Sessions table](../../../design/canvas/project/DS-Session-Database.dc.html), [Peek](../../../design/canvas/project/DS-Session-Peek.dc.html), [Templates](../../../design/canvas/project/DS-Session-Templates.dc.html), [Picker](../../../design/canvas/project/DS-Session-Picker.dc.html), and [View Settings](../../../design/canvas/project/DS-Session-ViewSettings.dc.html). The S08-B1 trace includes `session-editable-peek.png`.

| Finding | Dialogue checked |
| --- | --- |
| F-27 | S08-B1 checks the shared keyboard resize, editable place and plan, focus on open and return, and continuation from peek to full page. The review added editable Session metadata, Add Property, and the shared header save status. |
| F-35 | S08-B1 checks date and status in the upcoming view, template selection, a distinct Session ID, outline, and its own named recording link. |
| F-36 | S08-B3 checks the default current-session filter, independently editable AND/OR conditions, Apply, Cancel, and the saved reader projection. |
| F-39 | S08-B2 distinguishes two similarly named records using source and call number and rechecks the selected ID and the visible card properties. |

**Verdict: Accepted** for the Phase 5 scope. S08-B1 through S08-B3 passed in Chromium and Firefox. The Session Plan remains **Partial** for the recording and GM board flows in Phases 6 and 7. A Firefox developer-server diagnostic found an intermittent service-worker startup problem when the test created a second tab. The reader-projection check switched accounts in the same tab and exercised the saved state in both browsers. The separate-tab startup check is tracked in [F-44](../../plans/open-findings.md).

## Phase 6 prototype acceptance

The approved desktop artboard sources are from `382f328`. The reviewed implementation is `b3a64b3`. The full matrix and final affected browser traces are in `test-results/e2e/` and `test-results/phase-6-final/`, respectively.

The Session outline opens the named recording dialogue, returns focus on cancellation, and resolves to the file on creation or reuse. The reviewed baseline is `DS-Session-Recording`, `DS-Session-RecordingLinked`, and `DS-Audio-Start`. The `s08-recording-link.png` capture shows the named dialogue and its selected route on the live Session Plan. The [browser matrix](../../prototype/acceptance-matrix.md) records creation, reuse, the transition to related pages, and the shared document and recording link check for S08-B4.

**Verdict: Accepted** for S08-B4 and F-53 in Chromium and Firefox. Session Plan remains **Partial** for S08-B5 and the separate Firefox startup check.

## Phase 7 prototype acceptance

The approved desktop artboard sources are from `1acf69a`. The reviewed implementation is the Phase 7 commit that adds this section. The comparison pairs `DS-Session-Plan` with `s08-session-14.png` and `s08-session-15.png` in `test-results/phase-7-final/`.

S08-B5 passes in Chromium and Firefox. «Открыть экран мастера» and the template link open or create the session's board, and «К плану» returns to the plan's scroll position. The GM link sits in a «Только Вика» restricted block, following the accepted S08-B4 recording link. This is recorded as an intended difference in the plan's Decision Log. The page dice block and its insert option pass under S09-B6 and S09-B20.

**Verdict: Accepted.** Session Plan is Ready. The Firefox second-tab startup check remains under F-44.

## Phase 8 recheck

S08-B3 now opens the member's view in a new browser tab rather than a popup, which is the second-tab startup that F-44 broke in Firefox. It passes in both browsers after the fix described in the [audio recheck](2026-12-01-audio-processing.md#phase-8-recheck).

**Verdict: Accepted.** The F-44 note above is closed.
