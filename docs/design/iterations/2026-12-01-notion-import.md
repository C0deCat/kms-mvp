# Notion Import Wizard

## Scenario and Baseline

The GM imports a campaign archive, checks property and relation mappings, then verifies the imported hierarchy, files and related records.

First iteration. Workspace Home and the record database model.

## Artboards

Local canvas page `screen-02`.

- [Import-Archive](../../../design/canvas/project/DS-Import-Archive.dc.html)
- [Import-Reading](../../../design/canvas/project/DS-Import-Reading.dc.html)
- [Import-Error](../../../design/canvas/project/DS-Import-Error.dc.html)
- [Import-Mapping](../../../design/canvas/project/DS-Import-Mapping.dc.html)
- [Import-Progress](../../../design/canvas/project/DS-Import-Progress.dc.html)
- [Import-Report](../../../design/canvas/project/DS-Import-Report.dc.html)

## Independent review

The independent reviewer found that a single relation option prevented correction and that the native picker exposed English labels. The revised boards show alternative mappings, import counts and a Russian ZIP picker. The reviewer inspected the refreshed renders.

## Dialogue acceptance

PASS 4.3.1, 4.3.6, 4.4.3 and 4.7.2. The wizard identifies the destination, previews the archive structure and mapping choices, explains each skipped item before import, then gives the GM a report with destinations to inspect. The archive failure identifies a recovery action.

## Specified behavior

SPECIFIED for release verification under 4.4.3, 4.7.6 and 4.8.3. Tab from workspace to archive and review. Enable review only for a selected ZIP. Reading can be cancelled before data is written. Back preserves valid selections and mappings for the same archive and destination. Replacing either invalidates the preview. On parsing failure retain the destination and focus the replacement picker. Disable duplicate submits during import. Announce completion and focus the report heading. Opening an imported page must resolve its nested pages, attachments and internal links. Opening NPC must expose the imported faction relation. Verify counts against the archive, including skipped status, formula, button and non-table layouts when present.

## Verdict

Accepted on the local artboards after fixes and independent reinspection. No open design findings for this screen. The working release verifies the specified behavior.

## Second iteration: components

A check before publishing found the six artboards built from hand-written markup, with browser-styled controls, a mapping board taller than its frame, one mapped database where the summary named two, a relation target outside the import, and a plain-text archive error. The boards are rebuilt from KMS Catalog components ([ADR 0036](../../decisions/0036-components-for-import-pdf-transcript.md)): `PageHeader`, `Stepper`, `Field` (select and file), `TaskProgress`, `FieldMapping`, `ImportReport` and `Notice`.

- The page keeps the title «Импорт из Notion». The stepper shows done, current and remaining steps.
- Before the import the sidebar shows the new, empty workspace. The report shows what the import created: 12 pages, 3 databases (NPC, Сессии, Фракции) and 6 files in «Правила» and «Карты».
- Mapping covers all three databases with aligned columns. Each relation targets a database in the same archive. Three skipped items are listed with their reasons before anything is written.
- The archive failure is a warning `Notice` naming `Вейрмут.zip`. The workspace stays selected, the picker offers «Выбрать другой ZIP-файл», and the hint says what enables «Проверить архив». Reading can be cancelled, and the description says nothing is written yet.

Independent review: no blocking findings. Fixed minor findings: the file picker is now `Field kind="file"`, with its label, status and hint wired to the input; the hint on the error board is corrected; the mapping columns align; and the file counts now agree across the summary, report and sidebar. The review raised F-17 for field border contrast.

Dialogue acceptance on the rebuilt artboards: PASS 4.3.1, 4.3.6, 4.4.1, 4.4.3, 4.5.2, 4.7.2 and 4.8.3. The earlier specified behavior still applies. Also SPECIFIED: the file input takes focus on «Выбрать другой ZIP-файл», and the import cannot start twice.

Verdict: **Accepted** on [screen-02](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-02). The [shared control-border pass](2026-12-01-kms-catalog-design-system.md#shared-control-borders-and-sidebar) later closed F-17.

## Prototype acceptance

The approved desktop artboard sources are the six `DS-Import-*` boards and `DS-Home-Blank` at `2af2b61`. The reviewed implementation is the Phase 8 part B commit that adds this section. The criteria are part B of the [Phase 8 acceptance record](../../plans/completed/2026-12-02-prototype.md#phase-8-acceptance) ([ADR 0070](../../decisions/0070-phase-8-import-files-one-record.md)). The 1440 px captures and the board renders are in `test-results/phase-8-import/`.

The wizard reads a real ZIP archive in the mock server. `npm run fixtures:notion` builds `Вейрмут.zip` as Notion's «Markdown & CSV» export of the boards' campaign, with 12 pages, the databases NPC (48), Сессии (14) and Фракции (6), and 6 files. It also builds an archive with every property type, a damaged archive and a ZIP of photos. The `import` scenario flag opens the empty «Пепел Вейрмута» in place of the full campaign, and `import-fail` stops the import after eight pages.

The comparison pairs `DS-Home-Blank` with `s02-home-blank.png`, `DS-Import-Archive` with `s02-archive.png`, `DS-Import-Reading` with `s02-reading.png`, `DS-Import-Error` with `s02-error.png`, `DS-Import-Mapping` with `s02-mapping.png`, `DS-Import-Progress` with `s02-progress.png`, and `DS-Import-Report` with `s02-report.png`. Components, copy, order and spacing match. The comparison found the wizard 30 px further left than the boards and the start panel's padding 4 px smaller. Both now follow the boards. Three differences are intended and recorded in the plan's Decision Log: the sidebar lists every imported page in tree order where the report board shows a shortened sidebar, the progress bar measures all steps rather than pages alone, and the mapping's first choice holds focus when the step opens.

| Registry item | Status | Observation |
| --- | --- | --- |
| S02-B6 | PASS | The blank home shows «Новая страница», «Новая база», «Загрузить файлы» and «Импорт из Notion». The wizard opens with its breadcrumb, line and stepper, with the current workspace first and selected. |
| S02-B1 | PASS | Tab goes from the destination to the picker and «Проверить архив», which is enabled only for a ZIP and says so in a hint. Chromium and Firefox. |
| S02-B2 | PASS | Reading can be cancelled with no write, and focus returns to «Проверить архив». Back keeps the mapping for the same archive and destination, and a new destination reads the archive again. |
| S02-B3 | PASS | A damaged archive and a ZIP that is not a Notion export show the warning, keep the destination, mark the file «не прочитан» and focus the picker. |
| S02-B7 | PASS | The summary, the three databases with their fields and alternatives, the fixed title and the skipped items show before any write. Mapping «Фракция» to text imports it as text. |
| S02-B4 | PASS | A double click starts one import. Progress updates in place, and the report heading takes focus at the end. Chromium and Firefox. |
| S02-B8 | PASS | An import stopped at «Правила» keeps its eight pages, names where it stopped and offers no resume. |
| S02-B9 | PASS | The report gives the counts, the three checks with working links, and the skipped items. |
| S02-B5 | PASS | «Северная переправа» sits under «Мир Вейрмута» with its attachment and link, and NPC opens Мара Вест's faction «Орден Пепла» in «Фракции». |
| S02-B10 | PASS | Every supported property type imports into its column, and status, formula, button, gallery and calendar are reported as skipped. |
| P8B-1 | PASS | The paired captures above. |
| P8B-2 | PASS | The parser's unit tests in `apps/web/test/notion.test.ts` check the counts, nesting, links, attachments, types, errors, CSV quoting and Russian plurals. |
| P8B-3 | PASS | Axe reports no serious or critical violations on the blank home and every wizard step. |

Dialogue acceptance against GOST R ISO 9241-110-2016, on the running prototype: 4.3.1 PASS (the mapping and report show what will be and was created), 4.3.6 PASS (every type maps), 4.4.1 PASS (the start panel offers the import), 4.4.3 PASS (reading, progress and completion are announced), 4.5.2 PASS (the summary names archive and destination), 4.5.5 PASS (counts agree in number), 4.7.2 PASS (Back and cancellation keep valid input), 4.7.3 PASS (a stopped import keeps its work and says where it stopped), 4.7.6 PASS (keyboard path and focus), 4.8.1 and 4.8.3 PASS (an unreadable archive is caught before any write and the fix is named). No regressions against the accepted artboards.

**Verdict: Accepted** for screen 2 in Chromium, and in Firefox for its `@firefox` cases. Notion Import is Ready.
