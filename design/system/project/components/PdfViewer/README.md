# PdfViewer

PdfViewer shows one PDF page with the found or selected fragment highlighted, next to a side panel with the contents and page navigation. `mode="region"` outlines a scanned region with corner handles instead of marking text. Without `toc` it says the document has no contents, and the page field still works. «Выделить область» switches to region selection for scans and images, and «Выделять текст» switches back. The side panel takes `FragmentActions` as children. Mark English source text with `lang`.
