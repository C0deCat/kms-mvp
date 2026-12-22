# Specified Behavior Registry

Every desktop `SPECIFIED` item from the iteration records, with an ID that tests and acceptance use ([ADR 0056](../decisions/0056-prototype-as-application-base.md)). Each row summarizes the item. The full text is in the linked record and stays authoritative.

- **ID.** `S<screen>-<item>`. Items numbered S-n in a record keep the number. Items written as prose get `B` numbers in record order. A Playwright test title starts with the ID, for example `S07-S3 the skeleton appears only after 300 ms`.
- **Check.**
  - `auto`: a Playwright test in `tests/e2e/`.
  - `manual`: a recorded walkthrough with a trace or video, when a test cannot judge the outcome alone.
  - `release`: depends on a real server, account or device, and stays `SPECIFIED` until the release.
- **Phase.** The phase of the [prototype plan](../plans/completed/2026-12-02-prototype.md) that builds and tests it.

Phone items are out of scope for the prototype and are not listed.

## 13 · Sign-in and Invitation

[Sign-in record](../design/iterations/2026-12-01-sign-in.md#specified-behavior)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S13-S1 | The Google window keeps the button focused and inert and announces the state. Closing or failure focuses «Повторить вход». Sign-in lands on the target of the link. | 4.4.3, 4.7.6 | auto | 2 |
| S13-S2 | An invitation is bound to its address, single-use and valid 7 days. Accepting opens the home. Another address shows the mismatch. Declining or cancelling invalidates the link. | 4.3.4, 4.8.2 | auto | 2 |
| S13-S3 | Revocation applies on the next request. An open tab shows the revoked card on its next navigation or save and says when edits were lost. The workspace leaves search, links and the switcher. | 4.3.4, 4.8.2 | auto | 2 |
| S13-S4 | Revoked and expired states name only a workspace the person knew, with no pages, members or counts. | 4.3.4 | auto | 2 |

## 1 · Workspace Home

[Workspace home record](../design/iterations/2026-12-02-workspace-home.md#specified-behavior)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S01-B1 | The switcher opens with focus on the current workspace. ↑ and ↓ move, Enter switches. Escape and an outside click close and return focus. Switching reloads the home, sidebar and search scope. | 4.7.2, 4.7.6 | auto | 2 |
| S01-B2 | «Создать пространство» is enabled for a non-empty name. The dialog cannot close while the server works. Success focuses the new home's heading. Failure keeps the input. | 4.7.2, 4.8.3 | auto | 2 |
| S01-B3 | The confirmation and welcome banners show once. Dismissal is remembered per member and workspace. | 4.9.1 | auto | 2 |
| S01-B4 | Confirm reset with Cancel focused and persist confirmation immediately. | 4.8.10 | auto | 2 |
| S01-B5 | Only authorized editors publish the default for new members. | 4.7.7 | auto | 2 |
| S01-B6 | Save personal half and full widget widths per workspace. | 4.9.8 | auto | 2 |

## 7 · Workspace Search

[Workspace search record](../design/iterations/2026-12-01-workspace-search.md#specified-behavior)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S07-S1 | Switching the workspace reruns the query, updates the heading, label and URL `?ws&q&type`, removes stale results, keeps the type filter and clears tags. | 4.7.2, 4.7.6 | auto | 3 |
| S07-S2 | Results replace the list in one step. The skeleton appears only after 300 ms. The count is announced once. | 4.4.3, 4.5.3 | auto | 3 |
| S07-S3 | After 5 s a slow notice with «Отменить» keeps the previous results. Reference services time out at 4 s. Late entries append at the end with an announcement, never above the focused item. | 4.5.3, 4.7.3 | auto | 3 |
| S07-S4 | Opening a source goes to the passage in the same tab. Reference entries open a new tab and say so. «← К результатам» and Back restore the query, filters, expansion and scroll for 30 minutes and return focus to the opened action. | 4.7.3, 4.8.9 | auto | 3 |
| S07-S5 | «Повторить» queries only the failed service, shows «Повторяем…», keeps workspace results in place, and announces the added entries or the time of the last attempt. | 4.8.9 | auto | 3 |
| S07-S6 | The suggested query runs in the same workspace with the same filters and keeps the typed query in history. «Показать все типы» and «Сбросить фильтр» keep the query. | 4.8.9 | auto | 3 |
| S07-S7 | «Подключить ключ» opens the AI key settings, and «Вернуться к поиску» reruns the search. «Не показывать» is stored per member and can be undone. Non-editors do not see the notice. | 4.7.3, 4.9.1 | auto | 3 |
| S07-S8 | Cross-language search works both ways, with «Найдено в тексте на другом языке» and marks on the matched passage. | 4.5.2 | auto | 3 |
| S07-S9 | Without AI, the empty-result tip omits the advice to describe the situation in your own words. | 4.6.1 | auto | 3 |
| S07-S10 | Ctrl K focuses and selects the field. An empty query does nothing. Focus stays in the field. The skip link, the full tab order, toggle filters, list keys and the focus ring work as specified. | 4.5.8, 4.7.6, 4.9.7 | auto | 3 |
| S07-S11 | Restricted material leaves no row, count, page, comment or placeholder. A member without the original sees a house rule without «Заменяет». House rules stay first under every sort. | 4.3.4, 4.8.1 | auto | 3 |
| S07-S12 | The English interface uses the copy table and wraps the same way. | 4.5.2 | manual | 3 |
| S07-B1 | Ordinary quotes link authorized search results to the citing block and exact passage. | 4.7.8 | auto | 3 |

## 6 · PDF Viewer

[PDF viewer record](../design/iterations/2026-12-01-pdf-viewer.md#specified-behavior), [second iteration](../design/iterations/2026-12-01-pdf-viewer.md#second-iteration-components), [third iteration](../design/iterations/2026-12-01-pdf-viewer.md#third-iteration-toolbar-and-contents)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S06-B1 | From search, the PDF opens at the matching page with focus on the passage. Back restores query, scope, filters, scroll and focus. A direct link returns to its entry context or the library. Direct and library entry render the page and text layer. When the document loader does not finish within ten seconds, it cancels the attempt and offers Retry. | 4.4.3, 4.7.6, 4.8.3 | auto | 3 |
| S06-B2 | Page entry and contents navigate within the document. An out-of-range page is rejected and the current page stays. | 4.8.3 | auto | 3 |
| S06-B3 | Keyboard selection supports arrows and Enter to anchor, extend, and confirm a region. Pointer selection preserves canvas width and scroll during first and replacement drags. Escape during a replacement restores the confirmed region. Clearing the selection or leaving region mode discards any pending rectangle. | 4.7.6, 4.9.1 | auto | 3 |
| S06-B4 | The selection survives composing and retrying a failed comment. Private comments follow owner access, and group comments need file access. | 4.8.3, 4.3.4 | auto | 3 |
| S06-B5 | Copy confirms only after success and shows paste guidance. Pasting carries the excerpt or selected rectangle, file and page. Reopening restores the original region. The editor assigns Replaces. | 4.4.3 | auto | 4 |
| S06-B6 | On access loss, cached content, selection and comments are cleared before the generic denial. | 4.3.4 | auto | 3 |
| S06-B7 | «Отменить» closes the comment form, discards the draft and returns focus to «Комментировать». | 4.7.2, 4.7.6 | auto | 3 |
| S06-B8 | Hover on the toggle or the right edge, focus and click open the contents overlay. The list remains usable during loading, after rendering, and with a selection. Escape or leaving closes it and returns focus to the toggle. | 4.7.6 | auto | 3 |
| S06-B9 | Focus enters the contents tree on the current item. Arrows move, and Left and Right collapse and expand. Clicking a branch chevron toggles its children on the current page. Clicking the section title navigates. | 4.7.6 | auto | 3 |
| S06-B10 | Pinning is stored per member and device. With contents pinned, a selection moves them to the overlay, and clearing it returns them. | 4.9.1 | auto | 3 |
| S06-B11 | The page field accepts 1 to N, and Enter moves to that page. | 4.8.3 | auto | 3 |

## 3 · Note Page and Editor

[Note page record](../design/iterations/2026-12-01-note-page.md#specified-behavior)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S03-S1 | Arrows move between blocks, Tab leaves the body, Ctrl+/ opens the block menu, Esc closes menus and returns focus, Alt+Shift+↑/↓ moves the block. Handles are out of the tab order. | 4.4.5, 4.7.6 | auto | 4 |
| S03-S2 | «/» opens the insert menu and the block becomes its combobox, with the query typed after the slash and `aria-activedescendant` ([ADR 0071](../decisions/0071-inline-slash-query-and-board-pointer.md)). Enter inserts, Esc leaves «/» as text, and no match says «Нет такого блока». | 4.4.5, 4.7.6 | auto | 4 |
| S03-S3 | Changes save within 1 s with a polite «Сохраняется…» and «Сохранено». Offline edits queue and send in order. A conflict keeps the later version. Ctrl+Z undoes in the session. | 4.4.3, 4.8.3 | auto | 4 |
| S03-S4 | Access changes apply at once and announce «Доступ изменён». Inheritance, the more-open warning, and moving a page follow the record. | 4.7.3 | auto | 4 |
| S03-S5 | A reader's «Может читать» opens a read-only panel with their own level and the owner only. | 4.7.3 | auto | 4 |
| S03-S6 | Restricted material leaves no trace in the page, snippets, backlinks, views, counts, call numbers, exports, dates and links. | 4.3.4, 4.8.1 | auto | 4 |
| S03-S7 | Without access to the original, a house rule shows the excerpt and «Заменяет», «Источник недоступен», and no link. | 4.3.4 | auto | 4 |
| S03-S8 | A personal note shows with a lock in its owner's tree and is absent for others until shared. | 4.3.4 | auto | 4 |
| S03-S9 | Pasting a reference creates a quote with «Роль: нет» and announces «Цитата вставлена». | 4.4.3 | auto | 4 |
| S03-S10 | Duplicating, converting or copying a restricted block keeps its audience. A block link outside the audience opens the page without it. | 4.3.4 | auto | 4 |
| S03-S11 | Files up to 50 MB upload. A larger one fails with the message and «Повторить». Attachments follow the file's own access. | 4.8.3 | auto | 4 |
| S03-S12 | An editable note always ends in an empty text line that accepts text and «/». Reuse an existing unrestricted empty text block. Inserting content keeps one continuation at the end, including after a quote, attachment, card, and linked view. Opening a page does not save a block, and readers have no continuation field. | 4.3.7, 4.4.1, 4.7.6 | auto | 4 |

The [later user review](../decisions/0065-page-database-acceptance-follow-up.md) adds prototype rechecks for the visible slash and dismissal, in-place titles, movable child-page blocks, backlink layout, and the standalone file controls. The [open findings](../plans/open-findings.md) track the rechecks separately from the earlier matrix results.

## 8 · Session Plan

[Session plan record](../design/iterations/2026-12-01-session-plan.md#specified-behavior)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S08-B1 | Enter on a Sessions row opens its peek. Expand opens the same record. Close returns to the row. The template copies the outline, gives a new ID and names the recording link. | 4.5.7, 4.7.6 | auto | 4 |
| S08-B2 | The slash menu opens the card picker with focus in search. Arrows and Enter select. Escape closes one level and returns focus. The card references the record by ID. | 4.7.6 | auto | 4 |
| S08-B3 | A linked view filters to the session, keeps the surrounding blocks on apply or cancel, edits the source only for authorized members, and omits what the reader cannot open. | 4.7.2, 4.3.4 | auto | 4 |
| S08-B4 | The dashed link offers to create a recording named after it. Cancel returns focus to the link. Create resolves it. A duplicate name asks to link the existing file. | 4.8.1, 4.8.3 | auto | 6 |
| S08-B5 | «Открыть экран мастера» opens or creates the session's board, and «К плану» returns. Accepted on screen 9 as S09-B1. | 4.7.2 | auto | 7 |

## 4 · Record Database and Entity Card

[Record database record](../design/iterations/2026-12-01-record-database.md#specified-behavior), [AI connection and peek record](../design/iterations/2026-12-02-ai-connection-and-peek.md#specified-behavior)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S04-B1 | A row opens a non-modal peek. Expand opens the same record. Close or Back restores the view, filter, sort, offset, selection and row focus. | 4.5.7, 4.7.2 | auto | 5 |
| S04-B2 | Search and temporary filters stay in the view context. Saving keeps named filters, sorts, group and properties. Nested AND/OR groups apply in order. Open, scrolling and the footer are reachable by keyboard. Select-all covers visible authorized rows. The selection bar shows the count, offers property editing and duplication, and lets the user clear the selection. | 4.3.2, 4.7.2, 4.7.6, 4.9.1 | auto | 5 |
| S04-B3 | The title stays first. Properties, resize, reorder, wrapping and sorts work beside the peek. A new record gets its own ID and the template's defaults. Editing the template affects only later records. | 4.7.2 | auto | 5 |
| S04-B4 | Permissions apply before tables, search, calculations, embeds, pickers and draws. Restricted properties and rows leave no trace. Edits are authorized separately. | 4.3.4, 4.8.1 | auto | 5 |
| S04-B5 | A draw uses eligible rows with a positive weight and a link, in proportion to weight, with one result per draw. With no eligible row the action is unavailable and the board explains why. | 4.8.1, 4.8.3 | auto | 5 |
| S04-B6 | The resize separator takes focus. Left and Right change 5%, Home and End jump to 30% and 70%, `aria-valuenow` follows, and the width is stored per person and device. | 4.7.6, 4.9.1 | auto | 5 |
| S04-B7 | Opening focuses the peek title. Escape or close returns focus to the row's Open. «Открыть как страницу» keeps scroll and unsaved edits. Edits save as on the page. | 4.7.6 | auto | 5 |
| S04-B8 | A reader's peek has no edit targets and leaves out what they cannot open. | 4.3.4 | auto | 5 |
| S04-B9 | Validate and persist all US-04 property types with automatic timestamps. | 4.8.8 | auto | 5 |
| S04-B10 | Configure one-way and mirrored links with selectable chip fields. | 4.6.4 | auto | 5 |
| S04-B11 | Recalculate type-specific rollups on accessible targets. | 4.3.3 | auto | 5 |

## 5 · File Library

[File library record](../design/iterations/2026-12-01-file-library.md#specified-behavior)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S05-S1 | Type and size are checked before upload: 50 MB, audio 2 GB. Uploads run in the background and resume. The summary is polite, a failure is announced once. New files take the folder's access. | 4.4.3, 4.7.3 | auto | 6 |
| S05-S2 | OCR starts after upload without AI. Pages become searchable as they are recognized. Progress updates in place, with the cause of a failure. | 4.4.3 | auto | 6 |
| S05-S3 | A member sees only files they can open, with no rows, counts or links for the others. Empty folders follow the workspace setting. Page attachments need both accesses. | 4.3.4, 4.8.2 | auto | 6 |
| S05-S4 | A file name opens the panel with focus on its heading. Esc or close returns focus to the row. Arrows move between rows, and Enter opens the panel. | 4.4.5, 4.7.6 | auto | 6 |
| S05-S5 | «Привязать к странице» focuses the picker field. Typing filters, Enter links and announces. Pages the member cannot edit are disabled with a reason. | 4.4.5, 4.7.6 | auto | 6 |
| S05-S6 | Access changes apply at once and announce «Доступ изменён». Folder changes keep files with their own setting and say how many. «Вернуть доступ папки» removes the file's setting. | 4.3.4, 4.8.2 | auto | 6 |
| S05-B1 | «Все файлы» has the board's summary, actions, columns, units, footer total and compact mode with the selected row marked. | 4.3.2, 4.4.6, 4.5.4 | auto | 8 |
| S05-B2 | The sidebar lists folders with counts and marks the current one. Breadcrumbs read «Файлы › Папка». | 4.5.4, 4.7.2 | auto | 8 |
| S05-B3 | Each text state has the board's icon and words, and the panel explains it. | 4.4.3, 4.5.1 | auto | 8 |
| S05-B4 | Type chips with counts filter the folder. A no-match state explains the filter, and «Сбросить фильтр» restores rows and focus. | 4.7.5, 4.8.9 | auto | 8 |
| S05-B5 | The empty library and an empty folder show the board copy, and an empty folder uploads into itself with its access. | 4.4.1, 4.6.3 | auto | 8 |
| S05-B6 | A reader gets no folder, upload, access or link controls, and the panel says where access comes from and who may change it. | 4.3.4, 4.4.5 | auto | 8 |
| S05-B7 | The drop area names the destination, the limits, the new files' access and the audio route. Leaving the drag changes nothing. | 4.4.4, 4.4.6 | auto | 8 |
| S05-B8 | The upload queue shows the summary, each row's progress and each rejection with its cause and fix. «Убрать» removes one row and keeps focus. | 4.4.3, 4.8.3 | auto | 8 |
| S05-B9 | A lost connection names the percentage, offers «Отменить», and resumes from that point. | 4.7.3, 4.8.6 | auto | 8 |
| S05-B10 | Dropped or chosen audio opens the recognition route choice without uploading. | 4.7.2 | auto | 8 |
| S05-B11 | A password-protected scan shows «Не распознано», explains the fix, and offers only «Заменить файл», which keeps links and access. | 4.8.3, 4.8.4 | auto | 8 |
| S05-B12 | The panel header shows the icon, name and meta with «Открыть», «Скачать» and «…», and its sections follow the board's order. | 4.3.2, 4.6.4 | auto | 8 |
| S05-B13 | «Открыть» on a PDF opens the viewer. «К файлам» and Back restore folder, filter and panel, with focus on «Открыть». | 4.5.7, 4.7.3 | auto | 8 |
| S05-B14 | «Открыть» on an image shows it in an in-app viewer. On a recording it opens the transcript, or the route choice without one. | 4.3.2, 4.5.7 | auto | 8 |
| S05-B15 | «Скачать» downloads the original for everyone who can open the file. A hidden file's URL returns the generic denial. | 4.3.4, 4.3.7 | auto | 8 |
| S05-B16 | «…» opens the file menu with Esc back to «…». «Вернуть доступ папки» is there for those who may change access. | 4.7.6 | auto | 8 |
| S05-B17 | A linked page opens from the panel or a chip, and Back restores folder, filter and panel. | 4.7.3 | auto | 8 |
| S05-B18 | «Изменить доступ» expands the access editor in the panel with the board's sources, members, levels and the foot naming who loses access. | 4.4.3, 4.6.4 | auto | 8 |
| S05-B19 | «Доступ к папке» opens a non-modal panel naming the folder, with its explanation, members, levels and the foot naming files with their own access. | 4.6.4, 4.7.6 | auto | 8 |
| S05-B20 | Picker results show their place in the tree, a disabled note gives its reason, the foot says access is unchanged, and Esc returns focus. | 4.4.1, 4.7.6 | auto | 8 |
| S05-B21 | Every Files state passes axe with no serious or critical violations, and focus stays visible. | 4.7.6, 4.9.1 | auto | 8 |
| S05-B22 | The library matches the six approved boards in components, layout, copy and states for the same roles and data. | 4.3.2, 4.4.6 | auto | 8 |
| S05-B23 | Editor attachments keep the 50 MB rule and the file's own access. | 4.3.4 | auto | 8 |
| S05-B24 | «Новая папка» adds a folder through an inline name field with the default access. Esc cancels and focus returns. | 4.7.6 | auto | 8 |
| S05-B25 | Uploads from «Все файлы» and the empty library land outside any folder with the default access, and the copy says so. | 4.4.4 | auto | 8 |
| S05-B26 | The owner does everything, editors upload and link in folders they can edit, and readers only open and download. The mock denies the rest. | 4.3.4 | auto | 8 |
| S05-B27 | Russian counts agree in number at 1, 2 and 5. | 4.5.5 | auto | 8 |
| S05-B28 | Esc in the file access editor collapses it and returns focus to its disclosure. | 4.7.6 | auto | 8 |

## 10 · Audio Recording Processing

[Audio processing record](../design/iterations/2026-12-01-audio-processing.md#specified-behavior), [second iteration](../design/iterations/2026-12-01-audio-processing.md#second-iteration-recordings-are-files)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S10-S1 | The route dialog focuses the selected option. The local route needs a running paired helper and enables when it starts. The server route needs AI access. The last used route is preselected. | 4.4.3, 4.7.6 | auto | 6 |
| S10-S2 | A code has 6 characters without look-alikes, is single-use and lasts 15 minutes. Any case and the dash are accepted, Cyrillic look-alikes are mapped, 5 wrong tries wait a minute, and «Новый код» invalidates the old one. | 4.8.1, 4.8.10 | auto | 6 |
| S10-S3 | The dialog polls for pairing and announces success. Expiry announces and focuses «Новый код». «Скопировать» announces «Скопировано». | 4.4.3, 4.7.6 | auto | 6 |
| S10-S4 | Progress is announced politely at each step and every 25%, errors once. Progress survives closing the tab. | 4.4.3 | auto | 6 |
| S10-S5 | Cancelling recognition asks to confirm and discards the partial transcript. Disconnecting during a job asks to confirm, and the job fails with «Помощник отключён». | 4.8.10 | auto | 6 |
| S10-S6 | A transcript is visible to the member who processed it and the owner, and says so to a non-owner. | 4.3.1 | auto | 6 |
| S10-S7 | A local job resumes when the helper runs again. A server job retries only on «Повторить» with the uploaded file. Moving to the server after a local failure asks for the file. | 4.8.9 | auto | 6 |
| S10-B1 | An unresolved link opens the create dialog with its name. Cancel leaves it unresolved. Creating resolves it and lists the session in «Связанные страницы». A taken name offers to link the existing file. | 4.8.1, 4.8.3 | auto | 6 |
| S10-B2 | The local helper's real installer, detection and pairing on a device. | 4.4.3 | release | 6 |

## 11 · Audio Recording, Transcript, and Recap

[Transcript and recap record](../design/iterations/2026-12-01-transcript-recap.md#specified-behavior), [second iteration](../design/iterations/2026-12-01-transcript-recap.md#second-iteration-components), [third iteration](../design/iterations/2026-12-01-transcript-recap.md#third-iteration-recordings-are-files)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S11-B1 | Search at a timecode focuses the matching line. Seeking is available only for server audio. | 4.4.3, 4.7.6 | auto | 6 |
| S11-B2 | A correction keeps scroll and playback. Save status is announced and focus returns to the row. A failure keeps the editable text until retry or cancel. | 4.8.3, 4.7.6 | auto | 6 |
| S11-B3 | Summarize uses saved corrections. Returning from the API key settings keeps the recording and transcript. Retry runs on request. | 4.7.3, 4.8.9 | auto | 6 |
| S11-B4 | A draft stays editable until saved. The destination defaults to the session. The audience is checked before save. A retry never creates a second page. | 4.8.1, 4.8.3 | auto | 6 |
| S11-B5 | A saved recap links to its source without granting access to the recording. Entity cards allow only authorized edits. | 4.3.4 | auto | 6 |
| S11-B6 | «Удалить черновик» shows «Вернуть» for at least 10 s. «Отменить» during generation keeps the transcript and focuses «Краткое содержание». | 4.8.10, 4.7.6 | auto | 6 |
| S11-B7 | The hint opens on hover and focus, stays under the pointer, and closes on Escape. The unavailable button uses `aria-disabled` and stays in the tab order. | 4.4.3, 4.7.6 | auto | 6 |
| S11-B8 | The header stays in place while the transcript scrolls. The generation bar is indeterminate until progress is reported. | 4.4.3 | auto | 6 |
| S11-B9 | Planned (ADR 0085): the recap settings page offers the core preset, plus the module presets with the TTRPG module. Editing switches to «Свои инструкции» for one run, leaving it can be undone, and it cannot run empty. | 4.5.1, 4.7.4, 4.7.7 | auto | 8 |
| S11-B10 | Planned (ADR 0085): the title comes from the preset and never collides, the parent defaults to the session, and the audience starts at «Только вы». Choosing members shows a warning. | 4.3.4, 4.8.1, 4.8.10 | auto | 8 |
| S11-B11 | Planned (ADR 0085): a run survives navigation and reload, uses the transcript from its start, and makes the action unavailable for that recording only. | 4.4.3, 4.7.3 | auto | 8 |
| S11-B12 | Planned (ADR 0085): the message about a saved recap appears on any KMS page for the member who started it, politely, for at least 10 s, and stays while hovered or focused. | 4.3.1, 4.7.1, 4.7.6 | auto | 8 |
| S11-B13 | Planned (ADR 0085): the result is saved as an ordinary page without a draft step. A failed run keeps its settings, and a retry never creates a second page. Replaces S11-B4 and the draft part of S11-B6. | 4.8.3, 4.8.9 | auto | 8 |
| S11-B14 | Planned (ADR 0085): the recording lists every recap with its audience above the transcript. | 4.3.4 | auto | 8 |
| S11-B15 | Planned (ADR 0085): only the «Рекап мастера» result has «Обновите вручную» with links to existing pages. Nothing is updated automatically. | 4.3.4 | auto | 8 |

## 9 · GM Screen and Group Canvas

[GM board record](../design/iterations/2026-12-02-gm-screen-board.md#specified-behavior), [second iteration](../design/iterations/2026-12-02-gm-screen-board.md#specified-behavior-1)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S09-B1 | The plan action and template link open the session's board, creating it once with only its creator. «К плану» and the breadcrumb return to where the plan was left. | 4.7.2 | auto | 7 |
| S09-B2 | The tool palette is one tab stop with ↑ and ↓ and letter keys. Escape returns to Выбор. Arrows move items, Shift+arrows resize, Delete removes with undo. Enter on a preview opens the peek, and closing returns focus. | 4.7.6 | auto | 7 |
| S09-B3 | Previews are checked against access on every load. An inaccessible one is a placeholder with no title, type or excerpt. A closed board answers the same whether it exists or not. | 4.3.4 | auto | 7 |
| S09-B4 | Messages reach other open viewers without a reload and are announced politely. «Только броски» keeps the composer. | 4.4.3 | auto | 7 |
| S09-B5 | Rolls run from 1d2 to 100d1000 with a modifier. A quick die sets the expression to «1dN» (ADR 0052). Enter rolls. An invalid expression keeps focus with a linked message. | 4.8.1, 4.8.3 | auto | 7 |
| S09-B6 | The dice block keeps its last five rolls. Readers roll but cannot edit. Inside a restricted block it follows that audience. | 4.3.4 | auto | 7 |
| S09-B7 | Overlays keep the camera and item positions. Escape closes the top overlay. Closing returns focus to the trigger. A peek from the chat restores the chat with its filter and draft. | 4.7.2, 4.7.6 | auto | 7 |
| S09-B8 | Board roles can use chat. A reader gets a neutral placeholder, and a private board's denial carries no board data. | 4.3.4 | auto | 7 |
| S09-B9 | The form and the slash expression use one validation and roll. One submit gives one result. Errors keep the draft. Rolls stay in the board history. | 4.8.3, 4.8.9 | auto | 7 |
| S09-B10 | The dice pin is a per-member preference across reloads, isolated by workspace, and reversible. | 4.9.1, 4.9.10 | auto | 7 |
| S09-B11 | Server-side authorization and delivery of chat to the board's audience. | 4.3.4 | release | 7 |
| S09-B12 | A new GM board is private: «Только вы», an access panel with only its creator, a locked entry under «Доски». The workspace home «Экран мастера» opens the Session 14 board. | 4.4.1 | auto | 7 |
| S09-B13 | Each tool adds its item. «Изображение» and «Страница или запись» use «Добавить на доску», images from the file library. Pointer drag moves and resizes. Items persist after reload. | 4.3.1, 4.7.6 | auto | 7 |
| S09-B14 | Editors see «Сохранено». Readers see «Только просмотр», no tools, and a selection outline without handles. | 4.4.3, 4.9.1 | auto | 7 |
| S09-B15 | A record preview opens the split peek, editable by editors. A PDF preview opens the passage, and Back returns to the board with its camera. | 4.5.7, 4.7.3 | auto | 7 |
| S09-B16 | A group board is shared through the access panel. A change of the general level applies to a reader after a refresh. | 4.3.4 | auto | 7 |
| S09-B17 | Without the module, the chat has no dice strip, menu items or roll filter, and creates no roll message. | 4.9.1 | auto | 7 |
| S09-B18 | The chat starts closed and toggles from «Чат». The audience line names who sees it. An empty private chat explains its use. | 4.4.1 | auto | 7 |
| S09-B19 | The dice form starts hidden. The chat menu opens it or pins it. `/roll` opens it focused, and `/roll NdM+K` posts one result and returns focus to the message field. | 4.7.2, 4.7.6 | auto | 7 |
| S09-B20 | «Бросок кубиков» is last in the «Модуль НРИ» insert group when the module is on. Editors edit in place. An invalid expression disables «Бросить» with an explanation. | 4.8.1, 4.8.3 | auto | 7 |

## 12 · Settings

[Settings record](../design/iterations/2026-12-01-settings.md#specified-behavior), [AI connection and peek record](../design/iterations/2026-12-02-ai-connection-and-peek.md#specified-behavior)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S12-B1 | Opening focuses the named section. Focus is trapped and restored to the trigger. Revoke opens with Cancel focused and returns focus on cancel. After success, focus moves to the status. | 4.7.6 | auto | 7 |
| S12-B2 | The key field lists supported providers, validates the key, shows only its last characters, and keeps a failed attempt only in the masked field. | 4.8.1, 4.3.4 | auto | 7 |
| S12-B3 | Signing out clears the workspace surface and returns to sign-in. Pairing and disconnection apply to the active account. | 4.7.3 | auto | 7 |
| S12-B4 | Workspace edits save atomically and keep the draft on failure. A member reads General, Members, Files and Module without owner-only data. Own preferences never change workspace settings. | 4.8.3, 4.3.4 | auto | 7 |
| S12-B5 | One invitation gives one pending row. Cancelling invalidates its link. Revoking removes access at once and keeps notes. Rejoining restores note access. | 4.8.2 | auto | 7 |
| S12-B6 | Export resumes on reopen, keeps IDs and relations, and is offered only to the owner. A failure keeps data and can be retried. A down reference service leaves local search. | 4.8.9 | auto | 7 |
| S12-B7 | «Проверить подключение» sends one request and saves only on pass, keeping the values on failure. Changing the provider refills the address and clears models. | 4.8.1, 4.8.3 | auto | 7 |
| S12-B8 | Model rows list the provider's models. «Ввести вручную…» swaps to a focused text field. An unsupported task disables its feature with the missing-AI explanation. | 4.7.2, 4.6.1 | auto | 7 |
| S12-B9 | Keys never reach logs, screenshots or exports. Write authority is rechecked at every endpoint. The installer matches the platform. | 4.3.4 | release | 7 |
| S12-B10 | The account menu opens Аккаунт and KMS, and «Настройки» in the sidebar opens Общие, on every workspace screen. Экспорт is owner only, Модуль НРИ only with the module. The section is kept in the URL. | 4.5.7 | auto | 7 |
| S12-B11 | The AI connection shows the empty, compatible, checking, rejected, unreachable and connected states, with «Отмена» and the «Отключить AI?» confirmation. | 4.4.3, 4.8.3 | auto | 7 |
| S12-B12 | Every «Подключить AI» pointer opens Аккаунт › Доступ к AI, and closing returns to the same query, file or transcript. The connection changes AI states on those screens. | 4.5.7, 4.7.3 | auto | 7 |
| S12-B13 | The language is saved per account and English applies where it exists. The «Тема» row is shown without its function (F-56). Helper devices show status and «Отключить», and a new pairing appears in the list. | 4.9.1 | auto | 7 |
| S12-B14 | Renaming the workspace shows «Изменения сохранены» and the new name in the switcher, sidebar and heading. «Отмена» discards. | 4.4.3 | auto | 7 |
| S12-B15 | The owner invites with address validation, cancels pending invitations and revokes access after a confirmation that keeps notes. | 4.8.1, 4.8.10 | auto | 7 |
| S12-B16 | Saved file rules change the effective access of files without their own setting and the folder visibility for members in Files. | 4.3.4 | auto | 7 |
| S12-B17 | Export moves from «Подготовить архив» through progress or a retryable error to «Скачать архив». | 4.4.3 | auto | 7 |
| S12-B18 | The module section saves source versions and adds sources from a menu. Turning 5etools off shows it as not connected in search. When it is down, local search still works. | 4.8.9 | auto | 7 |

## 2 · Notion Import Wizard

[Notion import record](../design/iterations/2026-12-01-notion-import.md#specified-behavior), [second iteration](../design/iterations/2026-12-01-notion-import.md#second-iteration-components)

| ID | Behavior | GOST | Check | Phase |
| --- | --- | --- | --- | --- |
| S02-B1 | Tab goes from workspace to archive and review. Review is enabled only for a selected ZIP. | 4.7.6 | auto | 8 |
| S02-B2 | Reading can be cancelled before any write. Back keeps selections and mappings for the same archive and destination. Replacing either invalidates the preview. | 4.7.2, 4.8.3 | auto | 8 |
| S02-B3 | A parse failure keeps the destination and focuses the picker. «Выбрать другой ZIP-файл» focuses the file input. | 4.8.3, 4.7.6 | auto | 8 |
| S02-B4 | The import cannot start twice. Completion is announced with focus on the report heading. | 4.4.3, 4.8.1 | auto | 8 |
| S02-B5 | Imported pages resolve nested pages, attachments and links. An NPC shows its faction relation. Counts match the archive, including skipped items. | 4.3.1 | auto | 8 |
| S02-B6 | The blank home's start panel matches the board and «Импорт из Notion» opens the wizard with its breadcrumb, title, line and stepper, preselecting the current workspace. | 4.4.1, 4.7.2 | auto | 8 |
| S02-B7 | Mapping shows the summary, the databases with fields and alternatives, the fixed title and the skipped items before any write. The chosen mapping decides the result. | 4.3.1, 4.5.2 | auto | 8 |
| S02-B8 | An interrupted import keeps what was transferred. The report names where it stopped and offers no resume. | 4.7.3, 4.8.3 | auto | 8 |
| S02-B9 | The report gives the counts, the three checks with working links, the skipped items and «На главную». The sidebar lists the imported material. | 4.3.1, 4.4.3 | auto | 8 |
| S02-B10 | Every supported property type imports with its type and values. Status, formula and button properties and non-table layouts are skipped and reported. | 4.3.6 | auto | 8 |
