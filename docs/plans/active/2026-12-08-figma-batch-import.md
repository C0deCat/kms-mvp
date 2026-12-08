# Figma Batch Import

## Task and Acceptance

Import the exported boards and components into Figma by folder, laid out as on the local canvases, with our copy of Open HTML to Figma ([ADR 0073](../../decisions/0073-own-batch-import-plugin.md)). The user approved this record with the plan in chat on 2026-12-08.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| FI-1 | Picking `design/.figma/` and starting once imports every selected screen at the sizes in the manifest. | User, 2026-12-08, [ADR 0073](../../decisions/0073-own-batch-import-plugin.md) | `tests/design/figma-plugin.spec.js`, then the user's run in Figma |
| FI-2 | The positions of boards within a screen match `canvas.json`, and sections do not overlap. | User, 2026-12-08 | `tests/design/figma-manifest.spec.js` |
| FI-3 | A repeated import replaces frames and titles and creates no duplicates, and reuses sections by name. | Approved plan, 2026-12-08 | The user's run in Figma |
| FI-4 | A failing file is listed in the report and does not stop the batch. | Approved plan, 2026-12-08 | `tests/design/figma-plugin.spec.js` |
| FI-5 | The single-file import keeps working. | Approved plan, 2026-12-08 | `tests/design/figma-plugin.spec.js` |
| FI-6 | A popup raised with `z-index` is drawn above later content and is not cut by an overflow that does not clip it in the browser. | User's run in Figma, 2026-12-08 | `tests/design/figma-plugin.spec.js`, then the user's re-import |

Constraints: local commits only. The plugin reaches only Google Fonts.

## Progress

- [x] Copy the plugin into `tools/figma-import/`.
- [x] Write `canvas-manifest.json` in the export.
- [x] Add the folder import to the plugin.
- [x] Tests, checks and documents.
- [ ] The user's run in Figma.

## Current State

Branch `main`. Latest verified commit `3391ea1`: the plugin builds, all 644 design tests and `design:check` pass, and the export of 610 files is in `design/.figma/`. Nothing has run inside Figma yet.

## Decision Log

- 2026-12-08. [ADR 0073](../../decisions/0073-own-batch-import-plugin.md): our own batch plugin replaces html.to.design.
- 2026-12-08. Defect from the user's run, added as FI-6: the account menu was cut and the workspace menu covered. The plugin now moves raised `absolute` and `fixed` layers up the tree; `sticky` cells stay.

## Next Step

The user loads the plugin in the Figma desktop app and imports `1 · Workspace Home` twice, to check placement (FI-1) and replacement (FI-3). The other screens follow.
