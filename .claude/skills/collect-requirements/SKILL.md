---
name: collect-requirements
description: Collect the applicable requirements for a KMS MVP task, feature, prototype phase or milestone into one agreed acceptance record, resolve gaps and conflicts with the user, and keep the record current through implementation and review. Use before building or reviewing any scoped work, and whenever a late discovery may change agreed acceptance.
---

# Claude Wrapper for Collect Requirements

The skill is maintained in one place for every agent runtime. Before collecting, read the [skill instructions](../../../.agents/skills/collect-requirements/SKILL.md) and the [record example](../../../.agents/skills/collect-requirements/references/record-example.md) in full, then follow them exactly. Ask the user about conflicts and missing decisions with AskUserQuestion. Keep the `name` and `description` above identical to the source skill. `scripts/check-docs.py` enforces this.
