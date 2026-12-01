---
name: design-iteration
description: Run a KMS MVP screen design iteration end to end, from baseline and plan through components, boards, local checks, independent review and ISO acceptance to the iteration record and milestone commit. Use whenever a screen, state or artboard is designed or changed.
---

# Claude Wrapper for Design Iteration

The skill is maintained in one place for every agent runtime. Read the [skill instructions](../../../.agents/skills/design-iteration/SKILL.md) in full, then follow them. Keep the `name` and `description` above identical to the source skill. `scripts/check-docs.py` enforces this. In Claude Code, plan mode drafts the plan; copy the approved plan into `docs/plans/active/`. Run the independent review as a general-purpose subagent with the filled-in review brief.
