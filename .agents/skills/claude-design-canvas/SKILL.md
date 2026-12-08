---
name: claude-design-canvas
description: Author and edit KMS MVP artboards in the Claude Design canvas format (.dc.html, canvas.json, design system mounts). Use before writing or changing any file in design/canvas/project/ or design/canvas-phone/project/, or when a board, hole, sc-for, sc-if, x-import, note or canvas.json entry behaves unexpectedly.
---

# Claude Design Canvas Format

The desktop canvas in `design/canvas/project/` and the phone canvas in `design/canvas-phone/project/` ([ADR 0055](../../../docs/decisions/0055-separate-phone-canvas.md)) use the Claude Design canvas format. The `references/` folder is a verbatim copy of the format guide that the Design artifact type publishes next to the canvas, so every agent can read it without claude.ai access ([ADR 0040](../../../docs/decisions/0040-agent-neutral-design-workflow.md)).

- **Source:** the `SKILL.md` and `artifact-type/reference/*.md` files of the [KMS MVP canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri), copied at canvas version `1796191606-40c4`. `SKILL.md`, `design-system-components.md` and `view-state.md` were refreshed at `1796727227-e661`, and `format.md` and `craft.md` were checked unchanged there. The [KMS MVP · Phone canvas](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck) still serves an older type release at `1796727245-57ea`. `$claude-design-sync` refreshes the copy at each milestone sync. Do not edit the copies by hand.
- **Scope:** the copies are written for an agent that works on claude.ai through the Artifact tool. Here the canvas is edited locally and synced at milestone end ([ADR 0037](../../../docs/decisions/0037-local-design-sync-at-milestones.md)). Read them for the file format and design craft. Skip what concerns publishing calls, the artifact database, comments, rooms, uploads by id and `type_url`: `$claude-design-sync` covers publishing.

## What to Read

| Task | Read |
| --- | --- |
| Write or change an artboard: holes, attributes, events, `sc-for`, `sc-if`, `data-props`, `$preview`, child artboards, links between artboards | [format.md](references/format.md) |
| Fields of `canvas.json`: `boards`, `order`, `pages`, `notes`, `designSystems`, frame sizes and spacing | [type-skill.md](references/type-skill.md), sections "The canvas's files: exact shapes" and "One artboard: the skeleton" |
| Mount KMS Catalog components with `x-import`, and how `ds/kms/` is installed | [design-system-components.md](references/design-system-components.md) |
| Craft: layout that survives editing, accessible controls, content rules | [craft.md](references/craft.md) |
| Which artboards a viewer sees, and the canvas state links | [view-state.md](references/view-state.md) |

## Project Rules on Top of the Format

- Follow the [board rules](../design-iteration/references/artboard-rules.md) and the [canvas reference](../../../docs/references/claude-design-canvas.md).
- Mount KMS Catalog components (`Kms.<Name>`) for every control and pattern. Local markup only lays the page out. `npm run design:check` enforces this.
- A board that has a screen source in `design/canvas/src/` is generated. Edit the source and run `npm run design:build`, never the `.dc.html`.
- Check every change locally with `npm run design:check`, `npm run test:design` and `npm run design:shots`.
