# 0055. Phone boards on a separate canvas

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

The phone layout milestone ([ADR 0053](0053-phone-layout-scope.md)) brings the canvas to 514 artboards. With `canvas.json` and the four installed design system files, that is 519 files. A Claude Design canvas holds at most 512 files, so the milestone sync ([ADR 0037](0037-local-design-sync-at-milestones.md)) cannot publish the canvas as one artifact. KMS Catalog was already published for this milestone. In chat, the user chose a separate phone canvas, and then asked for the same split locally, so that each local canvas matches one published artifact.

## Decision

- Two canvases, each local folder matching one Design artifact:

  | Canvas | Local folder | Published artifact | Holds |
  | --- | --- | --- | --- |
  | Desktop | `design/canvas/project/` | [KMS MVP](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri) | the desktop boards and the style rounds |
  | Phone | `design/canvas-phone/project/` | [KMS MVP · Phone](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck) | the phone boards |

- A phone board is an artboard whose file name has a `-Phone` segment, for example `DS-Home-Phone.dc.html` or `DS-Auth-Phone-Error.dc.html`. Every other artboard is a desktop board.
- Each canvas has its own `canvas.json` with its own pages and page title notes, and its own `ds/kms/` copy of KMS Catalog. On the phone canvas each page's phone row starts at the top of the page.
- Screen sources stay in `design/canvas/src/`, one per screen. `design:build` writes each generated board into the canvas it belongs to.
- The workbench treats both as one design: `design:check`, `design:shots`, `test:design` and the viewer cover all boards. The local server keeps one URL space, `/canvas/<board>`, because board names are unique. `design:check` fails when a board sits in the wrong canvas.
- `design:export` and `design:import` take `canvas` or `phone`. `design/sync.json` records both. `install-ds` installs KMS Catalog into both canvases.
- Documents link a phone board through the phone canvas URL and its repository path under `design/canvas-phone/project/`.

## Alternatives

- Keep one local canvas and filter the index at publish time. This was the first version of this decision. The user rejected it, because the local canvas would not match either published artifact.
- Fold the phone states into fewer multi-state boards to stay under 512 files. This would redo boards that were already accepted.
- Leave the canvas unsynced. This would leave Phases 5–8 local and the canvas links in their records unpublished.

## Consequences

- Prototype links stay inside one canvas, because phone boards link only to phone boards (ADR 0053), and desktop boards never link to phone boards.
- Each canvas has room to grow. Desktop has 193 boards, and phone has 321.
- An edit made on claude.ai to either canvas is merged into its own local folder.
