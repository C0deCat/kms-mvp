# PDF Viewer

## Scenario and Baseline

A member opens a search hit at its passage, selects text or a scanned region, comments with a chosen audience and copies a citation for the GM to use in the editor.

First iteration. Accepted workspace search, note editor and file access.

## Artboards

Local canvas page `screen-06`.

- [PDF-Passage](../../../design/canvas/project/DS-PDF-Passage.dc.html)
- [PDF-Region](../../../design/canvas/project/DS-PDF-Region.dc.html)
- [PDF-Comment](../../../design/canvas/project/DS-PDF-Comment.dc.html)
- [PDF-Copied](../../../design/canvas/project/DS-PDF-Copied.dc.html)
- [PDF-Denied](../../../design/canvas/project/DS-PDF-Denied.dc.html)

## Independent review

The reviewer found a contents entry rendered as prose. It is now a navigation control. The scan provides an explicit boundary adjustment action. The reviewer checked the comment and denied renders and compared the excerpt with the accepted editor.

## Dialogue acceptance

PASS 4.3.1, 4.4.3, 4.5.2 and 4.7.2. The search example and viewer agree on PHB 2024 page 181. A highlighted passage, a marked scan region, audience controls, copied-reference feedback and a generic denied state cover the viewer. The accepted editor board DS-Page-Replaces shows the matching citation and reference role.

## Specified behavior

SPECIFIED for release verification under 4.4.3, 4.7.6 and 4.8.3. Search opens the matching page with focus on the passage. Back restores query, scope, filters, scroll and focus to the originating result. A direct link instead returns to its entry context or the library. Page entry and contents navigate within the document. Reject out-of-range pages without losing the current page. Keyboard users can select text or enter scan region mode, move the initial corner with arrows, anchor with Enter, extend with arrows and confirm with Enter. Escape cancels. Preserve the selection while composing or retrying a failed comment. Private comments follow the owner-access rule. Group comments are visible only to members with file access. Copy confirms only after success. Pasting carries the excerpt, file and page. The editor assigns Replaces. On access loss clear cached content, selection and comments before rendering the generic denial.

## Verdict

Accepted on the local artboards after fixes and independent reinspection. No open design findings for this screen. The working release verifies the specified behavior.

## Second iteration: components

A check before publishing found hand-written markup, browser-styled radios, state names in the H1 («Комментарий к фрагменту», «Ссылка на фрагмент скопирована»), touching buttons on the region board, a comment form with no way to cancel, a copied reference shown as plain text, and group comments on only one board. The boards are rebuilt from `PageHeader`, `PdfViewer`, `FragmentActions`, `AudienceChoice`, `Field`, `QuoteBlock` and `Notice` ([ADR 0036](../../decisions/0036-components-for-import-pdf-transcript.md)).

- The title stays the file name. The way back to the search names the query.
- The side panel has the contents (or «В документе нет оглавления»), previous and next page buttons, the page field with «из 384», and a switch between text and region selection. Region mode names the keyboard path.
- The comment form has the audience choice, saying who sees each option, and «Сохранить комментарий» with «Отменить». «Комментарии к фрагменту» appears on every board, with each comment's audience.
- After copying, the panel confirms the copy and shows the `QuoteBlock` that pasting will create. It says the GM assigns «Заменяет» in the editor.
- The denied board does not name the file, and offers a way back to the search and to «Все файлы».

Independent review: no blocking findings. Fixed minor findings: the keyboard hint and the «Выделить область» entry are added, and «Отмена» is renamed «Отменить». The review raised F-17 for field border contrast.

Dialogue acceptance on the rebuilt artboards: PASS 4.3.1, 4.4.3, 4.4.5, 4.5.2, 4.6.1, 4.7.2 and 4.8.3. The earlier specified behavior still applies. Also SPECIFIED: «Отменить» closes the form and returns focus to «Комментировать», and the draft comment is discarded only by that action.

Verdict: **Accepted** on [screen-06](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-06). The [shared control-border pass](2026-12-01-kms-catalog-design-system.md#shared-control-borders-and-sidebar) later closed F-17.

## Third iteration: toolbar and contents

The user reviewed the published boards. Page navigation sat in the side panel with the contents, and the most common source was missing: a long A4 PDF with 30–40 chapters, sections and subsections. The decision is [ADR 0039](../../decisions/0039-pdf-toolbar-contents-panel-recap-action.md). The work was done locally under [ADR 0037](../../decisions/0037-local-design-sync-at-milestones.md).

- A toolbar above the page holds the previous and next page buttons, the page field «из N», zoom, the selection mode («Выделить текст» or «Выделить область», each with its own icon) and the «Оглавление» toggle.
- The contents are on the right. They are hidden by default ([Passage](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-PDF-Passage), [Region](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-PDF-Region), [Comment](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-PDF-Comment), [Copied](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-PDF-Copied)). They show as an overlay ([Long](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-PDF-Long)) or pinned as a column with the pin pressed ([Long-Pinned](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-PDF-Long-Pinned)).
- The A4 boards show «Хроники Вейрмута · книга мастера.pdf», 212 pages, with a contents tree of 38 items on three levels, collapsed chapters, and the current subsection «Ловушки опор» marked. The next page shows below the current one.
- While a fragment is selected, its panel takes the right column. The contents stay available as an overlay.

Independent review on local renders found no blocking issues on this screen. The minor finding about the two forms of the mode label is fixed.

Dialogue acceptance on local renders:
- PASS: 4.3.2, 4.4.3, 4.4.5, 4.5.4, 4.5.7, 4.7.5, 4.9.9.
- SPECIFIED:
  - Hovering the toggle or the right edge of the page opens the overlay. So do focus and a click.
  - The overlay closes on Escape or when the pointer or focus leaves it, and focus returns to the toggle.
  - Focus enters the tree on the current item. Arrow keys move through the tree, and Left and Right collapse and expand.
  - Pinning is kept per member and per device. With the contents pinned, selecting a fragment moves them to the overlay, and clearing the selection returns them to the column.
  - The page field accepts 1 to N, and Enter moves to that page.

Verdict: **Accepted** on [screen-06](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-06). The [shared control-border pass](2026-12-01-kms-catalog-design-system.md#shared-control-borders-and-sidebar) later closed F-17.

## Prototype Acceptance

**Verdict** Accepted for the Phase 3 desktop reader dialogue. Reviewed implementation `34196e5` against the accepted passage, region, comment, denied, and long-document artboards above. The [acceptance matrix](../../prototype/acceptance-matrix.md) links the Chromium traces.

| Registry item | Status | Observation |
| --- | --- | --- |
| S06-B1 | PASS | Search opens the correct PDF page and focuses the marked passage. Returning restores search focus. A direct reader link returns to the file library. |
| S06-B2, S06-B11 | PASS | The page field and contents navigate the PDF. An out-of-range page keeps the current page. |
| S06-B3 | PASS | The text layer is selectable. For a region, arrows move the cursor, Enter anchors and confirms it, and Escape clears the selection. |
| S06-B4 | PASS | Selection and draft survive a failed comment and retry. Group comments require file access. Private comments follow the author and workspace-owner visibility rules. |
| S06-B5 | PASS | Clipboard failure leaves the selection in place and shows an error. Successful copy carries the excerpt, file, and page. Pasting creates an ordinary quote. The editor can assign Replaces and the role survives reload. |
| S06-B6 | PASS | When file access goes away, the document, selection, and comment panel are removed before presenting the generic denial. |
| S06-B7 | PASS | Cancelling discards the draft and restores focus to the comment action. |
| S06-B8, S06-B9 | PASS | The overlay opens from the toolbar and right edge. The tree focuses its current item, handles the arrow keys, and returns focus to the toggle on dismissal. |
| S06-B10 | PASS | The pin persists by member on the device. A fragment moves the contents into an overlay, and clearing the fragment restores the column. |

The independent review found overlay dismissal and private-comment visibility gaps. The final build handles dismissal focus and displays private comments to the workspace owner with their audience identified. The PDF.js fixture walkthrough checked the highlighted passage, page controls, contents, comment retry and visibility, and access loss.

Phase 4 accepted the PDF-to-editor handoff in implementation `1238599`. Chromium exercised a denied clipboard write, a successful copy, paste, an explicit Replaces assignment, and reload. The test and its trace are indexed in the [acceptance matrix](../../prototype/acceptance-matrix.md). The same flow is reviewed in the [editor acceptance](2026-12-01-note-page.md#prototype-acceptance).

### Phase 4 reacceptance

**Repeat-review verdict — Changes Required (2026-12-04).** Reviewed app implementation `fbb8758` against the approved local PDF and editor artboards in checkout `54b5ce3`. At 1440 × 900 in Chromium, Vika copied text and a selected region and pasted each into the editor. The mock PDF uses page 181 for its Short Rest example. The earlier Phase 3 acceptance remains the record for its original scope. [ADR 0061](../../decisions/0061-prototype-phase-design-acceptance.md) · [Test matrix](../../prototype/acceptance-matrix.md)

**S06-B5 — FAIL in the repeat review.** The registered text-copy test passed. It verifies clipboard failure feedback, a successful copy, the excerpt with the correct file and page after paste, and a role assignment that survives reload. The successful copy state omitted the approved preview of the pasted quote and instructions for the next step. This is F-37. In the additional region walkthrough, the clipboard held only `rest?page=181` and the pasted quote read «Выделенная область». The copied link did not identify the selected region. This is F-38. Both observations concern paths in the running prototype compared with the approved copy dialogue. [Open findings](../../plans/open-findings.md)

Paired evidence is in `test-results/phase-4-reacceptance/`. The `artboard-DS-PDF-Copied.png` render corresponds to `prototype-pdf-copied.png`. The paste, role assignment, and region states are in `prototype-pdf-pasted-quote.png`, `prototype-pdf-replaces.png`, `prototype-pdf-region-copied.png`, and `prototype-pdf-region-pasted.png`. The browser results are in `session-pdf-walkthrough.txt` and `coverage-gaps.txt`. [Copied artboard](../../../design/canvas/project/DS-PDF-Copied.dc.html) · [Region artboard](../../../design/canvas/project/DS-PDF-Region.dc.html) · [Editor quote artboard](../../../design/canvas/project/DS-Page-Replaces.dc.html)


### Phase 4 fixes acceptance

**Verdict — Accepted for S06-B5 (2026-12-04).** Reviewed prototype `9309e74` against the approved local desktop artboards in checkout `54b5ce3`. Chromium exercised Vika's copy and paste paths with the local Short Rest fixture on page 181. [Acceptance matrix](../../prototype/acceptance-matrix.md)

- **F-37 · PASS.** After a denied clipboard write the selection and retry action stayed present. Successful copy shows the approved success panel, a quote preview, paste guidance, and the instruction for assigning Replaces. Pasting preserves the excerpt, file and page. The role stays unset until the editor assigns it, and survives reload.
- **F-38 · PASS.** The clipboard URL carries the page-relative rectangle. A pasted quote shows a small diagram of the selected rectangle. Reopening the source after a reload restores the same selection on page 181.

Paired captures are in `test-results/phase-4-follow-up/`. The text fixture uses the original local PDF and the existing viewer controls for direct entry. [Copied artboard](../../../design/canvas/project/DS-PDF-Copied.dc.html) · [Region artboard](../../../design/canvas/project/DS-PDF-Region.dc.html) · [Editor quote artboard](../../../design/canvas/project/DS-Page-Replaces.dc.html)


### Pre-Phase-5 PDF follow-up

**Verdict — Accepted for the affected loading and region-transfer paths on 2026-12-04.** Baseline `b9d04e0`, reviewed implementation `6124401`, approved local artboards from `54b5ce3`. The PDF Viewer remains `Partial` for F-41. [ADR 0061](../../decisions/0061-prototype-phase-design-acceptance.md) · [ADR 0062](../../decisions/0062-prototype-browser-and-interaction-evidence.md) · [Acceptance matrix](../../prototype/acceptance-matrix.md)

| Item | Result | Browser, input and checked state |
| --- | --- | --- |
| S06-B1 · F-40 | PASS in the fixed paths | Chromium and Firefox opened the file with a pointer click from Files and a direct URL. Both rendered the page and selectable text. An idle worker reached the ten-second error, was terminated, and Retry rendered the same page with a fresh worker. The production preview rendered page 181 using the bundled worker in Chromium 159 and Firefox 159. |
| S06-B3, S06-B5 · F-42 | PASS | Chromium and Firefox. First and replacement pointer drags with pinned contents held canvas width and scroll through multiple frames. Escape during the replacement restored the confirmed area. Clearing the selection and switching mode discarded the draft. Keyboard selection, copy, native paste in the editor, reload, and reopening restored the same rectangle. Chromium also passed the existing text citation and Replaces path. |
| S06-B8, S06-B9 · F-41 | FAIL in the reported paths | The Firefox production trace with a stalled worker shows a 50 px contents overlay and a clipped branch. The Chromium and Firefox exploration on the baseline found that clicking a branch chevron navigated to page 180 while Right expanded the same branch in place. The existing Chromium contents tests cover the earlier navigation and keyboard assertions. |
| S06-B10 | PASS in the exercised paths | Chromium and Firefox opened the tree, pinned the contents, and moved them to the overlay on confirmation. The replacement kept the fragment panel and the prior layout during the gesture. Full contents verification remains in Phase 8 under F-41. |

Independent review caught two adjacent defects. PDF.js could wait indefinitely for worker setup during destruction, and a pending region could survive explicit clearing or a mode change. The prototype now owns the worker and explicitly terminates a pending attempt. It also discards the pending region at those transitions. The reviewer accepted the fixes on source recheck, and the browser assertions passed.

Failing baseline cases are in `test-results/pre-phase-5-before/`. Passing browser traces and the region capture are in `test-results/pre-phase-5-after/`. Production traces, including the remaining clipped overlay, are in `test-results/pre-phase-5-production/`. [Region artboard](../../../design/canvas/project/DS-PDF-Region.dc.html) · [Copied artboard](../../../design/canvas/project/DS-PDF-Copied.dc.html) · [Open findings](../../plans/open-findings.md)

## Phase 8 evidence and F-41 acceptance

The criteria are P8D-1 of the [Phase 8 acceptance record](../../plans/completed/2026-12-02-prototype.md#phase-8-acceptance). The 1440 px captures are in `test-results/phase-8-evidence/`, and the board renders in `design/.shots/canvas/`. Every test for this screen carries `@firefox` and passes in Chromium and Firefox. F-41 has its own tests in `tests/e2e/f41.spec.ts`.

F-41 is fixed. The chevron is a 24 px target that toggles its branch without changing the page, and the label navigates. The overlay keeps a usable height while the document loads. The tree takes focus only on a new request, so a keyboard Enter on «Оглавление» with a selection no longer activates a chapter.

The comparison pairs `DS-PDF-Long` with `s06-contents.png`, and the passage, region and pinned boards with `s06-passage.png`, `s06-region.png` and `s06-pinned.png`. It found differences, now fixed: top-level contents rows were not bold, third-level rows were not muted, and «Выделить область» and «Оглавление» lacked their icons and the open state. Intended differences: the toolbar keeps «Выделить текст» for keyboard text selection, the header shows «Доступ» and «К файлам» from the Files phase, and the seed document has generic chapter names.

| Registry item | Status | Observation |
| --- | --- | --- |
| S06-B1 to S06-B7, S06-B11 | PASS | Search entry, page navigation, region selection by keyboard and pointer, comments, copy, access loss and the page field. Chromium and Firefox. |
| S06-B8 | PASS | The overlay opens by hover, focus and click, and stays usable during loading, after rendering and with a selection. Chromium and Firefox. Closes F-41. |
| S06-B9 | PASS | Focus enters on the current item; arrows move, Left and Right collapse and expand, a chevron click toggles without navigating, and a label click navigates. Chromium and Firefox. |
| S06-B10 | PASS | Pinning survives reload, moves to the overlay during a selection and returns after it. Chromium and Firefox. |

Dialogue acceptance against GOST R ISO 9241-110-2016: 4.4.5 and 4.7.6 PASS (the F-41 criteria), and 4.3.4, 4.8.3 and 4.9.1 PASS. No regressions against the accepted artboards.

**Verdict: Accepted** for screen 6 in both browsers. F-41 is closed, and PDF Viewer is Ready.
