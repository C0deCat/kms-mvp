# Design Workbench

The local tooling for the canvas and the design system in `design/`, as decided in [ADR 0034](../decisions/0034-local-design-workbench.md). It renders artboards and component previews without claude.ai, reloads them as files change, checks them, and moves files to and from Claude Design.

## Setup

Node 20 or newer. Run once per clone:

```powershell
npm ci
```

```powershell
npx playwright install chromium
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run design` | Starts the viewer at `http://localhost:8791` with live reload. In the Claude desktop app, use the `design` entry in `.claude/launch.json`. |
| `npm run design:check` | Static checks without a browser: boards and files match, every `x-import` names an installed component, every hole names a value from `renderVals()`, `sc-for` and `sc-if` are well formed, `ds/kms/` is byte-identical to the design system source, and generated boards match their screen sources. On screen pages it rejects native controls and scripted `div`s in artboard markup, and warns about local component styling and unknown classes ([ADR 0040](../decisions/0040-agent-neutral-design-workflow.md)). Runs in the pre-commit hook. |
| `npm run design:build -- --page screen-11` | Writes the boards of the screen sources in `design/canvas/src/` with the shared shell in `tools/design/lib/artboard.js`. Without `--page` it builds every source and refreshes the shared database navigation on current hand-authored boards. Use `--check` to compare generated boards and `design:check` to validate the full canvas. |
| `npm run test:design` | Renders every artboard and component preview in Chromium and fails on runtime errors, console errors, failed local requests, or an empty render. |
| `npm run design:shots -- --page screen-05` | Screenshots into `design/.shots/` (not tracked). Also takes `--board <id>`, `--component <Name>`, and `--only canvas` or `--only system`. |
| `npm run design:figma` | Writes one static HTML file per board and component preview into `design/.figma/` (untracked), with `canvas-manifest.json`, the Figma layout of every frame. `--zip` adds one zip per section. Takes `--page`, `--board` and `--component` like `design:shots`. Style rounds are skipped. Import the folder with the [batch import plugin](../../tools/figma-import/README.md) ([ADR 0073](../decisions/0073-own-batch-import-plugin.md)). |
| `npm run ui:build` | Builds the TypeScript catalog for the web application and writes the browser bundle, stylesheet, types, and token styles into `design/system/project/`. |
| `npm run ui:typecheck`, `npm run lint`, `npm run test:ui` | Checks the catalog types, lint rules, and component interactions. |
| `npm run design:install-ds -- --version <id>` | Copies the built design system into `ds/kms/` of both canvases and records the version in each `canvas.json`. |
| `npm run design:export -- canvas` | Lists the files changed since the last publish, as the `url`, `root`, and `files` for the Artifact publish call. Use `phone` for the phone canvas, `system` for the design system, and `--all` to list everything. |
| `npm run design:export -- canvas --mark <version>` | Records a finished publish in `design/sync.json`. Commit first. |
| `npm run design:import -- <dir> canvas` | Compares files read from Claude Design with the repository. Add `--apply` to write them, and `--delete` after a full read to remove files that are no longer published. |

The render smoke tests substitute the Google Fonts stylesheet so they can run independently of the font service. Screenshot reviews use the fonts loaded by the workbench.

## Viewer

- **Canvas.** Pages from `canvas.json` with their notes and board thumbnails. A board opens at its canvas size with zoom. Links use the canvas fragments: `#page-screen-05`, `#artboard-DS-Files`.
- **Inspector.** For an artboard: the component tree with resolved props and the hole each prop is bound to, the `renderVals()` data, and runtime errors with line numbers.
- **Design system.** The README, a token table, and each component's preview with its README, at `#component-Button`.

## Syncing with Claude Design

Design work stays local. Claude Design is synced once, at the end of a milestone ([ADR 0037](../decisions/0037-local-design-sync-at-milestones.md)). The full procedure, including merging edits made on claude.ai, is [`$claude-design-sync`](../../.agents/skills/claude-design-sync/SKILL.md). Publishing and reading need a runtime with claude.ai artifact access, and the CLI prepares and checks each side.

1. **Work locally.** Edit the files, watch them in the viewer, and use `design:shots` for reviews. Run `design:check` and `test:design`, and commit each milestone step.
2. **Start the sync** by reading the published files into a scratch folder with the Artifact tool (`read` with `paths` and `out_dir`), then run `design:import <out_dir> canvas` (or `phone`, or `system`). If something changed on claude.ai, merge it with `--apply`, recheck, and commit.
3. **Publish** the list from `design:export` with `design/system` as the root first if the system changed, then `design/canvas` and `design/canvas-phone`. Record each result with `design:export -- <side> --mark <version>`, read it back, and commit `design/sync.json`.

After a local catalog change, run `npm run ui:build` and `npm run design:install-ds`. The static check rebuilds the catalog in memory and compares the result with the generated files. After a design system publish, run `design:install-ds -- --version <id>` and publish the canvas copy, as described in the [KMS Catalog page](../design-system/kms-catalog.md).

## Phone Boards

Phone boards (ADR 0053) are generated with `phoneBoard()` from `design/canvas/src/screen-NN.js`. `design:build` writes them into the phone canvas, `design/canvas-phone/project/`, which is published as its own artifact ([ADR 0055](../decisions/0055-separate-phone-canvas.md)). A board whose file name has a `-Phone` segment belongs there, and `design:check` fails when a board sits in the wrong canvas. Three helpers in `tools/design/phone/` keep them in shape:

- `python tools/design/phone/place.py <prefix>…` places new boards in a row on their page in `canvas.json`. Pipe in the board files in source order, one per line.
- `node tools/design/phone/heights.mjs '<regex>' [--fix]` prints each board whose frame differs from its content height. `--fix` writes the height into the screen source and `canvas.json`; then rebuild the page and run it again.
- `node tools/design/phone/targets.mjs '<regex>'` lists targets under 44 px, unnamed controls, content wider than the frame and overflow. Links inside running text are exempt.

## Independent Checks by Helper Agents

A helper agent can work from the repository alone: start the server or use `design:shots` for the boards in scope, read `design:check` and `test:design`, and look at screenshots. Reviews and acceptance in the [design workflow](../design/design-workflow.md) use these local renders.

## Layout

- `tools/design/runtime/` holds the local DC runtime. `dc-core.js` is the parser and the hole evaluator, shared with Node. `dc-runtime.js` renders an artboard. `probe.js` reports errors and readiness in `window.__dc`. `reload.js` is the live reload client.
- `tools/design/server.js` serves the viewer, `/canvas/` with a generated `support.js`, `/system/` with React and the bundle injected into previews, and `/api/canvas` and `/api/ds`. The local React 19 bundle exposes `window.React` and `window.ReactDOM` for the canvas and component previews.
- `tools/design/lib/` reads the canvas and the design system and drives Chromium.
- `tests/design/` holds the Playwright render tests.

The runtime covers only the features the artboards use. When an artboard needs a new one, extend `dc-runtime.js`, add a board that uses it, and compare it once with the published canvas.
