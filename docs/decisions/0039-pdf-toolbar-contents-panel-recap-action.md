# 0039. PDF viewer toolbar and contents panel, recap action in the header

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The user reviewed screens 6 and 11.

- In the PDF viewer, page navigation and the contents shared a side panel with the fragment actions. The boards also lacked the most common source: a long A4 PDF whose contents run to 30–40 chapters, sections, and subsections.
- On the recording page, «Краткое содержание» sat below the transcript. A transcript of a recording several hours long pushes it out of reach. The caption next to it repeated the conditions in a separate line.

## Decision

- **PDF toolbar.** A toolbar above the page holds the previous page and next page buttons, the page field, zoom, the switch between text and region selection, and the «Оглавление» toggle.
- **Contents panel.** The contents sit to the right of the page and are hidden by default. Hovering the toggle or the right edge of the viewer shows them as an overlay, and so do focus and a click, so they work without a mouse. Escape closes them, and so does moving the pointer or focus away. «Закрепить оглавление» pins them as a column next to the page. The setting is kept per member.
- **Contents tree.** The contents are a tree of chapters, sections, and subsections. Chapters collapse, and the current item is marked and scrolled into view.
- **Fragment panel.** While a fragment is selected, its panel takes the right column. The contents stay available as an overlay.
- **Recap action.** «Краткое содержание» is the primary action in the recording page header. Its conditions are a hint on hover and focus that can be dismissed with Escape. When AI access is missing, the button stays focusable and its hint says why it is unavailable.

## Consequences

- `PdfViewer` gains a toolbar, an A4 paper aspect, a nested contents tree, and the hidden, overlay, and pinned contents modes.
- `PageHeader` gains an actions slot, and `Button` gains a `hint` prop.
- Screen 6 gets two boards for a long A4 document.
