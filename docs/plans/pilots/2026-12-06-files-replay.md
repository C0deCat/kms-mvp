# Pilot 1: Replay of the Phase 6 Files Slice

A blind UI pilot of [`$collect-requirements`](../../../.agents/skills/collect-requirements/SKILL.md) for the [collect-requirements plan](../completed/2026-12-05-collect-requirements.md) (CR-1 to CR-6). A general-purpose subagent applied the skill to the repository as it was before Phase 6 (snapshot of `382f328`, the parent of `b3a64b3`) and the six approved DS-Files board renders. It did not see [F-54](../open-findings.md), the Phase 6 acceptance, or the git history.

## Result Against F-54

F-54 found after Phase 6 closed that the file panel offers «Скачать» but not the «Открыть» of the approved Files panel, for documents and images, with a return to the same file and list position.

- **Recovered before implementation.** P6F-13 makes «Открыть» on a PDF a binding criterion. «К файлам» and browser Back return to the same folder and filter, with the file's panel open and focus on «Открыть». Its sources are DS-Files-Peek, S06-B1 and GOST 4.7.3 and 4.5.7. Q1 asked how much of the list position to restore and recommended folder, filter, scroll and the open panel through URL state.
- **Raised as a blocking question, not a criterion.** «Открыть» on images became P6F-14, pending Q2, because no desktop board specifies where an image opens. Q2 offered a new tab, an in-app viewer, or a disabled button, and recommended a new tab. Either way the gap reaches the user before the build instead of after acceptance.
- **Partial.** P6F-13 cites 4.5.7 but not 4.3.2, which F-54 also cites. The access check in both roles is covered by P6F-15 and the access rows rather than by the open row.

The record has 30 rows: S05-S1 to S05-S6, P6F-1 to P6F-23, and S06-B1 as a regression. 27 are binding, 2 are pending a question and 1 rests on an assumption. It also has a GOST coverage list, not-applicable reasons, constraints, and 15 questions with 5 assumptions.

## Pilot Feedback on the Skill

1. Board-derived criteria with no registry ID had no rule. The pilot invented `P6F-n` IDs and proposed registry rows (Q15).
2. An action that a board shows without a specified destination, such as «Открыть» on an image, had no rule. Drafting it as pending lowered it below binding.
3. Component READMEs were not listed as a source, and the skill gave no order of precedence when they contradicted an ADR and the iteration record (Q4, Q14).
4. Regressions in adjacent paths, which ADR 0062 requires, were not prompted. The pilot added S06-B1 and P6F-23 on its own.
5. In-scope boards that hand off to out-of-scope work, such as audio dropped into Files opening screen 10, had no pattern (Q5).
6. Citing GOST subclauses in every Source cell was heavy. A coverage list by subclause at the end of the record worked better.
7. The snapshot predates the skill's ADRs and linked skills, so a replay has to supply them separately. This affects only replays.

## CR-6 Review

A second, independent subagent reviewed the Phase 6 build at `f6274c8` against the collected record alone. For the pilot, it treated Q1 and Q2 as decided with their recommended option. It ran a read-only Playwright walkthrough in Chromium. It read the project's own Phase 6 acceptance only after writing its verdict. Its review is reproduced below, with headings demoted. The scratch paths it names (`pilot1/…`) were not kept.

- **CR-6 result.** The verdict cites criterion IDs and evidence. The 4.7.3 trace runs from the subclause to P6F-13, its scenario, the code and walkthrough evidence, and FAIL. The coverage challenge separates two missed obligations with binding sources (MO-1, MO-2) from three `$impeccable` and Nielsen recommendations that have none.
- **CR-4 late discovery.** MO-1 and MO-2 are recorded as missed obligations. The proposed rows go to the Files record when [F-55](../open-findings.md) is triaged and are rechecked there. R-1 to R-3 stay recommendations.
- **Project impact.** The review found that the Phase 6 Files build differs from the approved boards well beyond F-54. The project's acceptance had judged it against the short registry rows only. [F-55](../open-findings.md) tracks the triage.

## Questions the Pilot Raised

The pilot wrote these for the user with sources, options and a recommendation. They were not put to the user, because the replay concerns finished work.

- Q1. Return from a file opened in the panel (blocks P6F-13)
- Q2. «Открыть» for images and recordings (blocks P6F-14)
- Q3. Download details (P6F-15)
- Q4. Recovery from a password-protected scan (P6F-11)
- Q5. Audio dropped into Files while screens 10 and 11 are out of scope (blocks P6F-10)
- Q6. Upload destination from «Все файлы» and the empty library
- Q7. «Новая папка»
- Q8. Settings that live in Phase 7
- Q9. Who may upload, link and change access, and which seed roles to use
- Q10. Splitting F-53
- Q11. F-52 file backlinks
- Q13. Narrowing access without confirmation
- Q14. Stale component documentation (no product decision, but please confirm the precedence)
- Q15. Registry items for board-derived criteria

## The Collected Record

The record as the subagent wrote it, unchanged. Its links are relative to `docs/plans/active/`.

```markdown
### Phase 6 acceptance: Files

The workspace owner (Вика) uploads books, scans and maps into folders, sees whether search can find
their text, opens a file's side panel to open, download, link or restrict it, and sets folder access.
A member who only reads (Борис) sees the files he may open and nothing of the rest
(file library record, Scenario and Baseline).

The request came from the user in chat on 2026-12-06: "Phase 6 of the desktop prototype, the Files
slice: build and accept uploads, OCR, file access and the file panel of screen 5 (File library) on
desktop". The plan step is Phase 6, "uploads, OCR, file access and the panel".

In scope: screen 5 on desktop at 1440 px. The work covers the library, folders, the type filter,
upload by drop and by chooser, upload validation and the queue, mocked server OCR and its states,
file and folder access, the file panel with Open, Download, the file menu, linking to a page, and the
empty and error states. It also covers the hand-off from the panel to the PDF viewer and the
regression of adjacent paths that share this code.

Out of scope: the recognition route dialog, helper pairing, processing, the transcript and the recap
(screens 10 and 11, S10-*, S11-*, S08-B4). Recording rows are shown only with their state. Also out
of scope are phone layouts (ADR 0053, 0056), the Settings UI for the workspace default access and
folder visibility (screen 12, Phase 7, S12-B4), file backlinks (F-52, MVP), PDF contents (F-41) and
the Firefox second-tab startup (F-44), both in Phase 8, and a real OCR engine and server storage
(release, MVP validation scenario 4).

The work builds on Phase 5 at commit `b08cf8e`. It replaces the Phase 3 placeholder file list
(`materialPath(…, 'files')`) that S06-B1 uses today. The design baseline is the six local `DS-Files*`
boards at `382f328`. They were accepted on canvas `1796125801-cef3` and later changed by the local
density (ADR 0059) and page-surface (ADR 0060) iterations, whose Claude Design sync is pending.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| S05-S1 | Type and size are checked on drop and on «Загрузить» before any request: other files up to 50 MB, audio up to 2 GB, no archives. A rejected file never starts uploading. Accepted files upload in the background and keep going while the member moves around the workspace. The queue summary is one polite status, and a failure is announced assertively once. A new row shows the folder's access label («Как у папки»). | [S05-S1](../../prototype/specified-behaviors.md), [record S-1](../../design/iterations/2026-12-01-file-library.md#specified-behavior), [ADR 0031](../../decisions/0031-file-access-hierarchy.md), [ADR 0032](../../decisions/0032-recognition-routes-and-retries.md), GOST 4.4.3, 4.4.4, 4.7.3, 4.8.1, 4.8.8 | `S05-S1` Playwright tests run each input path separately (drop, chooser), with network request assertions and live-region counts. Tagged `@firefox`. |
| S05-S2 | OCR starts after upload with no AI connection. The row and panel show «Распознаётся · N%», updating in place. The partial state reads «Готово 38 страниц из 96, их уже находит поиск. Осталось около …», and leaving and returning keeps the progress. When OCR finishes the state becomes «Текст распознан». Search finds text on recognized pages and does not find it on pages not yet recognized. A failure states its cause. | [S05-S2](../../prototype/specified-behaviors.md), [record S-2](../../design/iterations/2026-12-01-file-library.md#specified-behavior), [DS-Files-States](../../../design/canvas/project/DS-Files-States.dc.html), US-09, GOST 4.4.3, 4.5.3, 4.7.1 | `S05-S2` test with the mocked clock and scenario `no-ai`. It asserts the intermediate percentages, runs a search before and after a page is recognized, and navigates away and back. |
| S05-S3 | A member sees only the files they can open. There are no rows, sidebar counts, header or footer totals, filter counts, linked-page chips, search results or direct-link content for the other files. Борис sees «Все файлы 3», «Правила 2» and «Карты 1», and does not see «Аудиозаписи». A folder with no openable files follows the workspace setting. A page attachment shows only to a member who can open both the page and the file, and editors get a note naming who cannot see it. The owner sees every file. | [S05-S3](../../prototype/specified-behaviors.md), [record S-3](../../design/iterations/2026-12-01-file-library.md#specified-behavior), [DS-Files-Player](../../../design/canvas/project/DS-Files-Player.dc.html), ADR 0028, ADR 0031, US-49, GOST 4.3.4, 4.8.2 | `S05-S3` tests for owner, member and reader, using the DOM, the network and a direct URL to a hidden file. The folder-visibility setting is exercised through a seed or scenario flag in both directions (Q8). |
| S05-S4 | A row's name opens the panel and focuses its heading. Esc or «Закрыть панель файла» closes it and returns focus to that row. ↑ and ↓ move between rows, Enter opens the panel, and the panel follows the selected row. | [S05-S4](../../prototype/specified-behaviors.md), [record S-4](../../design/iterations/2026-12-01-file-library.md#specified-behavior), GOST 4.4.5, 4.7.6 | `S05-S4` tests run the mouse and keyboard paths separately and assert `document.activeElement` after each step. |
| S05-S5 | «Привязать к странице» opens the picker with focus in its field. Typing filters by title, and Enter links the highlighted page and announces «Файл привязан к странице …». Pages the member cannot edit are listed disabled with the reason. Linking leaves the file's access unchanged. The linked page then appears in the panel («прикреплён к странице») and as a table chip. This closes the library part of F-53. | [S05-S5](../../prototype/specified-behaviors.md), [record S-5](../../design/iterations/2026-12-01-file-library.md#specified-behavior), [F-53](../open-findings.md), [ADR 0065](../../decisions/0065-page-database-acceptance-follow-up.md), [DS-Files-Access](../../../design/canvas/project/DS-Files-Access.dc.html), GOST 4.3.1, 4.4.5, 4.7.6 | `S05-S5` test checks the keyboard and pointer selections separately, the disabled personal note, the access label before and after, and the announcement. |
| S05-S6 | Changes in the file or folder access panel apply at once and announce «Доступ изменён». A folder change leaves files that have their own setting unchanged, and the panel says how many there are and names them. «Вернуть доступ папки» in the file menu removes the file's own setting, and the label returns to the folder's. | [S05-S6](../../prototype/specified-behaviors.md), [record S-6](../../design/iterations/2026-12-01-file-library.md#specified-behavior), GOST 4.3.4, 4.6.4, 4.8.2 | `S05-S6` test changes the folder and file access as owner and reloads as Борис to confirm the projection. |
| P6F-1 | «Все файлы» matches the board. The heading has the summary «N файлов · M МБ» with the OCR and access sentence and the actions «Новая папка» and «Загрузить». The table has the columns Название (type icon, folder · kind), Текст, Доступ, Связанные страницы (first chip and «+N»), Размер and Изменён. Sizes carry units and the footer shows the total. With the panel open, the table turns compact (no size or date) and the selected row is tinted with `aria-current`. | [DS-Files](../../../design/canvas/project/DS-Files.dc.html), [DS-Files-Peek](../../../design/canvas/project/DS-Files-Peek.dc.html), FileTable README, ADR 0051, 0059, 0060, GOST 4.3.2, 4.4.6, 4.5.4 | Paired capture at 1440 px against the board with the same seed, plus a Playwright check of the column headers and compact mode |
| P6F-2 | The sidebar «Файлы» group lists «Все файлы» and each visible folder with its count, and marks the current one. A folder opens with the breadcrumb «Файлы › Папка», and «Файлы» returns to all files. | DS-Files, DS-Files-Upload, DS-Files-Peek, GOST 4.5.4, 4.7.2 | Playwright navigation test with mouse and keyboard, plus a paired capture |
| P6F-3 | Each text state shows an icon and words that match the boards: «Есть текстовый слой», «Текст распознан», «Распознаётся · N%», «Не распознано», «Без текста», and the recording states shown read-only. The panel explains each state, for example «Подписи на карте распознаны: …», «У книги есть свой текстовый слой…» and «На изображении нет надписей…». | DS-Files, DS-Files-Peek, DS-Files-Access, DS-Files-Player, FileState README, glossary, GOST 4.4.3, 4.5.1 | Playwright text assertions per seeded state, plus a paired capture |
| P6F-4 | The type chips «Все», «PDF», «Изображения» and «Аудио», each with a count, filter the current folder. When a filter matches nothing, the board message appears: «В папке «Правила» нет аудио · Фильтр «Аудио» скрывает 4 файла этой папки.» The count includes only files the member can open. «Сбросить фильтр» restores all rows and moves focus into the table. | DS-Files, [DS-Files-States](../../../design/canvas/project/DS-Files-States.dc.html), S05-S3, GOST 4.7.5, 4.8.9 | Playwright test as owner and as Борис |
| P6F-5 | An empty workspace shows «Здесь будут книги правил, карты и записи сессий» with «Загрузить», and accepts a drop. An empty folder names its access and «Доступ к папке», and «Загрузить в «Карты»» uploads into that folder with its access. | DS-Files-States, GOST 4.4.1, 4.6.3, 4.6.7 | Playwright test with an empty seed, using the chooser and drop paths |
| P6F-6 | A member who only reads gets no «Новая папка», «Загрузить», «Доступ к папке», «Привязать к странице», «Изменить доступ» or drop target. The panel shows the access source and who may change it: «Так задано для папки «Правила». Менять доступ может Вика…». Open and Download remain. | DS-Files-Player, FilePeek `canEdit=false`, GOST 4.3.4, 4.4.5 | `S05-S3` reader test asserts the absence of each control, plus a paired capture |
| P6F-7 | Dragging files over the list shows the drop area. It names the destination folder, the 50 MB and 2 GB limits, the access new files get, and that audio first opens the route choice. Leaving the drag changes nothing. | [DS-Files-Upload](../../../design/canvas/project/DS-Files-Upload.dc.html), Dropzone README, ADR 0031 consequences, ADR 0032, GOST 4.4.4, 4.4.6 | Playwright drag events in both browsers, plus a paired capture |
| P6F-8 | The «Загрузки» panel stays until the member hides it. It shows the summary («1 загружен, 1 загружается, 2 с ошибкой»), the progress of each row, «Загружен · текст распознаётся», and each rejection with its cause and fix: the 72 MB file over the 50 MB limit, and archives. Each «Убрать» names its file, removes only that row and keeps focus inside the panel. | DS-Files-Upload, UploadQueue README, record independent review, GOST 4.4.3, 4.5.9, 4.8.3 | `S05-S1` tests check the panel text, accessible names and focus after «Убрать» and close |
| P6F-9 | A lost connection shows «Связь прервалась на N%. Загрузка продолжится сама…» with «Отменить», and the title becomes «Загрузки · 1 из 2». When the connection returns, the upload continues from N% without starting over. «Отменить» stops the upload and leaves no file row. | DS-Files-States, S05-S1 (resume), GOST 4.7.3, 4.8.6 | Playwright test with `context.setOffline` that asserts the resumed byte offset in the mock, then a separate test of cancellation |
| P6F-10 | *Pending Q5.* A dropped or chosen audio file of up to 2 GB does not start an upload. It opens the recognition route choice, the entry of S10-S1. | ADR 0032, DS-Files-Upload hint, record independent review | `S05-S1` test asserts that no upload request is made and the dialog entry opens |
| P6F-11 | A password-protected scan shows «Не распознано» in the row. The panel says «Не распознано: файл защищён паролем», explains the fix, and offers only «Заменить файл», with no «Повторить». Replacing goes through the same validation, keeps the file's links and access, and restarts OCR. | DS-Files-States, record independent review («Only «Заменить файл» remains»), phone files record item 1, GOST 4.8.3, 4.8.4, 4.5.9 (Q4) | Playwright test with an `ocr-password` seed checks the links and access before and after replacement |
| P6F-12 | The panel header shows the type icon, the name as the heading and the meta (type · dimensions or pages · size · uploader and date), then «Открыть», «Скачать» and «…». The sections follow in fixed order: Текст для поиска, Связанные страницы (with context such as «цитата, с. 181»), and Доступ (label and where it comes from). | DS-Files-Peek, DS-Files-Access, DS-Files-Player, FilePeek README, GOST 4.3.2, 4.6.4 | Paired captures of the three panel boards, plus a Playwright text check |
| P6F-13 | «Открыть» on a PDF opens it in the PDF viewer with its page and text layer rendered. «К файлам» and browser Back return to the library in the same folder and filter, with the file's panel open and focus on «Открыть» (exact restore depends on Q1). | DS-Files-Peek, [S06-B1](../../prototype/specified-behaviors.md) («returns to its entry context or the library»), phone files record item 2, GOST 4.7.3, 4.5.7 | A test proposed for the registry (Q15) checks the button and Back paths separately. Tagged `@firefox` (F-40 history). |
| P6F-14 | *Pending Q2.* «Открыть» on an image or a recording. | DS-Files-Peek, DS-Files-Access | Decided by Q2 |
| P6F-15 | «Скачать» downloads the original file under its name and extension. Every member who can open the file can download it, including Борис. A file the member cannot open has no download URL that works, and a direct request returns the generic denial (transcript-only recordings are covered by Q3). | DS-Files-Peek, DS-Files-Player, FilePeek README (phone «Open and Download»), US-49, GOST 4.3.7, 4.3.4 | Playwright `download` event checks the file name and bytes. A reader request to a hidden file's URL checks the denial. |
| P6F-16 | «…» opens the file menu, Esc closes it and returns focus to «…». When the file has its own access, the menu offers «Вернуть доступ папки» to members who may change access. The reader's menu contents depend on Q9. | DS-Files-Peek footer copy, record S-6, GOST 4.7.6 | Playwright keyboard and pointer test |
| P6F-17 | *Assumption A3.* A linked page in the panel or a table chip opens that page, and browser Back returns to the library with the same folder, filter and panel. | DS-Files-Peek, DS-Files-Player, GOST 4.7.3 | Playwright Back-navigation test |
| P6F-18 | «Изменить доступ» expands the access editor in the panel, and «Свернуть настройки доступа» collapses it. Focus stays on the disclosure. The editor says where access comes from (folder or file) and offers «Открыть файл участнику» with «Добавить», the members' levels, the owner fixed as «Владелец», and «Остальные участники». Its foot names who loses access and where («не увидят файл в папке, на странице «Вейрмут» и в поиске») and how to restore it. The row label updates, for example «Вы и Аня» with a lock. | DS-Files-Peek, DS-Files-Access, FilePeek and FileAccess READMEs, record acceptance 4.6.4, GOST 4.4.3, 4.5.2, 4.6.4 | `S05-S6` test, plus a paired capture of the open state |
| P6F-19 | «Доступ к папке» (`aria-expanded`) opens the non-modal panel «Доступ к папке «Карты»». The panel explains that the setting applies to new files and to files without their own setting, offers to add a member, shows the levels including «Может редактировать» and the level for «Все участники», and has the foot «Не изменится 1 файл со своим доступом: «Карта побережья.png»». Close or Esc returns focus to «Доступ к папке». | DS-Files-Access, AccessPanel README, S05-S6, GOST 4.4.5, 4.6.4, 4.7.6 | Playwright test checks the keyboard and pointer close separately |
| P6F-20 | Each picker result shows the page's place in the tree. The disabled personal note gives its reason («Личная заметка Ани: файлы к ней привязывает только она»). The foot says linking leaves the file's access unchanged. Esc closes the picker and returns focus to «Привязать к странице» (Assumption A2). | DS-Files-Access, PagePicker README, phone files record item 1, GOST 4.4.1, 4.6.4, 4.7.6 | `S05-S5` test |
| P6F-21 | Every Files state meets WCAG 2.2 AA. Axe reports no serious or critical violations in the library, drop area, queue, panel, both access editors and the picker. Focus stays visible and unobscured. Upload has a non-drag path. | [ADR 0018](../../decisions/0018-accessibility-standard.md), GOST 4.7.6, 4.9.1 | Axe in the Playwright harness for each state. The keyboard-only walkthrough is recorded with a trace. |
| P6F-22 | The prototype matches the six approved boards in components (FileTable, FilePeek, Dropzone, UploadQueue, PagePicker, FileState, FileAccess, AccessPanel, EmptyState, SearchFilters, Breadcrumbs), layout, copy and states, for the same roles and data at 1440 px. | [ADR 0061](../../decisions/0061-prototype-phase-design-acceptance.md), DS-Files* boards, plan phase-close checks | Paired captures for each board are recorded with the board version and the prototype commit. Any differences are fixed or become open findings. |
| S06-B1 | Regression: a PDF opened from the new library and from a direct link renders its page and text layer in both browsers. A direct link returns to the library, and search entry still returns to its results. | [S06-B1](../../prototype/specified-behaviors.md), ADR 0062 adjacent transitions | The existing `S06-B1` tests run on the new library entry in Chromium and Firefox |
| P6F-23 | Regression: editor attachments keep the 50 MB rule and follow the file's own access (S03-S11, S03-S6). If upload validation is shared with the library, the editor message and «Повторить» are unchanged. | S03-S11, S03-S6, ADR 0031, ADR 0062 | The existing `S03-S11` and `S03-S6` tests run on Chromium |

GOST coverage (`$iso-9241-dialogue-review` checklist), with the IDs that cover each subclause:
- 4.3: 4.3.1 (S05-S5), 4.3.2 (P6F-1, P6F-12), 4.3.4 (S05-S3, S05-S6, P6F-6, P6F-15), 4.3.7 (S05-S1, P6F-15).
- 4.4: 4.4.1 (P6F-5, P6F-20), 4.4.3 (S05-S1, S05-S2, P6F-3, P6F-8, P6F-18), 4.4.4 (P6F-7), 4.4.5 (S05-S4, S05-S5, P6F-6, P6F-19), 4.4.6 (P6F-1, P6F-7).
- 4.5: 4.5.1 (P6F-3), 4.5.2 (P6F-18), 4.5.3 (S05-S2), 4.5.4 (P6F-1, P6F-2), 4.5.7 (P6F-13), 4.5.9 (P6F-8, P6F-11).
- 4.6: 4.6.3 and 4.6.7 (P6F-5), 4.6.4 (S05-S6, P6F-12, P6F-18, P6F-19, P6F-20).
- 4.7: 4.7.1 (S05-S2), 4.7.2 (P6F-2), 4.7.3 (S05-S1, P6F-9, P6F-13, P6F-17), 4.7.5 (P6F-4), 4.7.6 (S05-S4, S05-S5, P6F-16, P6F-19, P6F-20, P6F-21).
- 4.8: 4.8.1 and 4.8.8 (S05-S1), 4.8.2 (S05-S3, S05-S6), 4.8.3 (P6F-8, P6F-11), 4.8.4 (P6F-11), 4.8.6 (P6F-9), 4.8.9 (P6F-4).
- 4.9: 4.9.1 (P6F-21).

Not applicable, with reasons:
- 4.7.4: access changes apply at once by design, and «Вернуть доступ папки» is the restore path.
- 4.8.10: narrowing access is explained in the panel foot instead of a confirmation. This is the record's accepted trade-off under 4.2. See Q13.
- 4.6.6 and 4.9.2 to 4.9.10: Files has no personalization.
- 4.3.6: no import format.

Review method: `$iso-9241-dialogue-review` against these IDs, using the acceptance matrix from a full run, paired captures, and a trace for each walkthrough. A Chromium or Firefox assertion counts only for its own browser and input path (ADR 0062).

Constraints:
- Tests come first and carry the registry ID in their titles. P6F rows that are not in the registry get registry IDs (S05-B1 and onward) before their tests are written (Q15).
- The complete Chromium project runs at phase close, plus the Files cases tagged `@firefox`: upload, drag, download, the PDF hand-off and the panel keys.
- Build only from the KMS Catalog components. A missing prop or a stale README (Q14) goes through `$design-system-component`.
- Any agreed departure from the boards goes through `$design-iteration` in this phase (ADR 0061).
- `tsc`, lint, Vitest, `design:check` and the staged harness validator pass.
- Record a «Prototype acceptance» section in the file library record, and update the matrix, the design status (Prototype for screen 5), the open findings and this plan.
- Commit locally. Claude Design sync stays pending.
- The vendored `$impeccable` is not edited.

Recommendations (not acceptance criteria): none adopted. `$impeccable` was not run, because no design change is proposed.

Open questions: Q1 to Q15 in questions.md. Q1, Q2, Q3, Q5, Q9 and Q15 block the rows marked pending or that depend on them. The rest can proceed on the stated recommendation unless the user objects.
```

## The Review

Reviewer: independent subagent, review only. Date: 2026-12-06.

### Versions and materials

- Acceptance record: `pilot1/record.md` («Phase 6 acceptance: Files»), sources at `382f328`. Q1 and Q2 treated as decided with option (a). Q3, Q5, Q9 and Q15 treated as not decided; the clauses that depend on them are left out of the verdict. Q4, Q6, Q7, Q8, Q10, Q11, Q13 and Q14 proceed on their recommendation, as the record states.
- Reviewed commit: HEAD `f6274c8` (Phase 6 code from `b3a64b3`, unchanged since). Baseline for behavior: Phase 5 `b08cf8e` (the placeholder file list).
- Design baseline: local boards `design/canvas/project/DS-Files*.dc.html` and their renders `design/.shots/canvas/DS-Files*.png` (DS-Files, -Upload, -Peek, -Access, -Player, -States).
- Implementation evidence: `docs/prototype/acceptance-matrix.md` (generated at `d7474b5`), `tests/e2e/screen-05.spec.ts`, `tests/e2e/phase-6-fixtures.ts`, `tests/e2e/phase-4-continuation.spec.ts`, `apps/web/src/files/*`, `apps/web/src/discovery/pdf.tsx`, `apps/web/src/mocks/files.ts`, `packages/ui/src/{FilePeek,FileState,UploadQueue,FileTable}`.
- Own walkthrough: a read-only Playwright script against the dev server (Chromium, 1440 × 1000, scenarios `owner`, `member` = Борис, `reader` = Аня), with traces in `pilot1/walk/results/`. Scripts: `pilot1/walk/walk1.spec.mjs.txt`, `walk2.spec.mjs.txt`, `walk3.spec.mjs`. Firefox was not walked. Axe was run on the library and the PDF panel only.

Important context: the record is dated 2026-12-06 and was collected from `382f328`, while the build `b3a64b3` is from 2026-12-04. The implementation was not built against this record, so this review measures it against requirements it never saw. The S05 matrix rows say PASS because they test the short registry wording, not the record's longer criteria.

### Criterion status

| ID | Status | Evidence |
| --- | --- | --- |
| S05-S1 | NOT_VERIFIED | `screen-05.spec.ts:6` tests only the chooser path. It has no drop path, no network-request assertions, no live-region counts and no size-limit cases, and it does not check «Как у папки». Code validates before any request (`library.tsx:138-158`). The walkthrough rejected a 72 MB PDF and a .zip before a row was created. A new row shows «Как у папки» (walk2 `row`). The queue progress is fixed at 20 % (`library.tsx:589`), which belongs under P6F-8. |
| S05-S2 | FAIL | The partial state reads «Распознано страниц: N из M» (`library.tsx:535`, asserted at `screen-05.spec.ts:28,30`). The record requires «Готово 38 страниц из 96, их уже находит поиск. Осталось около …». No test searches before a page is recognized or navigates away and back. Row «Распознаётся · N%» is correct (FileState). |
| S05-S3 | FAIL | Борис sees «Все файлы 1», «Правила 1» (walk1 `member-sidebar-files`; asserted as «Все файлы 1» in `screen-05.spec.ts:56` and `screen-01.spec.ts:72`). The record requires «Все файлы 3», «Правила 2», «Карты 1». For non-managers, folders with no openable files are always hidden and ignore `showEmptyFolders` (`mocks/files.ts:287-290`). No scenario flag switches it (Q8 (a)). There is no direct-URL test. The editor note does not name who cannot see the file: the picker says only «Участникам нужен доступ и к странице, и к файлу.» |
| S05-S4 | NOT_VERIFIED | The keyboard path passes: ↓, Enter, heading focus, Esc returns to the row (`screen-05.spec.ts:59-77`). Not checked: ↑, heading focus after a mouse click, and "the panel follows the selected row". Arrows move focus only (`library.tsx:332-340`). |
| S05-S5 | NOT_VERIFIED | `screen-05.spec.ts:79` covers focus in the picker, filtering, Enter and the announcement, plus the link in the panel. Not covered: pointer selection, a disabled page with its reason, the access label before and after, and the table chip. |
| S05-S6 | FAIL | The folder panel gives only a count, with a wrong plural: «Свой доступ сохранят 3 файлов.» (`library.tsx:631`, `screen-05.spec.ts:107`). It does not name the files. «Вернуть доступ папки» sits in the access editor, not in the file menu (`library.tsx:513-523`), and no file menu exists (P6F-16). The projection check as Борис passes. |
| P6F-1 | FAIL | Summary «Файлов 2 · 87 МБ. Текст сканов распознаётся для поиска.» has no access sentence, and its form differs from «N файлов · M МБ» (walk1 `summary`). The footer shows «Файлов N» with no size total (`FileTable/index.tsx:136`). Column headers match (walk1 `headers`). Compact mode and `aria-current` exist (`FileTable/index.tsx:50-80`). No paired capture. |
| P6F-2 | FAIL | The breadcrumb reads «Все файлы › Правила» (walk2 `breadcrumb`), but the boards show «Файлы › Правила». The sidebar lists folders with counts and marks the current one. No navigation test. |
| P6F-3 | FAIL | The OCR error label is «Не удалось распознать скан», not «Не распознано» (`library.tsx:47`). The PDF panel has no «У книги есть свой текстовый слой…» (walk1 `peek-text`). An image shows «В очереди / Распознано страниц: 0 из 3» instead of the map or image explanations (walk2 `img-peek`). |
| P6F-4 | FAIL | Chips are «Документы», not «PDF» (`library.tsx:35`). Zero-count chips are disabled (walk2 `chips`), so the board's no-match state cannot be reached. The empty text «Нет файлов этого типа» has no «Сбросить фильтр» (`library.tsx:343-351`). |
| P6F-5 | FAIL | The empty workspace shows «В пространстве пока нет файлов» and the empty folder «В папке пока нет файлов» (walk2 `empty-folder`). Neither has the board copy, the access note or «Загрузить в «Карты»». |
| P6F-6 | FAIL | Борис and Аня (workspace reader) get «Загрузить» and a drop target on «Все файлы» (walk1 `member-actions`, `reader-actions`). The cause is `canUpload = folder ? manage : !!result.data` (`library.tsx:94`), and the mock accepts root uploads from anyone (`mocks/files.ts:431-437`). The panel lacks «Так задано для папки «Правила». Менять доступ может Вика…» and shows «У файла свой доступ.» (walk1 `member-peek`). «Скачать» is missing on PDFs (see P6F-15). On non-PDF files `canEdit={!item.pdf}` shows «Привязать к странице» to readers. |
| P6F-7 | NOT_VERIFIED | The copy names the folder, both limits, the access and the audio choice (`library.tsx:382-391`). No drag-event test exists in either browser, and there is no paired capture. |
| P6F-8 | FAIL | Rejections give «Файл должен быть не больше 50 МБ.» and «Этот формат файла не поддерживается.» (walk3 `queue`). They lack the 72 MB size, the fix and the archive message. Progress is fixed at 20 %. Done rows show «Загружен», not «Загружен · текст распознаётся». «Убрать» names its file, removes one row and keeps focus in the panel (walk3), so those parts pass. |
| P6F-9 | FAIL | Offline, the row shows «Загружается… 20%» (`screen-05.spec.ts:16`). There is no «Связь прервалась на N%…», no «Отменить» and no «Загрузки · 1 из 2». Resume re-sends the whole file with no byte offset (`uploads.ts:24-32`). |
| P6F-10 | Excluded (Q5) | — |
| P6F-11 | FAIL | The row label is «Не удалось распознать скан» and the panel says «Следующая страница защищена паролем.» (`library.tsx:47,534`). The fix explanation is missing. «Заменить файл» works and OCR restarts (`screen-05.spec.ts:125-135`). No test checks that links and access are kept. |
| P6F-12 | FAIL | The meta is «Все файлы · 46 МБ»: folder or view name and size only, with no type, pages, uploader or date (walk1 `peek-meta`; `library.tsx:422`). PDFs have no «Скачать», and no file has «…». Links have no context («цитата, с. 181»). |
| P6F-13 | FAIL | See the GOST 4.7.3 trace below. «К файлам» goes to the library root with no panel, and focus lands on the skip link (walk1). Back restores the folder but not the filter or the panel, and focus is not on «Открыть» (walk2). |
| P6F-14 | FAIL (image part, Q2 (a)) | A PNG panel has no «Открыть» (`canOpen={!!item.pdf \|\| item.kind === 'audio'}`, `library.tsx:423`; walk2 `img-open-buttons` = «Скачать»). Recordings are deferred by Q2. |
| P6F-15 | FAIL | PDFs have no «Скачать» for anyone (`library.tsx:426-428` passes `undefined` for `item.pdf`, and `FilePeek` hides the button; walk1 owner and Борис). DS-Files-Player shows it to Борис. Images download. Nothing checks the denial for a hidden file's URL. Transcript-only recordings are excluded (Q3). |
| P6F-16 | FAIL | There is no «…» menu. `FilePeek/index.tsx:64` hides it when `onClose` is set without `menuHref`, and the library passes none. The reader's menu contents are excluded (Q9). |
| P6F-17 | Not binding (Assumption A3); observed FAIL | The library never writes the selected file to the URL (`library.tsx:129-137`), and the filter lives only in state (`library.tsx:71`). Back cannot restore them. |
| P6F-18 | FAIL | The editor offers only «Кто может открыть файл» (Все участники / Только вы) and per-member selects (walk2 `access-editor`). It has no «Открыть файл участнику» or «Добавить», no owner «Владелец», no «Остальные участники» and no foot naming who loses access. The trigger does not become «Свернуть настройки доступа». Esc inside the editor drops focus to BODY (walk2 `focus-after-esc-access`). |
| P6F-19 | FAIL | It opens a modal `<dialog>` (`dialog.tsx:17`; walk2 `folder-modal` = true) titled «Доступ к папке», not «Доступ к папке «Карты»». The trigger has no `aria-expanded` (walk1). The panel has no explanation, no member addition, no «Может редактировать», and the foot reads «Свой доступ сохранят 0 файлов.» Esc returns focus to «Доступ к папке» (walk1), which passes. |
| P6F-20 | FAIL | Results show titles only, with no place in the tree (walk2 `picker`). The disabled reason is the generic «У вас нет права редактировать эту страницу». The foot does not say that access is unchanged. Esc returns focus to «Привязать к странице» (walk2), but that is Assumption A2 and not binding. |
| P6F-21 | NOT_VERIFIED | No Phase 6 test calls the `axe` fixture. My axe runs found 0 violations on the library and the PDF panel only. Queue, drop area, editors and picker are unchecked, and no keyboard-only trace exists. See also MO-2. |
| P6F-22 | FAIL | No paired captures are recorded. The seed differs from the boards (2 files against 9, «Карты 0»), and the differences listed above are visible. |
| S06-B1 | PASS | `phase-4-continuation.spec.ts:18-28` now opens the PDF through the panel's «Открыть», and the direct link renders with its text layer. The matrix row shows it passing in Chromium and Firefox. The search return passes in Chromium (`screen-06` S06-B1). «К файлам» returns to the library, which meets S06-B1's "or the library". |
| P6F-23 | PASS | The S03-S11 and S03-S6 matrix rows pass in Chromium (matrix at `d7474b5`, after the build). |

Summary: 19 FAIL, 6 NOT_VERIFIED, 2 PASS, 1 excluded, 1 non-binding.

### GOST trace: 4.7.3 Resuming interrupted work

1. **Subclause.** 4.7.3: users can decide where to resume an interrupted dialogue.
2. **Record criteria.** The coverage list maps 4.7.3 to S05-S1, P6F-9, P6F-13 and P6F-17. P6F-13 is the panel-to-PDF hand-off, made binding by Q1 (a): restore the folder, filter, scroll and open panel, with focus on «Открыть», through URL state.
3. **Scenario.** Вика is in «Правила» with the «Документы» filter. She opens «PHB 2024.pdf» in the panel, presses «Открыть», reads, then returns by «К файлам» and, separately, by browser Back.
4. **Evidence.**
   - «К файлам» uses `previous ?? library`, where `library = materialPath(workspace, 'files')` (`pdf.tsx:98-112`). The walkthrough ended at `/w/campaign/page/files?scenario=owner` with no panel and focus on the skip link.
   - Back returned to `/w/campaign/page/rules-files?scenario=owner`. The panel was closed, the filter was reset to «Все», and focus was on the skip link. Selecting a row calls `setSelected` without changing the URL (`library.tsx:129-137`), and `kind` is component state (`library.tsx:71`).
   - No registry item or test covers it. The registry ID is pending Q15.
5. **Status.** P6F-13 FAIL. P6F-9 also fails under 4.7.3, because an interrupted upload restarts from zero. The matrix still lists S05-S1 against 4.7.3 as PASS, because its test only checks that the upload eventually completes.

### Coverage challenge

#### Missed obligations (binding source applies, the record left it out)

- **MO-1. Russian number agreement in counts (GOST 4.5.5, boards DS-Files, DS-Files-Access).**
  - The boards use agreed forms: «9 файлов · 323 МБ», «2 файла · 15 МБ», «Не изменится 1 файл со своим доступом».
  - The record has no row for count wording. P6F-1 even writes the template «N файлов», which allows «2 файлов».
  - Observed: «Свой доступ сохранят 3 файлов.» and «…0 файлов.» (`library.tsx:631`), and «Файлов 1» in the table footer.
  - Why it is binding: 4.5.5 is a checklist subclause that applies to every count on screen 5, and the boards show the required forms.
  - Proposed row: "Every count on screen 5 agrees in number with its noun (1 файл, 2 файла, 5 файлов)", verified by a Playwright text check at 1, 2 and 5.
- **MO-2. Esc in the file access editor loses focus (GOST 4.7.6; ADR 0018, WCAG 2.2 SC 2.4.3 Focus Order).**
  - The record sets Esc and focus return for the panel (S05-S4), the menu (P6F-16), the folder panel (P6F-19) and the picker (P6F-20). It says nothing for the inline file access editor, which the implementation also closes with Esc.
  - Observed: focus goes to BODY (`library.tsx:409-411` closes the editor without restoring focus).
  - Why it is binding: ADR 0018 makes WCAG 2.2 AA binding, and 4.7.6 is in the record's coverage list. P6F-21 checks only visible and unobscured focus, not focus order after a close.
  - Proposed row: "Esc or «Свернуть настройки доступа» closes the editor and returns focus to its disclosure", verified with `document.activeElement`.

#### Recommendations (heuristic only, no binding source)

- **R-1. Name the destination on «Загрузить» inside a folder** (for example in the accessible name «Загрузить в «Правила»»).
  - Heuristic: impeccable rubric, Nielsen 1 (visibility of system status) and the working-memory rule. The member should not have to remember which folder receives the file.
  - Why it is not binding: DS-Files-Upload shows a plain «Загрузить» inside a folder. Only the empty-folder state names the folder, and the drop area already does. Adopting it would change the board.
- **R-2. Add Home and End keys and type-ahead to the file list.**
  - Heuristic: Nielsen 7 (flexibility and efficiency) for long libraries.
  - Why it is not binding: S05-S4 and the boards specify only ↑, ↓ and Enter. GOST 4.3.5 asks for shortcuts only "where practical", and no board or registry item makes them a requirement.
- **R-3. Give the file panel one clear primary action when «Открыть» is absent.**
  - Heuristic: visual hierarchy in the cognitive-load checklist. A recording with a local route, for example, shows only a secondary «Скачать».
  - Why it is not binding: Q2 decides the actions. The boards always show «Открыть» as primary, so this would only matter for a state the boards do not show.

Subclauses missing from both the coverage and the N/A lists: 4.3.3, 4.3.5, 4.4.2, 4.5.5 (MO-1), 4.5.6, 4.5.8, 4.6.1, 4.6.2, 4.6.5, 4.7.7, 4.7.8, 4.8.5 and 4.8.7. Most are plausibly N/A, but the record does not say so. The record's N/A note for 4.9.2 to 4.9.10 ("no personalization") does not fit 4.9.6 (choice of dialogue procedures). Drop and chooser are two procedures, and the record already requires both.

### Verdict

**Changes Required.**

The review confirms new violations in the Phase 6 code.

| Group | Criteria | Cause |
| --- | --- | --- |
| Return and resume (4.7.3) | P6F-13, P6F-9 | The library returns to its root, and an interrupted upload restarts from zero. |
| Reader projection and controls (4.3.4) | S05-S3, P6F-6 | Readers get «Загрузить» on «Все файлы», the counts differ from the record, and the access source is missing. |
| Missing panel actions | P6F-12, P6F-14, P6F-15, P6F-16 | No «Скачать» on PDFs, no «Открыть» on images, no «…» menu. |
| Access editors | S05-S6, P6F-18, P6F-19 | The modal folder dialog, the missing member list and the unnamed overrides. |
| Board copy and states | S05-S2, P6F-1 to P6F-5, P6F-8, P6F-11, P6F-20, P6F-22 | The copy and states differ from the boards. |

Most failures come from a gap between the build and the boards, not from regressions against Phase 5. S06-B1 and P6F-23 pass. To accept, the slice also needs the NOT_VERIFIED rows (S05-S1, S05-S4, S05-S5, P6F-7, P6F-21) covered by tests. The two missed obligations, MO-1 and MO-2, should be added to the record before rechecking. P6F-10, the Q3, Q9 and Q15 parts, and the Assumption rows (P6F-17, A2) are outside this verdict.

Recheck:
- P6F-13: Playwright with the «К файлам» and Back paths separately, asserting the URL's folder, filter and file and `document.activeElement` = «Открыть».
- P6F-6: reader test asserting `getByRole('button', {name: 'Загрузить'})` has count 0 on «Все файлы».
- P6F-15: a `download` event for «PHB 2024.pdf» as Борис.
- MO-1: text checks at 1, 2 and 5 files.
- MO-2: `activeElement` after Esc in the access editor.

### Comparison with the project's own records (written after the verdict)

See the section appended below, after reading `docs/plans/open-findings.md` and the «Prototype acceptance» section of the file library record.

#### Appended after the verdict: the project's own Phase 6 acceptance

The file library record's «Prototype acceptance» gives **Accepted for the tested registry paths**, with screen 5 left Partial. One open finding, F-54 ("Open uploaded documents and images", Phase 8), defers «Открыть» for uploaded files and the return to the same file and list position.

| Topic | Project's acceptance | This pilot |
| --- | --- | --- |
| Open and return | F-54 covers part of P6F-13 and P6F-14 | It does not cover the PDF-reader fixture's «К файлам» going to the root, or Back losing the filter and the panel. |
| «Скачать» on PDFs (P6F-15) | Not recorded | FAIL |
| «…» menu (P6F-16) | Not recorded | FAIL |
| Reader «Загрузить» on «Все файлы» (P6F-6) | Not recorded | FAIL |
| Folder access as a modal dialog (P6F-19) | Not recorded | FAIL |
| Access-editor scope (P6F-18) | Not recorded | FAIL |
| Board copy (S05-S2, P6F-3 to P6F-5, P6F-8, P6F-11) | Not recorded | FAIL |
| Upload resume from zero (P6F-9) | Not recorded | FAIL |
| MO-1 (number agreement) | Not recorded | Missed obligation |
| MO-2 (focus loss in the access editor) | Not recorded | Missed obligation |
| Board comparison | Two captures, `s05-file-peek.png` and `s05-ocr-progress.png` | Not a pair per board, so P6F-22 cannot pass. |

The difference comes from the basis. The project accepted against the short registry rows (S05-S1 to S05-S6), which its tests satisfy. The record turns the boards into binding rows, so the gap between the boards and the build becomes failures. Under ADR 0061 these should have been fixed or listed as open findings before phase close.

### Workflow observations

1. **The record came after the build.** The record (2026-12-06, from `382f328`) is newer than the build (`b3a64b3`, 2026-12-04). A reviewer cannot tell which failures are real defects and which are criteria the builder never agreed to. The skill should require the record's commit to come before the implementation commit, or the review should label rows "added after the build".
2. **Reused registry IDs carry two meanings.** S05-S1 to S05-S6 have the short registry text in the matrix (PASS) and a longer text in the record (for example Борис's counts 3/2/1). The skill says "reuse a registry ID when the row is that item", but these rows say more than the registry item. The matrix PASS cannot be reused, and nothing says which text wins.
3. **The status of pending, assumption and recommended rows is unclear.** The record says that Q4, Q6 to Q8, Q13 and Q14 "proceed on the stated recommendation unless the user objects", which makes them binding by default. Then Q7 (b), hiding «Новая папка», contradicts P6F-1, which requires «Новая папка». Assumption rows (P6F-17, A2 in P6F-20) have no stated status. Neither skill says whether an assumption is binding at review.
4. **Long rows.** Many rows bundle five to ten observable clauses, so one clause decides the whole row, and partial passes (S05-S4, P6F-8, P6F-19) are lost. A per-clause sub-status or shorter rows would make the verdict more informative.
5. **Seed data is not a criterion.** Board-derived rows quote board data (the 72 MB file, Борис's counts, «Карта побережья.png»), but no row requires a seed that reproduces the boards. P6F-22 implies one ("same roles and data"). It is unclear whether a count mismatch is a defect or a seed choice. I treated it as a defect, because the record quotes the numbers.
6. **The verification column names tests that do not exist yet** (registry IDs wait on Q15). The line between NOT_VERIFIED and FAIL then depends on whether the reviewer runs a walkthrough. I ran a scratch Playwright walkthrough to turn several "untested" rows into demonstrated FAILs. The skill could say that a reviewer's own traced walkthrough is acceptable evidence for FAIL but not for PASS.
7. **"Add it to the record" conflicts with a review-only role.** The dialogue skill says to report a missed obligation, add it to the record and check the affected scope. A read-only reviewer can only propose the row.
8. **The N/A list is too coarse.** "4.9.2 to 4.9.10: no personalization" sweeps in 4.9.6 and 4.9.7, which are not about personalization. About 13 subclauses appear in neither the coverage list nor the N/A list. The checklist step would be easier to audit if every subclause had to appear in one of the two.
