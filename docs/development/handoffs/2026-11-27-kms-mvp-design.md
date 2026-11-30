# KMS MVP Design Handoff

## Task and Acceptance

Design the main MVP screens on the Claude Design canvas. First, choose the overall style through rounds of Campaign Workspace versions with the user. Then build the design system and the remaining screens from the [screen map](../../design/screens.md) in the chosen style. Acceptance follows the [design workflow](../../design/design-workflow.md), ending with the dialogue review once a prototype exists.

## Current Milestone

Round 1 of the style exploration is on the canvas with three new directions: A. Catalog, B. Reference, and C. Run-through. Each shows the same campaign workspace, including a linked view of the NPC database that follows the [record database model](../../product/overview.md#record-databases).

- [KMS MVP canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri)
- [Round 1 record](../../design/iterations/2026-11-28-claude-design-style-exploration.md)
- [Figma archive and direction C refinement](../../design/iterations/2026-11-28-campaign-search-refinement.md)

Claude Code is set up for the project through [CLAUDE.md](../../../CLAUDE.md), project skill wrappers, and a user-level `$impeccable` junction. Branch is `main`. The latest verified commit before this milestone was `0525313`.

## Decisions

- The Claude Design canvas is the primary design workspace, and Figma is an archive.
- The earlier “KMS” design system artifact is not used. A new system will be built from the chosen style.
- Record databases follow Notion's behavior: table views only, side peek plus full page, rollup and person properties, linked views, and templates.
- The user prefers style A from round 1.
- KMS is a general-purpose core with modules, and the TTRPG module ships with the MVP. Sessions, rules, settings, audio recordings, PDF fragment comments, and the personal home follow the [product overview](../../product/overview.md#core-and-modules).
- US-46 to US-54 are reserved for the additional MVP stories from the architecture draft (practical work 2), which the user is reviewing. Stories added during design start at US-55.

## Next Step

Finish the review of the additional MVP requirements from the architecture draft and record the accepted ones in the story catalog and screen map. Then build round 2 in style A on a new canvas page with the recorded decisions, and continue until the user confirms the style. Then create the design system artifact, install it on the canvas, rebuild the workspace with its components, and continue with the remaining screens and the search prototype.
