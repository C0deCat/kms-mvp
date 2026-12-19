# Record Database and Entity Card

## Scenario and Baseline

Vika prepares Session 14 by finding an NPC, checking related locations and factions, and creating one from a template. Boris reads the same database with the access granted to him and edits one shared record. This is the first screen 4 iteration. The accepted prerequisite is `1713b69`, which supplies the Catalog table, page, and sidebar conventions.

## Shaping

- `$impeccable shape` followed the product's table-only brief. Saved views and a toolbar prepare the table. The title takes the user into a non-modal peek, where expansion opens the full card.
- `critique` focused the work on role-safe data and usable width. The desktop table keeps its last property visible, and the narrower peek explains horizontal scrolling.

## Links and Scope

[Screen 4 · Record Database and Entity Card](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-04) has 32 artboards.

| Scenario | Artboards |
| --- | --- |
| Find and compare records | [Session view and calculations](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Table), [saved Allies view](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Allies), [search](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Search), [AND/OR group](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Filter), [applied](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Filtered), [no results](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-NoResults) |
| Set the view and its properties | [Sort](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Sort), [view settings](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-View), [property menu](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Property), [selection](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Selected) |
| Read an NPC and follow relations | [Peek](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Peek), [record](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Record), [location](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Location), [faction](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Faction) |
| Start or edit a template | [New menu](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Templates), [create from template](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-NewRecord), [edit](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-TemplateEdit), [empty database](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Empty) |
| Draw from weighted rows | [Table](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Random), [draw and linked card](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-RandomDraw), [no eligible rows](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-RandomEmpty) |
| Open shared content with player access | [Player table](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Player), [readable card](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-PlayerRecord), [editable card](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-PlayerSecond) |

## Decisions

[ADR 0004](../../decisions/0004-notion-style-record-databases.md) and the [Notion behavior reference](../../references/notion-databases.md) determine the scope. [ADR 0043](../../decisions/0043-record-database-catalog.md) defines the Catalog extension and the shared permissions projection. The interaction decisions needed here are specified in those sources. [ADR 0027](../../decisions/0027-note-page-editor-and-restricted-blocks.md) defines the no-trace rules.

## Independent Review

A separate reviewer checked all 32 artboards. The first review found clipped right-hand properties and short titles wrapping inside the desktop table. It also noted a label wrap in the peek and the need for readable distinctions between text and linked relations. The row Open action now uses a compact named icon, tighter cell padding fits the table, and the peek keeps labels intact. Unlinked names use plain text, and linked names use permitted player destinations. The reviewer rechecked the corrected table, peek, and player states and accepted them.

## Dialogue Acceptance

| Principle | Status | Evidence |
| --- | --- | --- |
| Suitability, 4.3.1–4.3.4 | PASS | Saved views, typed cells, visible counts and template defaults support the preparation task. A draw names its result and opens the linked card. |
| Self-descriptiveness, 4.4.1 and 4.4.5 | PASS | The advanced filter groups, badges, dates and calculation footer label what is displayed. Clear text distinguishes an empty source from a filter with no matches. |
| Expectations, 4.5.2 and 4.5.7 | PASS / SPECIFIED | Tabs, table actions, peek, and full record use familiar positions and Catalog styles. Closing and restoring the table position is specified below. |
| Learning, 4.6.4 | PASS | Each rule in an AND/OR group shows a property, operation and value. The random table explains what a higher weight does. |
| Control, 4.7.2, 4.7.6 and 4.7.7 | PASS / SPECIFIED | The non-modal peek keeps table controls available. Creating, editing and cancelling are visibly separate actions. |
| Error tolerance, 4.8.1 and 4.8.3 | PASS / SPECIFIED | Empty filters and a random table without eligible rows offer a path forward. The release validates weights and duplicate requests. |
| Individualization, 4.9.1 | PASS | The player projection shows only permitted rows, properties and values, and has an editable example for a granted record. |

## Specified Behavior

- Opening any row opens a right-side peek without closing or disabling the table. Focus its heading for keyboard opening and then allow normal tabbing in both areas. The expand action opens that same record. Close or Back restores the view, filter, sort, horizontal offset, selection and originating row focus. Secondary static targets show the full card for comparison.
- Store search and temporary filters in the current view context. Saving a view preserves its named filters, sorts, group and visible properties. Apply nested groups in order, with explicit AND/OR evaluation. Keyboard users can reach row Open, table scrolling, and the calculation footer. Select-all applies only to visible authorized rows.
- The title stays first and cannot be removed. Property selection, resize, reorder, wrapping and ordered sorts work independently of the record peek. A newly created record has its own ID and copied default values. Editing the template affects subsequent creations and leaves existing records intact.
- Apply read permissions before deriving table, search, calculations, embeds, pickers and weighted draws. A restricted property or row leaves no blank column, count, relation label or backlink revealing it. If a permitted text value refers to a destination the member cannot open, render it as plain text. Authorize record edits separately.
- Draw only from eligible rows with a positive numeric weight and a usable link, in proportion to weight. The same draw produces one result and one linked card. With no eligible row, the action is unavailable and the board explains how to add a valid row.

## Verdict

Accepted on the local artboards under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md). Baseline `1713b69`. The reviewed version is the screen 4 milestone snapshot in this commit. All 32 artboards were rendered and checked at their frame dimensions, with zero workbench errors and warnings. All 215 Chromium render tests passed.

## Pre-Sync Check

Before the milestone sync, all 78 boards of screens 12, 4 and 8 were reshot locally, with no render issues. Two visual issues were found on screen 4 and handled without changing how the screen works, so acceptance stands:

- The random table had no selection column, so its first column sat against the table border. `DataTable` now insets the first column in that case. Rows with merged cells, such as «Новая запись», keep their position.
- Relation chips such as «Северная переправа» wrap onto two lines in the НПС table. Keeping them on one line pushed «Заметки мастера» past the right edge of the full-width table, so that change was reverted. The wrapping is tracked with the same problem in `FileTable` under [F-18](../../plans/open-findings.md).

After the fix, `design:check` reported 141 artboards with zero errors, and all 230 render tests passed.

## Open Findings

[F-18](../../plans/open-findings.md) now also covers relation chips that wrap in `DataTable`. The linked Session 14 destinations are included in the next screen 8 phase.

## Second iteration · Selection bar

### Scenario and baseline

In the Session 14 NPC view, Vika selects the records she can see, edits a property for the selection, duplicates records, or leaves selection. Boris opens the same view with reader access. Baseline `7eed82b`. The affected boards are [desktop Selected](../../../design/canvas/project/DS-Database-Selected.dc.html) and [phone Selected](../../../design/canvas-phone/project/DS-Database-Phone-Selected.dc.html).

### Shaping

The Impeccable project context and the existing artboards set the visual baseline. The control copy names the operations in place. The same Catalog pattern sits above the desktop table and stays at the bottom of the phone list. [ADR 0064](../../decisions/0064-record-selection-actions.md)

### Independent review and acceptance

The first independent review found that the clear label extended beyond its button and that the phone frame cropped the control. It also identified a missing mixed state on the desktop header checkbox. The repeat review accepted the re-rendered 1440 × 890 desktop and 390 × 1722 phone boards. It checked visible action targets, the two checked rows, the matching count, the mixed state, and the absence of selection controls in the reader boards.

**Verdict: Accepted** for the selection design, with no remaining F-24 visual findings. The desktop dialogue is covered by S04-B2. The phone board shows the active state, with long-press entry and the bulk interaction still specified for phone release. [Phone selection specification](2026-12-02-phone-databases.md#specified-behavior)

## Prototype acceptance

The Phase 5 review compares the desktop prototype with the approved Screen 4 table, selected state, filters, templates, weighted draw, and owner and player peeks. The design baseline is `7eed82b`. The reviewed implementation and matrix commit is `b08cf8e`. The [acceptance matrix](../../prototype/acceptance-matrix.md) lists the Chromium and Firefox traces for S04-B1 through S04-B8. The local screenshots `database-selection.png`, `database-editable-peek.png`, `database-reader-peek.png` and `weighted-draw.png` are in the corresponding Playwright result folders. They were compared with [Selected](../../../design/canvas/project/DS-Database-Selected.dc.html), [Peek](../../../design/canvas/project/DS-Database-Peek.dc.html), [Player Peek](../../../design/canvas/project/DS-Database-PlayerPeek.dc.html) and [Random Draw](../../../design/canvas/project/DS-Database-RandomDraw.dc.html).

| Registry | Dialogue checked |
| --- | --- |
| S04-B1, S04-B7 | Open the non-modal peek by keyboard, edit the Tiptap body, expand with the edit and scroll intact, reload, then return to the row with its focus, selection and table context. |
| S04-B2, S04-B3 | Apply nested conditions, save a named view, wrap and group rows, reach the calculation footer, change sort and property order beside the peek, and create two records from successive template versions. Select-all applies only to the visible rows. Cancel, edit and duplicate are distinct selection actions. |
| S04-B4, S04-B8 | Compare owner and reader table, search and draw data. Check a denied write and a granted write on Lena's card. The reader has no editing controls or private metadata. |
| S04-B5, S04-B6 | Make one weighted draw and check the unavailable state and explanation. Resize the peek with both pointer and keyboard, check both bounds and reopen it under two accounts. |

The implementation uses the existing live workspace sidebar and seeded material names. The review found overlapping labels in the first prototype table capture. Explicit column widths and label overflow were corrected before the repeat check. The independent review also led to applying the same privacy projection to direct Session reads and suppressing inaccessible legacy filter values. Phone gestures and interactions remain specified for the phone release.

**Verdict: Accepted.** S04-B1 through S04-B8 passed in Chromium and Firefox. The desktop prototype is Ready.

## Phase 8 follow-up: F-46

The record heading is the title field in the side peek and the full record, through the `titleEditable` props of `RecordPeek` ([ADR 0046](../../decisions/0046-side-peek-half-screen-page.md)). It writes through the record's properties, which autosave, so the separate «Название записи» field is gone and a rename keeps the draft across «Открыть как страницу». A reader gets the plain heading. The backlinks heading in the peek keeps the Catalog size (F-49). The `F-46` and `F-49` tests pass in Chromium and Firefox, and `f46-peek-title.png` is in `test-results/phase-8-evidence/`. F-47 and F-48 belong to the MVP.

Dialogue acceptance against GOST R ISO 9241-110-2016: 4.5.7 and 4.7.6 PASS. No regressions against the accepted artboards.

**Verdict: Accepted.** Record Database is Ready.

## Shared choice picker

**Scenario and baseline.** A GM edits NPC disposition and tags without leaving the [desktop table](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Database-Table). An editor has one writable row and a reader sees the saved labels. Compare the user captures of prototype `ebd392a` with the [catalog preview](../../../design/system/project/components/ChoicePicker/preview.html) and Chromium and Firefox captures of C-04-02. The [acceptance record](../../plans/active/2026-12-19-feature-prerequisites.md#agreed-choice-picker-revision) was committed as `d6796a9`. The local preview and live desktop cells are the changed surfaces. The static table board supplies context.

### Shaping

The project impeccable critique identified two confirmation steps for one value and a list that gave all labels the same visual weight. The user chose removable colored labels, immediate selection and per-property controls in [ADR 0081](../../decisions/0081-shared-choice-picker.md).

### Independent review

A separate reviewer found a PICK-2 defect. Typing a complete name could select an earlier partial match. Exact matches now lead the filtered list. The revised regression enters «союз» with «Союзник» first and checks that «Союз» is saved. Arrow navigation updates a live region. A second review accepted PICK-1 through PICK-3.

### Specified behavior and dialogue acceptance

- PICK-1 passed (4.3.7, 4.4.1, 4.5.7). The single and multiple captures show removable chips, a search line and selectable values. All controls fit without the former footer.
- PICK-2 passed (4.6.1, 4.7.6, 4.8.9). S04-B2 C-04-02 verifies filtering, Enter, immediate persistence, replacement and multiple selection. Escape dismisses settings before the list and returns focus to the cell.
- PICK-3 passed (4.3.4, 4.8.1, 4.9.1). S04-B4 C-04-02 verifies saved color, drag and keyboard order across rows, a restricted option absent for the editor, and read-only values. The owner manages shared styling and order. A row editor can select and create choices but cannot configure the database.

**Verdict.** Accepted for the desktop picker. No open findings in this scope. The phone flow and property type creation are separate.

## Typed properties, relations and rollups

**Scenario and baseline.** The GM adds typed fields, links and rollups to the NPC database, and a reader sees the results without editing controls. Baseline `e5c39cb`. The [acceptance record](../../plans/active/2026-12-19-feature-prerequisites.md#agreed-desktop-acceptance--seven-mock-scenarios) holds PROP-1 to PROP-5, REL-1 to REL-4, ROLL-1, ROLL-2 and REG-1, agreed in [ADR 0082](../../decisions/0082-desktop-mock-scenarios.md) and [ADR 0083](../../decisions/0083-rollups-and-home-reset.md). The changed surfaces are the live desktop table, the property form and the value dialog. The static table board supplies context.

### Shaping

No `$impeccable` command was run. The slice reuses the existing property form, value dialog, ChoicePicker and RelationChip patterns, and the user agreed the type and calculation sets in ADR 0083.

### Independent review

A separate reviewer first returned Not accepted with five blocking findings: missing typed results, raw UTC timestamps in the created and edited cells, no Replaces control in C-56-01, citations that depended on the query term inside one passage, and a C-57-03 check that never switched workspace. All five were fixed and the reviewer accepted the slice on the second pass. The minor findings were addressed in the same change: a URL correction checked in the interface, the reader's missing schema controls, return and reload checks for links, the reset warning text, a second member after reset, `aria-pressed` and a live announcement on the widget grip, and the widget options entry kept visible but unavailable. Two untested interactions stay open as F-62 and F-63.

### Specified behavior and dialogue acceptance

| Registry item | Status | Observation |
| --- | --- | --- |
| S04-B9 | PASS | C-04-03 creates all 13 US-04 types, saves text, number, URL, date, choices, checkbox, file and member values, and compares them after reload and in the record peek (PROP-1, PROP-2). A malformed number and URL keep the dialog open with a correction hint, and malformed dates, foreign files, missing members and timestamp overrides return 400 from the mock API. The native date input cannot submit a malformed date (PROP-3). Created and edited times render as local `ДД.ММ.ГГГГ, чч:мм:сс`, have no edit control, and only the edit time advances (PROP-4). A reader has no property or value controls and receives 403 on schema and record writes (PROP-5). Chromium and Firefox. |
| S04-B10 | PASS | C-05-01 links an NPC to the Locations database, follows the chip and returns to the table, then enables the reverse property, reloads, and sees the mirrored chip. Unlinking clears both ends (REL-1 to REL-3). Chromium and Firefox. |
| S04-B11 | PASS | C-05-02 configures ten calculations over a relation with a chosen chip field, reopens them after reload and compares known values, then recalculates after an edit and after unlinking (ROLL-1, ROLL-2). The player's results and API response exclude the restricted «Хранитель архива» (REL-4). Chromium and Firefox. |
| S04-B1, S04-B2, S04-B4 | PASS | REG-1. The date and choice editors keep their saved values and keyboard behavior in the full run. |

Dialogue acceptance against GOST R ISO 9241-110-2016: 4.3.1–4.3.5, 4.3.7, 4.4.1–4.4.6, 4.5.1, 4.5.2, 4.5.4–4.5.9, 4.6.1–4.6.7, 4.7.1, 4.7.2, 4.7.4, 4.7.6, 4.7.8, 4.8.1–4.8.4, 4.8.8, 4.8.9 and 4.9.4 PASS on the captures and traces. Rollup labels name the source property and calculation, and the form shows only calculations that suit the chosen type. No regressions against the accepted table.

**Verdict: Accepted** for the desktop prototype in both browsers. Open findings: none in this scope. Phone editing stays with C-25-01.
