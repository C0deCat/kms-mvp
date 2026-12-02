---
name: doc-gardening
description: Audit the KMS MVP context harness for drift the validator cannot catch. Compare docs with ADRs, the active plan, open findings, the design status, and the published canvas, then fix stale content in small commits. Use at milestones, before handoffs, or when asked to check or tidy the docs.
---

# Doc Gardening

The validator (`python scripts/check-docs.py`) checks structure. This skill checks meaning. Work from the [harness map](../../../docs/harness.md).

## Steps

1. Run the validator and fix any error first.
2. **Canvas.** Design work is local and the canvas is synced only at milestone end ([ADR 0037](../../../docs/decisions/0037-local-design-sync-at-milestones.md)), so between syncs the repository is ahead by design. Compare `design/sync.json` with the commit history and report unsynced milestones. During a sync, or when asked, list the published files of the [KMS MVP canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri) and the [KMS MVP · Phone canvas](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck), and compare their `project/` hashes with `design/canvas/project/` and `design/canvas-phone/project/` ([ADR 0055](../../../docs/decisions/0055-separate-phone-canvas.md)). If the published version has edits the repository lacks, read them in and report what changed.
3. **Decisions.** For each Accepted ADR in `docs/decisions/`, check that the requirement documents and [PRODUCT.md](../../../PRODUCT.md) describe the decided state. Look for text that contradicts an ADR or still uses replaced wording. Superseded ADRs must link their successor.
4. **Plan.** In `docs/plans/active/`, check that Progress matches the commit history and the canvas, that Current State names a recent verified commit, and that Next Step is still the next step.
5. **Findings and status.** Compare the [open findings](../../../docs/plans/open-findings.md) and the Design Status table in the [screen map](../../../docs/design/screens.md) with the latest iteration records. Close or add findings and update status rows.
6. **Terminology.** Search the documents and current artboards for terms that the [glossary](../../../docs/design/glossary.md) replaced. Add new forbidden phrases to the glossary when a term changes.
7. **External links.** Optionally fetch the external links in `docs/references/` and report broken ones.

## Output

Fix what is clearly stale, run the validator, and commit each independent fix as a milestone. Report anything that needs the user's decision instead of guessing, and record new decisions as ADRs.
