# 0029. One Canvas Page per Screen

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The [design workflow](../design/design-workflow.md) gave each iteration its own canvas page. After the style rounds, every screen built on components went onto one page, `kms-catalog`: the home (screen 1), search (screen 7), and the note page (screen 3), 17 artboards in rows. Working on one screen meant loading and scrolling past the others, and every record linked to the same page. The user asked for each designed screen to have its own page, to reduce the context needed when developing the next screens.

## Decision

- Each screen in the [screen map](../design/screens.md) gets its own canvas page with the id `screen-NN` and the name «N · <Screen name>», for example `screen-03`, «3 · Note Page and Editor».
- Later iterations of a screen add or replace artboards on that page instead of opening a new page. The iteration record says which artboards changed.
- Work on one screen reads only its page's artboards. Shared components stay in the design system.
- The style exploration pages `round-1` and `round-2` stay as they are.

## Consequences

- The `kms-catalog` page is replaced by `screen-01`, `screen-03`, and `screen-07`, and the canvas opens on `screen-01`. Artboard files and their `#artboard-` and `#play-` links do not change.
- The [design workflow](../design/design-workflow.md) and the [canvas reference](../references/claude-design-canvas.md) describe the per-screen rule, and the records link each screen's page.
