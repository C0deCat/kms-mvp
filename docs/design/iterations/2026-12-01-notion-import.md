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
