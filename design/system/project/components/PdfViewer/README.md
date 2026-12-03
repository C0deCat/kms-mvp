# PdfViewer

PdfViewer shows a PDF page under a toolbar ([ADR 0039](../../../../../docs/decisions/0039-pdf-toolbar-contents-panel-recap-action.md)). The toolbar holds the previous and next page buttons, the page field «из N», zoom, the switch between text and region selection, and the «Оглавление» toggle.

- **Contents.** `toc` is a tree of chapters, sections and subsections (`children`, `collapsed`, `current`, `page`). `tocMode="hidden"` is the default. `overlay` shows the contents over the right side of the page, the way hovering or focusing the toggle or the right edge does. `pinned` shows them as a column next to the page. The panel's pin button switches between the two. The current item is marked and is the one focus enters on. Without `toc` the panel says the document has no contents.
- **Fragment panel.** Children such as `FragmentActions` take the right column while a fragment is selected. The contents then open only as an overlay, with `tocOpen` on artboards.
- **Page.** `paper="a4"` draws an A4 portrait page at fit width, and `next` shows the top of the following page. `mode="region"` outlines a scanned region with corner handles instead of marking text. Mark English source text with `lang`.

With layout="phone", the toolbar wraps above a width-fitting document. Pass `fragmentHref` when there is a dedicated destination for actions on the selected fragment. Its action stays at the bottom edge and the document has space to scroll above it. Pass children for inline fragment tools. Mount a second PdfViewer with contentsOnly inside a BottomSheet for the document outline. tocHref, modeHref, previousHref, and nextHref can link to phone artboard states.
