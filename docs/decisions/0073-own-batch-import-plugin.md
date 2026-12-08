# 0073. Import the Figma Mirror with Our Own Batch Plugin

- **Status:** Accepted
- **Date:** 2026-12-08

## Context

[ADR 0072](0072-figma-html-mirror.md) has the user import the exported HTML with html.to.design, one file or selection at a time, and arrange the frames by hand. The export holds about 600 files. The Figma MCP call limit of the Starter plan rules out importing through the connector. The user tried [Open HTML to Figma](https://github.com/kevicebryan/open-htmltofigma) (MIT) on 2026-12-08 and found its single-file import correct.

## Decision

- Keep a copy of Open HTML to Figma at commit `20032b0` in `tools/figma-import/`, with its license, and load it in Figma as a development plugin.
- Add a folder import: it reads the export and its `canvas-manifest.json` and builds every selected screen in one run.
- `npm run design:figma` writes `canvas-manifest.json` in place of `manifest.json`. It computes the whole layout from both `canvas.json` files: one section per screen, stacked vertically, with the boards and titles placed as on the canvas, and the components in a grid. The plugin only places what the manifest says.
- An import goes to the open Figma page. Sections are reused by name, and a frame or title of the same name is replaced.
- The plugin may reach only Google Fonts.
- Viewport units in the export are fixed to the board's canvas height, the height it renders at. This replaces the frame height of ADR 0072, which stretched a board taller than its frame a second time.

## Alternatives

- html.to.design: no layout from our canvas, and manual placement of every frame.
- Native layers through the Figma MCP: blocked by the call limit.

## Consequences

- Imported frames have absolute positions without Auto Layout.
- Fixes of the upstream plugin are merged by hand.
- Nothing in Figma flows back into the repository.
