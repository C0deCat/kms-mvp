# 0012. Keep the Canvas Source in the Repository

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The canvas was published from a temporary session folder, which a reboot or cleanup can erase. A new session could not see how round 1 was built or compare rounds by diff.

## Decision

The canvas source lives in [design/canvas](../../design/canvas/project/canvas.json). The `project/` folder holds `canvas.json` and the `.dc.html` artboards at their served paths. Agents edit these files in the repository and publish the canvas with `design/canvas` as the root. If the user edits the canvas on claude.ai, the agent reads the published version back into the repository before making further changes.

## Consequences

- Every canvas change is versioned with the documentation that describes it.
- The documentation validator checks that `canvas.json` is valid, that each board file exists, and that each artboard is on the canvas.
- The [Claude Design canvas reference](../references/claude-design-canvas.md) describes the file format and publishing rules.
