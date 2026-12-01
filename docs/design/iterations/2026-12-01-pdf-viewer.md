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

Independent review: no blocking findings. Fixed minor findings: the keyboard hint and the «Выделить область» entry are added, and «Отмена» is renamed «Отменить». Field border contrast is tracked as F-17.

Dialogue acceptance on the rebuilt artboards: PASS 4.3.1, 4.4.3, 4.4.5, 4.5.2, 4.6.1, 4.7.2 and 4.8.3. The earlier specified behavior still applies. Also SPECIFIED: «Отменить» closes the form and returns focus to «Комментировать», and the draft comment is discarded only by that action.

Verdict: **Accepted** on [screen-06](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-06). No open design findings except F-17.
