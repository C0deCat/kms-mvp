# KMS Batch Import

A Figma plugin that imports the exported boards by folder and lays them out as on the local canvases ([ADR 0073](../../docs/decisions/0073-own-batch-import-plugin.md)). It is a copy of [Open HTML to Figma](https://github.com/kevicebryan/open-htmltofigma) at commit `20032b0`, under its [MIT license](LICENSE), with the folder import added, its own name and id, and network access limited to Google Fonts.

## Use

1. Run `npm run design:figma` to write `design/.figma/` with `canvas-manifest.json`.
2. In the Figma desktop app choose Plugins → Development → Import plugin from manifest, and pick `tools/figma-import/manifest.json`. This is needed once.
3. Open the target page: `Desktop` or `KMS Catalog` in the file KMS MVP, `Phone` in KMS MVP Mobile.
4. Run the plugin, choose the folder `design/.figma`, the group and the screens, and click «Import folder».

A section is reused by its name. A repeated import replaces the frames and titles of the same name.

## Change

`ui.html` renders and measures the pages. `code.ts` creates the layers. After editing `code.ts`, run `npm run figma:build` and commit `code.js`. The window is tested by `tests/design/figma-plugin.spec.js`. Section placement runs only inside Figma and has no automated test.
