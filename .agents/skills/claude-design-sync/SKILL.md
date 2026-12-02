---
name: claude-design-sync
description: Sync a finished KMS MVP milestone to Claude Design - read and merge edits made on claude.ai, publish the KMS Catalog design system and the canvas, record the versions, and read them back. Use at the end of a design milestone, only in a runtime that can read and publish claude.ai artifacts.
---

# Claude Design Sync

Design work is local, and Claude Design receives it once per milestone ([ADR 0037](../../../docs/decisions/0037-local-design-sync-at-milestones.md), [ADR 0040](../../../docs/decisions/0040-agent-neutral-design-workflow.md)). The commands are in the [design workbench](../../../docs/development/design-workbench.md#syncing-with-claude-design).

| Artifact | URL | Root | Page file |
| --- | --- | --- | --- |
| Design system | <https://claude.ai/artifact/9AEpfJdN1f33r4953XmyTJ> | `design/system` | `project/design-system.json` |
| Canvas | <https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri> | `design/canvas` | `project/canvas.json` |
| Phone canvas | <https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck> | `design/canvas-phone` | `project/canvas.json` |

The two canvases hold the desktop and the phone boards ([ADR 0055](../../../docs/decisions/0055-separate-phone-canvas.md)). Each step that names the canvas applies to both, with `canvas` or `phone` as the CLI target.

## Capability Gate

You need a tool that reads published artifact files by path and publishes files to an existing artifact. In Claude Code that is the Artifact tool. Without one, stop. Write «sync pending since <commit>» in the active plan's Current State and tell the user. The milestone is still complete.

Don't check renders on claude.ai unless the user asks. They review the visuals there.

## Steps

1. **Start clean.** Commit the milestone. Note the commits in `design/sync.json`: these are the last synced state.
2. **Read the published state** into a new, empty scratch folder per artifact. Never reuse a folder, because stale files show up as false changes.
   - For each artifact, list its published files and read every file under `project/` that also exists in the repository. Also read `project/canvas.json` and `project/design-system.json`.
   - Compare each published file with the repository at the last synced commit (`git show <commit>:<path>`), not with the working tree. A file that differs there was edited on claude.ai.
3. **Merge edits made on claude.ai.**
   - For an artboard or component file, apply the remote version with `npm run design:import -- <dir> <canvas|phone|system> --apply` (limit the folder to the changed files). If the file also changed locally, merge it by hand.
   - For `canvas.json`, apply only the keys and entries that changed remotely (page order, notes, board positions) onto the local file, and keep local additions.
   - Run `design:check` and `test:design`, and commit «Merge … edited on claude.ai». Tell the user what was merged.
4. **Publish the design system** if `npm run design:export -- system` lists files.
   - Publish those files to the system's URL with root `design/system`. Pass `project/design-system.json` as the page file and the rest as supporting files.
   - Send `project/components/index.d.ts` with content type `text/plain`.
   - Then run `npm run design:export -- system --mark <version id>`.
5. **Reinstall on the canvases.** Run `npm run design:install-ds -- --version <version id>`, then `design:check` and `test:design`, and commit.
6. **Publish the canvases.** Publish the list from `npm run design:export -- canvas` with root `design/canvas`, and from `design:export -- phone` with root `design/canvas-phone`. Pass `project/canvas.json` as the page file and the boards and `ds/kms/` files as supporting files. A call takes at most 255 paths, so send a longer list in several calls with the index in the last. Then run `npm run design:export -- <canvas|phone> --mark <version id>`.
   - If the tool reports a newer published version than the one you read, return to step 2.
   - If it warns that files it replaced were saved from the page, check they were unchanged at the last synced commit (step 2). Tell the user which files those were.
7. **Read back.**
   - Read `project/canvas.json`, the new and changed boards, and `ds/kms/components/*` into another empty folder.
   - Run `npm run design:import -- <dir> <canvas|phone>` for each canvas. It must report 0 changed.
   - Do the same for the system's changed files.
8. **Refresh the format mirror.**
   - Read the canvas's `SKILL.md` and `artifact-type/reference/{format,design-system-components,craft,view-state}.md`.
   - Compare them with `.agents/skills/claude-design-canvas/references/`. `SKILL.md` maps to `type-skill.md`.
   - If they differ, replace the copies, update the version line in that skill, and note the change for the user.
9. **Record.**
   - Write both version ids in the [screen map](../../../docs/design/screens.md) summary and the active plan's Current State.
   - Run `python scripts/check-docs.py` and commit «Record the milestone sync». Do not push unless the user asks.
