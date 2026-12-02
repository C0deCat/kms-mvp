# Phone Layout: Files, PDF, and Recordings

## Scenario and Baseline

Phase 5 of the [phone layout plan](../../plans/completed/2026-12-02-phone-layout.md) adapts screens 5, 6, 10, and 11 to 390 × 844 under [ADR 0053](../../decisions/0053-phone-layout-scope.md). The accepted desktop baseline is commit `a308f05`. The [file library](2026-12-01-file-library.md), [PDF viewer](2026-12-01-pdf-viewer.md#third-iteration-toolbar-and-contents), [audio processing](2026-12-01-audio-processing.md#second-iteration-recordings-are-files), and [transcript and recap](2026-12-01-transcript-recap.md#third-iteration-recordings-are-files) establish the content and behavior.

The GM uploads and organizes files, checks what OCR made searchable, follows a PDF passage back to its source, and records a comment or reference. After a session, the GM transcribes an audio file on the server, corrects its transcript, and saves an independently permissioned recap. A player reads permitted files and recaps and receives a generic message for other direct file links.

## Shaping

`$impeccable adapt` identified three desktop patterns that need a different phone layout. File rows show their name, type, text state and audience, with details on a full page. PDF navigation uses a compact toolbar and a contents sheet. Transcripts keep speaker, timecode and correction together above each line, and the draft stacks its destination and audience controls. The native file picker replaces drag and drop. The local helper route explains that it requires a computer, as decided in ADR 0053.

## Links and Scope

| Screen | Representative local boards | States reviewed |
| --- | --- | --- |
| 5 · Files | [Library](../../../design/canvas-phone/project/DS-Files-Phone.dc.html), [Upload](../../../design/canvas-phone/project/DS-Files-Phone-Upload.dc.html), [Access](../../../design/canvas-phone/project/DS-Files-Phone-Access.dc.html), [Player](../../../design/canvas-phone/project/DS-Files-Phone-Player.dc.html) | Folder and type selection, empty filter and reset, file selection and queue, rejection and connection loss, OCR progress and password error, file and folder access, inherited access, page picker and link confirmation. |
| 6 · PDF | [Search passage](../../../design/canvas-phone/project/DS-PDF-Phone-Passage.dc.html), [Library entry](../../../design/canvas-phone/project/DS-PDF-Phone-Library.dc.html), [Long outline](../../../design/canvas-phone/project/DS-PDF-Phone-BookContents.dc.html), [Region actions](../../../design/canvas-phone/project/DS-PDF-Phone-RegionActions.dc.html), [Denial](../../../design/canvas-phone/project/DS-PDF-Phone-Denied.dc.html) | Navigation and numeric page input, zoom choices, three outline levels, search and library return, text and area selection, boundary adjustment, private and group comments, copied reference and authorized player view. |
| 10 · Recognition | [Start](../../../design/canvas-phone/project/DS-Audio-Phone-Start.dc.html), [Files entry](../../../design/canvas-phone/project/DS-Audio-Phone-FileStart.dc.html), [Status](../../../design/canvas-phone/project/DS-Audio-Phone-Status.dc.html), [Retry](../../../design/canvas-phone/project/DS-Audio-Phone-Retry.dc.html) | Server route and unavailable helper, pre-upload validation, missing AI access, upload and recognition progress, cancellation and manual retry, completion with and without a linked session. |
| 11 · Transcript and recap | [Server audio](../../../design/canvas-phone/project/DS-Transcript-Phone-Server.dc.html), [Transcript only](../../../design/canvas-phone/project/DS-Transcript-Phone-Local.dc.html), [Correction retry](../../../design/canvas-phone/project/DS-Transcript-Phone-EditRetry.dc.html), [Draft](../../../design/canvas-phone/project/DS-Transcript-Phone-Draft.dc.html), [Saved](../../../design/canvas-phone/project/DS-Transcript-Phone-Saved.dc.html) | Seek and correction, save failure, recap progress and readiness, missing AI and retry, destination and audience, deletion and undo, saved recap for the GM and the player. |

Adjacent work includes the entry links from the Home drawer and Search, and the unresolved and resolved audio links in the Session Plan. Screens 5 and 10 generate phone boards alongside their hand-made desktop artboards. Screens 6 and 11 append phone boards to their existing generators.

## Decisions

- Reuse `BottomSheet`, `SheetActions`, `PagePicker` and `AccessPanel`. The catalog's `FileTable`, `FilePeek`, `PdfViewer` and `TranscriptTable` accept `layout="phone"`. The component count is unchanged.
- Preserve file and folder access under [ADR 0031](../../decisions/0031-file-access-hierarchy.md), server validation and manual retry under [ADR 0032](../../decisions/0032-recognition-routes-and-retries.md), independent file and session links under [ADR 0038](../../decisions/0038-recordings-are-files-linked-from-template.md), and the viewer toolbar and recording-level recap action under [ADR 0039](../../decisions/0039-pdf-toolbar-contents-panel-recap-action.md).
- Use a separate standalone recording example. A session link can suggest the recap destination. A file with no referring page asks the GM to choose a destination, including the root.

## Independent Review

A separate reviewer inspected the initial artboards against `a308f05`, then rechecked the revised boards. The reviewer compared the 28 desktop artboards for the four screens with Git and inspected player and denial board markup and data.

| Finding | Resolution |
| --- | --- |
| Library filenames ran into their metadata. Type filtering and reset were missing. An upload action appeared before file selection. | Separated name and metadata, added file-type and empty-filter states, and split the idle picker and selected-file boards. Added GM PDF details with link and access actions. |
| PDF navigation could return to a different entry context. PHB area selection exposed text-only actions. | Library and search now have separate return links and page-specific contents states. Area actions have their own boundary adjustment, comment and reference states. |
| A standalone audio upload displayed a session backlink. The cancellation actions collided, and missing AI access offered no recovery action. | Kept standalone audio and recap states separate, stacked the confirmation actions, and added «Подключить AI». The destination for that recovery is tracked in [F-26](../../plans/open-findings.md). |
| Different transcript lines opened the same correction. Generating from a transcript-only file switched to the server player. Draft deletion dropped the correction. | Verified per-line editing in Chromium. The local transcript keeps its own generation, draft, save and delete paths. Cancellation and draft deletion retain corrected text. The draft opens from the ready state. |
| Standalone recap Save was enabled with no destination selected. The adjacent PDF contents states still returned to page 381. | Chromium verified that Save stays unavailable until a destination is chosen and that the root and chronicle lead to distinct confirmations. The reviewer also verified that both page 380 and 382 sheets mark their current page and return to it from both entry contexts. |

## Specified Behavior

1. **Upload and permissions.** Use the phone file picker and validate files before upload. PDF and image files are limited to 50 MB each and recordings to 2 GB. Keep accepted files uploading when the queue is hidden, and resume interrupted uploads. Report OCR progress and the searchable range. A password-blocked PDF can be replaced while retaining its links and access. Resolve access before returning rows, counts, filenames, fragments, comments or transcript data. Linking requires permission to edit the destination, preserves the file's access, and restores focus to the link action when cancelled.
2. **PDF navigation and selection.** Open the matching page and focus the fragment from search. Back restores the original query, filters, scroll and focus, or returns to the file detail if opened there. Previous, next, numeric entry, and contents all preserve the source context. Closing the contents leaves the current page unchanged. Reject an out-of-range page without changing pages. Support touch selection and handles for scan boundaries plus keyboard adjustment. Keep the selection and draft through a failed save and keep the selected audience. Confirm reference copy only after success. On permission loss, remove cached source content before showing generic denial.
3. **Recognition.** An unresolved session link pre-fills the recording name and stays unresolved on cancellation. Standalone files remain unlinked until a link is created. Validate file type and size before upload. Report changes through a polite status, announce failures once, and retain the uploaded file for a manual retry. Confirm cancellation before discarding the partial transcript. Reopen the same job state after navigation. When AI access is missing, return from account settings to the same file and selection or recording.
4. **Transcripts and recaps.** Seek by timecode when server audio exists. A helper-created transcript opens without audio controls. Focus the relevant line on entry from search, and restore focus after saving or cancelling a correction. Retry retains the edited text. Generate from saved corrections and show the draft only when ready. Keep the recap action reachable while the transcript scrolls. Validate the selected destination and audience before saving and make retry idempotent. A saved recap has independent access, and its source is visible only to authorized members. Restore the draft from undo for at least ten seconds after deletion.

## Dialogue Acceptance

Reviewed the local renders from `613cacc` against the accepted desktop artboards at `a308f05`. The static evidence and the specified release behavior follow [ADR 0025](../../decisions/0025-acceptance-on-artboards.md). The 130 phone frames fit their content and pass the 44 px touch target and horizontal overflow checks. Screens 5, 6, 10 and 11 retain the accepted desktop artboards. Phone links and the player and denial markup passed the local checks.

`npm run design:check` reported 396 artboards, 103 components, and zero errors or warnings. All 505 design tests passed with one worker. The staged documentation harness passed.

| Status | GOST subclauses | Observation |
| --- | --- | --- |
| PASS | 4.3.1, 4.3.2, 4.3.4, 4.3.7 | File status and details appear where needed. The picker shows selection and limits. Session and standalone recaps differ correctly in their destination defaults. |
| PASS | 4.4.1, 4.4.3, 4.4.5, 4.5.2, 4.5.7 | Upload, recognition and recap have visible waiting, error and success states. PDF zoom and contents remain available with the document in view. |
| PASS | 4.6.4, 4.7.2, 4.7.5, 4.8.3, 4.8.10 | The file access source, helper restriction, cancel effects and error cause are visible. Type filters and the outline narrow what the user sees. |
| PASS | 4.8.1, 4.8.8, 4.8.9 | Upload and recap inputs are validated. The failed transcript edit retains its text and offers retry. The denied file view carries no restricted source markers. |
| SPECIFIED | 4.7.3, 4.7.6, 4.7.8, 4.9.2, 4.9.8 | Persistence, focus and announcements, touch and keyboard input, original-source access and zoom behavior are specified above for verification in the release. |
| N/A | 4.9.4, 4.9.9 | User-defined vocabulary and configuring dialogue controls are outside the affected workflows. |

## Verdict

**Accepted** for the Phase 5 phone layouts. The independent recheck closed the blocking findings. The working release verifies the specified behavior, including data persistence, PDF touch gestures and recovery after visiting AI settings.

## Open Findings

[F-26](../../plans/open-findings.md) tracks linking the phone AI recovery action to the Phase 7 account screen.
