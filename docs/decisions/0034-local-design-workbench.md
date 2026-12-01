# 0034. Render and Check Designs Locally with Our Own Runtime

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The artboards in `design/canvas/project/` load `./support.js`, which only the Claude Design canvas serves, and the component previews in `design/system/project/` expect the host to load React first. The repository copy could not be opened without claude.ai. Other agents could not inspect a design or check it independently, and there was nothing to run automated design tests against.

## Decision

- The repository is the source of the canvas and the design system. Claude Design is where they are published and where the user reviews them.
- A local [design workbench](../development/design-workbench.md) in `tools/design/` renders both with our own runtime for the canvas format (`<x-dc>`, `x-import`, `sc-for`, `sc-if`, `{{holes}}`, `DCLogic`), on React 18 from `node_modules`. We write our own runtime instead of copying the canvas's `support.js`, which belongs to the Design artifact type and can change without notice.
- The stack is Node with Playwright. Designs are edited as files, and the viewer reloads on save. It has no in-browser editing.
- Import and export go through the workbench CLI. `design:export` lists the files changed since the last publish recorded in `design/sync.json`. `design:import` compares files read from Claude Design with the repository and writes them on request. The Artifact tool still does the publishing and reading itself.
- `design:check` runs in the pre-commit hook. `test:design` renders every artboard and component preview.

## Consequences

- Agents can inspect, screenshot, and test designs without claude.ai, so helper agents can do routine work and independent checks.
- The local runtime can drift from the canvas renderer. It covers only the features the artboards use. When an artboard uses a new feature, extend the runtime and its tests in the same change, and compare a few boards with the published canvas.
- The first run found four search artboards that bind `{{yes}}` without defining it, which dropped the indent of nested sidebar items. They are fixed in the repository and need publishing.
- Visual regression, axe accessibility checks, and glossary checks on rendered text can be added to the same test harness.
