# 0072. Figma Holds an HTML-Imported Mirror of the Canvases

- **Status:** Accepted
- **Date:** 2026-12-08

## Context

The Figma file «KMS MVP» was an archive of earlier directions ([design workflow](../design/design-workflow.md#figma-archive)). The team now also wants the current boards and the KMS Catalog components in Figma. Constraints found on 2026-12-08:
- The Figma MCP offers no HTML capture tool. `use_figma` builds native layers one by one, which costs model tokens for each of about 600 frames.
- The cloud container cannot reach figma.com, and no user computer is attached, so a plugin cannot be driven from the session.
- The Figma Starter plan allows 3 pages per file.

## Decision

- The workbench command `npm run design:figma` writes one self-contained static HTML file per board and component preview, with no model in the loop. Scripts are removed, local styles and images are inlined, viewport units are fixed to the frame height, and the Google Fonts link stays. `--zip` adds one zip per Figma section.
- The user imports the files with the html.to.design plugin. Figma is a mirror made at milestones, like the Claude Design sync, and local boards stay the source of truth.
- Desktop file «KMS MVP» has three pages: `Архив` (the earlier directions), `Desktop` and `KMS Catalog`. On `Desktop`, every screen of the screen map is a section named like its canvas page, for example `1 · Workspace Home`. Phone boards go into the file «KMS MVP Mobile», page `Phone`, with the same section names. Style rounds 1 and 2 are not exported.

## Alternatives

- One page per screen: blocked by the Starter limit of 3 pages.
- Native layers through `use_figma`: editable, but costs model tokens per frame.

## Consequences

- Imported frames are plain layers, not Figma components.
- A re-import replaces the section contents by hand. Nothing in Figma flows back into the repository.
