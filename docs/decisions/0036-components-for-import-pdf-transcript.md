# 0036. Build screens 2, 6 and 11 from KMS Catalog components

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

A check before publishing screens 2, 6 and 11 ([ADR 0035](0035-publish-reviewed-screen-batch.md)) found that their 19 artboards mount only `Sidebar` and `Button`. Titles, breadcrumbs, errors, steppers, tables, the audio player and form controls were written by hand on each artboard, and native controls kept browser colors. Accepted screens 3, 5 and 10 are built from components. The check also found missing cancel actions, state names in place of the object's title, and an artboard taller than its board. The user chose to fix this in the design system as well as on the artboards.

## Decision

- Add eleven components to KMS Catalog: `Field`, `AudienceChoice`, `Stepper`, `FieldMapping`, `ImportReport`, `TaskProgress`, `PdfViewer`, `FragmentActions`, `AudioPlayer`, `TranscriptTable`, and `RecapDraft`. `TaskProgress` is the generic progress for tasks in KMS; `JobProgress` stays specific to recordings.
- Rebuild the 19 artboards from these and the existing `PageHeader`, `Notice`, `QuoteBlock`, `Block`, and `Backlinks`. The page title keeps the object's name, and a state is shown in the content.
- Publish the design system first, reinstall it on the canvas, then publish the canvas batch. Repeat independent review and dialogue acceptance before publishing.

## Consequences

- KMS Catalog grows from 67 to 78 components. Form controls on later screens use `Field` instead of native styling.
- The earlier local acceptance of screens 2, 6 and 11 is replaced by the acceptance recorded in their second iterations.
- The publish order of ADR 0035 still holds for the canvas: one batch after local acceptance.
