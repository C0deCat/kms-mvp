# Claude Design Canvas

How the [KMS MVP canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri) is stored and published. The authoritative format guide is the Design artifact type's own reference, mirrored verbatim in [`$claude-design-canvas`](../../.agents/skills/claude-design-canvas/SKILL.md). Read it before changing an artboard. The board rules are in the [design iteration skill](../../.agents/skills/design-iteration/references/artboard-rules.md). This page records the project-specific rules.

## Source Layout

The source lives in `design/canvas/project/`, as decided in [ADR 0012](../decisions/0012-canvas-source-in-repository.md). Phone boards live in `design/canvas-phone/project/` and are published as the [KMS MVP · Phone canvas](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck) ([ADR 0055](../decisions/0055-separate-phone-canvas.md)). Both folders use the same format and the same `ds/kms/` install.

- `ds/kms/` is the installed copy of the [KMS Catalog design system](../design-system/kms-catalog.md). Its `designSystems` record refers to the artifact built from `design/system/project/`. Run `npm run ui:build` to build the canvas files from the TypeScript components in `packages/ui/src/` and the tokens in `design/system/project/tokens.json`.
- `canvas.json` is the canvas index. `pages` lists canvas pages. `boards` maps each artboard file to its position, size, title, page, and `expand` mode. `order` lists the boards, and `notes` holds titles and annotations. `designSystems` lists installed design systems.
- Each `*.dc.html` file is one artboard. It contains an `<x-dc>` root, a `<helmet>` with fonts and styles, `<sc-for>` and `<sc-if>` for repetition and conditions, `{{hole}}` lookups for data, and a script with `class Component extends DCLogic` whose `renderVals()` supplies the values. Sample data goes in `data-props` with `$preview`.
- Full-page artboards are 1440 wide and use `"expand": "fill"`. The layout is fluid: the sidebar wraps, and the content uses `flex: 999 1 560px`.

## Working Rules

- Each screen has its own page with the id `screen-NN` and the name «N · <Screen name>», as decided in [ADR 0029](../decisions/0029-canvas-page-per-screen.md). Put a new screen's artboards on a new page of that kind, and a later iteration's artboards on the screen's existing page. When working on a screen, read only the `boards` entries and files of its page. The style rounds keep `round-1` and `round-2`.
- Read `canvas.json` before changing the layout, and keep existing boards and notes.
- Design locally and publish only at the end of a milestone, in one batch ([ADR 0037](../decisions/0037-local-design-sync-at-milestones.md)). Publish with `design/canvas` as the root so the served paths stay `project/...`.
- Do not verify the render on claude.ai unless the user asks. The user reviews the visuals there. Check renders locally with the [design workbench](../development/design-workbench.md): `npm run design:check` and `npm run test:design` must pass before publishing.
- Publish the files that `npm run design:export -- canvas` lists, then record the version with `--mark`.
- At the start of each sync, read the published canvas. If it has a newer version, read the `project/` files into a scratch folder, compare them with `npm run design:import -- <dir> canvas`, apply them, then merge and publish.
- The canvas leaves elements that match `[role="dialog"][aria-modal="true"]` out of its renders, so a modal dialog shows as an empty scrim. Mount `Kms.ConfirmDialog` on an artboard with `modal="{{no}}"`, where `no` is `false` in `renderVals()`.
- Interface copy follows the [glossary](../design/glossary.md). Archived pages are listed there and are not checked.

## Links

Link canvas items with the canvas URL plus a fragment: `#page-<id>` for a page, `#artboard-<file name without .dc.html>` for an artboard, and `#play-<file name without .dc.html>` for a prototype flow.
