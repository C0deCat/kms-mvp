# 0037. Design locally and sync Claude Design at milestone end

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

Design work used to publish each artboard to the Claude Design canvas as soon as it was written. [ADR 0035](0035-publish-reviewed-screen-batch.md) made one exception for screens 2, 6 and 11, so that design and review could finish locally first. The local design workbench renders, checks and screenshots every artboard and component preview, so claude.ai is not needed while designing. The user decided that all design work happens locally, and that Claude Design is used only to sync the final result of a milestone.

## Decision

- The repository sources, `design/canvas/` and `design/system/`, together with the [design workbench](../development/design-workbench.md), are the design workspace. Iterations, independent reviews and dialogue acceptance use local renders.
- Claude Design is synced once, at the end of a milestone, after acceptance and the milestone commit:
  1. Read the published canvas and design system, and compare them with `design:import` to catch edits made on claude.ai.
  2. Publish the design system if it changed, then run `design:install-ds`.
  3. Publish the canvas in one batch.
  4. Record both versions with `--mark` and read them back.
- Iteration records keep canvas links (`#page-…`, `#artboard-…`). They become valid at the sync.
- Between syncs the local canvas is ahead of the published one by design. Doc gardening compares the two only at the sync.

## Consequences

- This supersedes ADR 0035 and the rule to publish each artboard before writing the next.
- A milestone ends with a sync. A failure on claude.ai no longer blocks design or review. It only delays the sync.
