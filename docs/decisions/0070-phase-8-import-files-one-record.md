# 0070. Phase 8 as One Record, a Real Notion Archive, and the Open Files Behavior

- **Status:** Accepted
- **Date:** 2026-12-07

## Context

Phase 8 of the [prototype plan](../plans/completed/2026-12-02-prototype.md#phase-8-acceptance) covers five slices: test stability, the Notion import, Files, the earlier evidence with the follow-up findings, and the end-to-end acceptance. Collecting its record raised decisions the sources leave open:

- The import boards bring `Вейрмут.zip` into an empty «Пепел Вейрмута», but the seed's «Пепел Вейрмута» is full.
- The boards do not say how the archive is read, and the Progress board promises that an interrupted import keeps what was transferred without showing that report.
- The [Files replay pilot](../plans/pilots/2026-12-06-files-replay.md#questions-the-pilot-raised) left questions on the return after «Открыть», where images and recordings open, «Новая папка», uploads from «Все файлы», and who may upload, link and change access.

The user decided them in chat on 2026-12-07.

## Decision

- Phase 8 has one acceptance record in five parts, A to E. Part A, test stability and Firefox startup, runs first.
- An `import` scenario flag starts Vika in an empty «Пепел Вейрмута», as on the boards.
- The mock server unpacks and parses a real Notion «Markdown & CSV» export. A script in the repository builds the fixture archives. The prototype adds a ZIP library to the [stack](0057-prototype-stack.md).
- An interrupted import keeps what was transferred. The report opens with a warning notice that names where the import stopped. It cannot be resumed, because the import runs once.
- In Files, «К файлам» and browser Back after «Открыть» restore the folder, the type filter and the open panel, with focus on «Открыть». The folder, filter and file are kept in the URL.
- «Открыть» on an image shows it full size in an in-app viewer with «К файлам». On a recording it opens the transcript when one exists, and otherwise the recognition route choice.
- «Новая папка» adds a folder with an inline name field and the workspace default access. Uploads from «Все файлы» land outside any folder with the default access.
- The owner does everything in Files. Editors upload and link files in folders they can edit, but do not change access. Readers open and download what they can see.
- Accepted assumptions: only the workspace owner sees «Импорт из Notion». Imported material takes the workspace default access ([ADR 0031](0031-file-access-hierarchy.md)). An import into a workspace with material is added beside it, and title clashes keep both. Back from a report link returns to the report. A password-protected scan offers only «Заменить файл». Audio dropped into Files opens the route choice. Narrowing access needs no confirmation.

## Alternatives

- Ordered sub-phases with a record each. The user chose one record.
- Import into any blank workspace. Rejected: the boards' names and counts could not be compared.
- A scripted import result keyed on the file name. Rejected: counts would not come from the archive, and nothing would carry into the application ([ADR 0056](0056-prototype-as-application-base.md)).
- «Продолжить импорт» after an interruption. Rejected: it contradicts the one-time import and needs a board change.
- Return to the folder only, images in a browser tab, a folder dialog, and owner-only uploads. Rejected in favor of the options above.

## Consequences

The registry gains S02-B6 to S02-B10 and S05-B1 to S05-B28. The blank workspace's start panel is brought to `DS-Home-Blank`. The Files seed grows to the boards' nine files. F-54 closes with S05-B13 and S05-B14.
