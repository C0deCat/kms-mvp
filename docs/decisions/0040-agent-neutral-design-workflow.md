# 0040. Agent-neutral design workflow

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The user saw different output from Claude Code and another agent of similar strength. An audit of the screens 2, 6 and 11 work found that much of the workflow came from outside the repository:

- The rule to build artboards from KMS Catalog components existed only as the one-off [ADR 0036](0036-components-for-import-pdf-transcript.md). No check caught hand-written UI, so another agent could skip updating the design system.
- Generators for 21 artboards lived in one agent's temporary folder.
- The Claude Design canvas format, the sync procedure, the independent review brief and the board conventions were known only to Claude Code. Plans were drafted in a runtime-specific planner instead of `docs/plans/active/`.
- `$impeccable` was a per-user install, and nothing recorded whether it ran.

The user asked for the workflow to be the same for every agent, with runtime-specific knowledge moved into project skills.

## Decision

- **Components first.** Artboards on screen pages mount KMS Catalog components. Local markup lays the page out. A pattern the catalog lacks becomes a component first. `design:check` reports native controls and scripted `div`s as errors, and local component styling as warnings.
- **Generated boards.** Screen sources in `design/canvas/src/screen-NN.js` build artboards with the shared shell and sidebar fixture in `tools/design/lib/artboard.js`. `npm run design:build` writes them, and `design:check` fails when a generated board differs from its source. Hand-made boards move to a source when they next change.
- **Project skills carry the procedure:**
  - `$design-iteration`: a screen iteration from baseline to commit, with the review brief and the board rules.
  - `$design-system-component`: adding or changing a component.
  - `$claude-design-sync`: the milestone sync.
  - `$claude-design-canvas`: a verbatim mirror of the Claude Design type's own authoring guide.
  - `$impeccable`: vendored at a fixed version under its Apache-2.0 license.
- **Plans live in the repository.** Every milestone has its plan in `docs/plans/active/`, whichever runtime drafted it.
- **Sync is a capability.** Only a runtime that can read and publish claude.ai artifacts runs `$claude-design-sync`. Others end the milestone at the commit and record «sync pending» in the active plan.
- **Shaping is recorded.** Iteration records dated from 2026-12-02 have a `## Shaping` section that lists the `$impeccable` commands used, or why none were used.

## Consequences

- The components rule of ADR 0036 now applies to every screen.
- The style rounds are an archive and are not linted.
- Updating `$impeccable` or the Claude Design mirror is a reviewed change to the repository.
- Runtime-specific notes stay in `CLAUDE.md` and only map these rules to one runtime's tools.
