# File Library

## Scenario and Baseline

Вика keeps the campaign's books, scans, maps, and recordings in «Файлы». She uploads files, sees whether their text can be found by search, links them to pages, and narrows who can open each one. Борис, who only reads, sees the files he may open and nothing of the rest.

Screen 5 had no previous version. The baseline is the sidebar of the [home on components](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home) and the attachment states and S-11 of the [note page](2026-12-01-note-page.md#specified-behavior).

## Links and Scope

The artboards are on the canvas page [5 · File Library](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-05). They are static.

| Artboard | What it shows |
| --- | --- |
| [Файлы · мастер](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Files) | All files in a folder tree in the sidebar and a table: type, text state (text layer, recognized, in progress, failed, none; transcript ready, recognized on Вика's PC), access, linked pages, size, and date, with a type filter. |
| [Файлы · загрузка](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Files-Upload) | Files dragged onto «Правила»: the drop area names the folder, the limits, and the access new files get. The upload panel shows progress, success, a file too large, and an unsupported archive. |
| [Файлы · панель файла](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Files-Peek) | The side panel of «Карта побережья.png»: recognized text, the linked page, and access narrowed to Вика and Аня, with the access panel open. |
| [Файлы · доступ к папке и привязка](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Files-Access) | The folder «Карты» with its access panel open (Аня can edit, everyone else can read, one file with its own access unchanged) and the page picker for linking «Порт ночью.jpg», where Аня's personal note is listed but disabled with the reason. |
| [Файлы · игрок](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Files-Player) | Борис in «Правила»: two files, no GM-only files or folders, no counts that reveal them, no upload, and a read-only panel. |
| [Файлы · состояния](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Files-States) | OCR failed (password), OCR partly done, an empty library, an empty folder, a filter with no match, and an interrupted upload. |

Stories covered: [US-07](../../product/user-stories.md#us-07), [US-09](../../product/user-stories.md#us-09), and [US-19](../../product/user-stories.md#us-19) for files. Recordings appear with their transcription state; their processing is screen 10.

## Decisions

- The user chose a folder tree with a table and a side panel over a grid of thumbnails.
- OCR runs without AI access, so the library has no no-AI state. Only audio recognition and summaries need AI ([US-53](../../product/user-stories.md#us-53)).
- Files have their own access, resolved from the workspace default, the folder default, and the file's own setting, which overrides the folder in either direction ([ADR 0031](../../decisions/0031-file-access-hierarchy.md)). The user decided this after the independent review; it replaces S-11 of screen 3. A page shows an attachment only to members who can open both. The file panel names the members the file is closed to.
- Files are limited to 50 MB. Audio recordings may be up to 2 GB, because a three-hour session takes about 180 MB.
- KMS Catalog gains `FileState`, `FileAccess`, `FileTable` (with a compact mode beside the panel), `FilePeek`, `Dropzone`, `UploadQueue`, and `PagePicker`.

## Independent Review

The reviewer is described in the [sign-in record](2026-12-01-sign-in.md#independent-review). Findings for this screen:

| Finding | Resolution |
| --- | --- |
| Folder access and files on several pages are undefined, and the upload area invented folder access. | Decided by the user: files have their own three-level access ([ADR 0031](../../decisions/0031-file-access-hierarchy.md)). Folder access is on the new [access artboard](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Files-Access), and labels show each file's effective audience. |
| Dropping audio into Files uploads it before a route is chosen, so the local route is unreachable. | Fixed. Dropped audio opens the recognition dialog first ([ADR 0032](../../decisions/0032-recognition-routes-and-retries.md)); the drop area says so. |
| Linking a file to a page has no picker or result. | Fixed with `PagePicker` on the access artboard. |
| The rule for hidden folders is unspecified. | Decided in ADR 0031 and specified (S-3). |
| «Повторить» cannot fix a password-protected scan. «Не распознано» names two states. | Fixed. Only «Заменить файл» remains; an unprocessed recording reads «Не обработана». |
| The upload panel announces every row and repeats button names. | Fixed in `UploadQueue`: one summary status, and each «Убрать» names its file. |
| Header copy «пока не откроете их». Focus and Esc for the panel. | Fixed; focus is specified (S-4). |

## Specified Behavior

- **S-1. Upload.** Type and size are checked on drop or selection, before any upload: files up to 50 MB, audio up to 2 GB. A rejected file never starts uploading. Uploads continue in the background and resume after a lost connection. The panel's summary is a polite status; a failure adds an assertive announcement once. New files take the folder's access.
- **S-2. Text recognition.** OCR starts after upload without AI access and runs on the server. Pages are searchable as they are recognized. Progress updates in place; the row and panel say when recognition ends or fails, with the cause.
- **S-3. Access and no trace.** Effective access follows ADR 0031. A member sees only files they can open: no rows, counts, totals, links, or search results for the others. A folder with no files the member can open is shown only if workspace settings allow it for members who may create folders; otherwise it is absent from the tree and counts. An attachment shows on a page only to members who can open both the page and the file; editors who see it get a note naming who cannot.
- **S-4. File panel.** A row's name opens the panel and moves focus to its heading; Esc or «Закрыть панель файла» closes it and returns focus to the row. Arrow keys in the table move between rows; Enter opens the panel. The panel follows the selected row.
- **S-5. Linking.** «Привязать к странице» opens the picker with focus in its field. Typing filters by title; Enter links the highlighted page and announces «Файл привязан к странице …». Pages the member cannot edit are listed disabled with the reason. Linking does not change the file's access.
- **S-6. Access changes.** Changes in a folder or file access panel apply at once and announce «Доступ изменён». Changing a folder's access never changes files with their own setting; the panel says how many. «Вернуть доступ папки» in the file menu removes the file's own setting.

## Dialogue Acceptance

Run as for the [sign-in screen](2026-12-01-sign-in.md#dialogue-acceptance), on canvas version `1796125801-cef3`, after the review fixes. There is no previous version.

Scenarios: Вика browses all files and their states; uploads into «Правила», including rejected files; opens a map's panel and narrows its access; sets the folder's access and links a picture to a page; Борис reads the rules folder; recovery from a failed OCR, an empty library or folder, an empty filter, and an interrupted upload.

| Status | GOST subclause | Observation |
| --- | --- | --- |
| PASS | 4.3.2, 4.5.4 | A folder tree and a table with type, text state, access, links, size, and date; details on demand in the panel. |
| PASS | 4.4.3, 4.5.3 | OCR and upload progress are shown with what remains; partial OCR says which pages are already searchable. |
| PASS | 4.4.6 | Sizes carry units; limits are stated before the drop. |
| PASS | 4.6.4 | The access panels say where access comes from (folder or file) and whom a change closes the file to. |
| PASS | 4.8.1, 4.8.8 | Too large and unsupported files are rejected before upload with the limit and the fix. |
| PASS | 4.8.3, 4.5.9 | Failures name the cause (password, size, archive, lost connection) and one fitting action. |
| PASS | 4.3.4, 4.7.7 | New files take the folder default, which the owner can change per folder and per file. |
| SPECIFIED | 4.4.3, 4.7.3 | Background uploads, resumption, and announcements: S-1, S-2. |
| SPECIFIED | 4.4.5, 4.7.6 | Panel and picker focus and keys: S-4, S-5. |
| SPECIFIED | 4.3.4, 4.8.2 | No trace of closed files and folders, access changes: S-3, S-6. |

**Verdict: Accepted** for the scenarios above. No regressions: this is the first version of the screen. The behavior above is specified for the release.

## Open Findings

[F-16](../../plans/open-findings.md): the workspace default access for files and the folder visibility setting belong to Settings (screen 12).

## Prototype acceptance

The approved desktop artboard sources are from `382f328`. The reviewed implementation is `b3a64b3`. The full matrix and final affected browser traces are in `test-results/e2e/` and `test-results/phase-6-final/`, respectively.

The Phase 6 review covers owner and member file lists, folder and file access, upload validation and reconnection, partial recognition and replacement, panel focus, and both kinds of page link. The approved local baseline includes `DS-Files`, `DS-Files-Upload`, `DS-Files-Peek`, `DS-Files-Access`, `DS-Files-Player`, and `DS-Files-States`. The prototype uses the existing Catalog table, queue, panel, and picker. It retains the two PDF reader fixtures with explicit access and adds recognized and uploaded files to the same library.

The independent review found a clipped table beside the peek, an out-of-panel page picker, and inconsistent access labels for the PDF fixtures. The follow-up widened the content layout, moved the picker into the panel, and represented the fixture access as explicit overrides. Compare the 1440 px `s05-file-peek.png` and `s05-ocr-progress.png` captures with the corresponding local artboards. The [browser matrix](../../prototype/acceptance-matrix.md) records S05-S1 through S05-S6 and the related PDF and Session paths.

**Verdict: Accepted for the tested registry paths.** The prototype status is **Partial**. The approved «Открыть» action for uploaded documents and images is still missing from the side panel (GOST 4.3.2 and 4.5.7). [F-54](../../plans/open-findings.md) assigns the direct-open and return checks to Phase 8. On 2026-12-06, the [collect-requirements Files pilot](../../plans/pilots/2026-12-06-files-replay.md#cr-6-review) reviewed this build against a full record derived from the boards. It found further differences from the approved boards, which [F-55](../../plans/open-findings.md) tracks for triage before the Phase 8 end-to-end acceptance.

## Phase 8 prototype acceptance

The approved desktop artboard sources are the six `DS-Files*` boards at `2af2b61`. The reviewed implementation is the Phase 8 part C commit that adds this section. The criteria are part C of the [Phase 8 acceptance record](../../plans/completed/2026-12-02-prototype.md#phase-8-acceptance) ([ADR 0070](../../decisions/0070-phase-8-import-files-one-record.md)), which replaces the Phase 6 slice above. The 1440 px captures and the board renders are in `test-results/phase-8-files/`.

The `library` scenario flag seeds the nine board files, the members Борис, Аня and Олег, and Аня as an editor of «Карты». The plan's Decision Log records where the seed differs from the boards: Олег in place of Дима, the campaign pages in place of the boards' page names, and the 184,1 МБ total that the rows add up to. Uploads go in 256 KB chunks to an upload session in the mock server, so a lost connection resumes from the byte the server holds.

The comparison pairs `DS-Files` with `s05-files.png`, `DS-Files-Upload` with `s05-dropzone.png` and `s05-upload-queue.png`, `DS-Files-Peek` with `s05-file-peek.png` and `s05-file-access.png`, `DS-Files-Access` with `s05-folder-access.png` and `s05-picker.png`, `DS-Files-Player` with `s05-reader.png`, and `DS-Files-States` with `s05-ocr-error.png`, `s05-ocr-partial.png`, `s05-upload-paused.png`, `s05-empty.png`, `s05-empty-folder.png` and `s05-filter-empty.png`. Components, copy, order and states match. The comparison found three differences, now fixed: the folder access panel pushed the table down instead of floating over it, the rejection announcement was also printed under the table, and the upload queue sat 32 px right of the content edge. The intended differences are in the Decision Log: a new row's access label uses the board's words, the file table has no folder rows, scans and uploaded documents open in the in-app viewer, the folder panel adds a member as an editor and the file editor as a reader, and an empty filter is reached through its URL because the Catalog disables a chip with no files.

| Registry item | Status | Observation |
| --- | --- | --- |
| S05-S1 | PASS | Type and size are checked before any request. Accepted files upload in the background while Вика moves to a page and back; the queue summary is one polite status. Chromium and Firefox, by drop and by «Загрузить». |
| S05-S2 | PASS | OCR runs with no AI connection, shows «Распознаётся · N%» in row and panel, keeps progress across navigation and ends «Текст распознан». Search finds only recognized pages. Chromium and Firefox. |
| S05-S3 | PASS | Борис sees «Все файлы 3», «Правила 2» and «Карты 1», no «Аудиозаписи», and no rows, counts, chips, search results or direct-link content for the other files. |
| S05-S4 | PASS | The name opens the panel with focus on its heading. Esc and «Закрыть панель файла» return focus to the row. ↑ and ↓ move between rows. Chromium and Firefox. |
| S05-S5 | PASS | The picker filters, links by Enter and by pointer, announces the link, and leaves access unchanged. Chromium and Firefox. |
| S05-S6 | PASS | File and folder access change at once with «Доступ изменён». A folder change keeps the file with its own setting and names it. «Вернуть доступ папки» restores the folder label. |
| S05-B1 to S05-B4 | PASS | Header, summary, columns, sidebar group, breadcrumb, text states and type filters match the boards, including «В папке «Правила» нет аудио» and «Сбросить фильтр». |
| S05-B5, S05-B24, S05-B25 | PASS | The empty library and an empty folder take uploads with their access. «Новая папка» names a folder inline, and root uploads land outside any folder with the workspace default. |
| S05-B6, S05-B26 | PASS | Борис gets no upload, link or access controls, and the mock denies his direct requests. Аня uploads and links in «Карты» but has no access controls. |
| S05-B7 to S05-B10 | PASS | The drop area names its folder, limits and access. The queue lists progress, completion and each rejection with «Убрать». A lost connection pauses at N% and resumes from it; «Отменить» leaves no row. Audio opens the route choice with no upload request. |
| S05-B11 | PASS | The password-protected scan offers only «Заменить файл»; the replacement keeps links and access and restarts OCR. |
| S05-B12, S05-B15, S05-B16 | PASS | The panel header, actions and section order match. «Скачать» downloads the original under its name for every member who can open it. The «…» menu closes on Esc and offers «Вернуть доступ папки» only to the owner. |
| S05-B13, S05-B14 | PASS | «Открыть» opens a PDF in the viewer, an image in the in-app viewer, and a recording in its transcript or the route choice. «К файлам» and Back restore folder, filter and file from the URL. Chromium and Firefox. Closes F-54. |
| S05-B17 | PASS | A linked page opens from the panel and from a chip, and Back restores the library. |
| S05-B18, S05-B28 | PASS | The access editor expands and collapses in the panel, and Esc returns focus to its disclosure. |
| S05-B19, S05-B20 | PASS | The non-modal folder panel and the picker's paths, reasons and foot match `DS-Files-Access`. |
| S05-B21 | PASS | Axe reports no serious or critical violations in any Files state. |
| S05-B22 | PASS | The paired captures above. |
| S05-B23, S06-B1 | PASS | Editor attachments keep their 50 MB rule and access, and the PDF viewer opens from the new library and from a direct link. |
| S05-B27 | PASS | Counts agree at 1, 2 and 5 files in the summary, footer, chips, folder panel and queue. |

Dialogue acceptance against GOST R ISO 9241-110-2016, on the running prototype: 4.3.2 PASS (each file opens in the viewer that fits it), 4.3.4 PASS (the three roles see only their controls), 4.4.1 PASS (empty states offer the upload), 4.4.3 PASS (upload, OCR and access changes are announced), 4.4.4 and 4.4.6 PASS (the drop area and queue say where files go and with which access), 4.5.4 PASS (breadcrumb and sidebar mark the folder), 4.5.5 PASS (counts agree in number), 4.5.7 PASS (the floating panels leave the table in place), 4.7.2 and 4.7.3 PASS (return keeps folder, filter and file; an interrupted upload resumes), 4.7.6 PASS (keyboard paths and focus return), 4.8.1 and 4.8.3 PASS (rejections are caught before upload and name the fix). No regressions against the accepted artboards.

**Verdict: Accepted** for screen 5 in Chromium, and in Firefox for its `@firefox` cases. F-54 and F-55 are closed. Files is Ready.
