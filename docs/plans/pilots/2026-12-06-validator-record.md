# Pilot 2: Acceptance Record for the Record-Format Check

A non-UI pilot of [`$collect-requirements`](../../../.agents/skills/collect-requirements/SKILL.md) for the [collect-requirements plan](../completed/2026-12-05-collect-requirements.md) (CR-3, CR-5). The task is the validator rule that enforces the acceptance record format. This file keeps the agreed record and the questions put to the user before agreement. Agreed on 2026-12-06, before the rule was built.

## Record

The validator `scripts/check-docs.py` fails a commit when an active plan dated from 2026-12-05 lacks a well-formed acceptance record. In scope: the rule, its error messages, the harness map and agent workflow documentation, and an ADR. Out of scope: records outside plans (a small task's checklist), the content quality of criteria, and completed plans.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| VR-1 | An active plan whose file name date is 2026-12-05 or later has a table in `## Task and Acceptance` with the columns ID, Criterion, Source and Verification. Without one, the validator reports the plan and says how to add it. | User, 2026-12-06. [Skill record format](../../../.agents/skills/collect-requirements/references/record-example.md). [ADR 0066](../../decisions/0066-task-acceptance-requirements.md) | Run the validator on a scratch copy of a plan without the table, and on one with a missing Source column |
| VR-2 | Every row has a non-empty ID, Criterion, Source and Verification, and IDs are unique within the table. Errors name the file and line. | [Skill step 4](../../../.agents/skills/collect-requirements/SKILL.md#4-draft-the-record). [ADR 0014](../../decisions/0014-harness-map-and-checks.md) (messages say how to fix) | Scratch copies with an empty Source cell and a duplicate ID |
| VR-3 | Plans dated before 2026-12-05 and completed plans pass unchanged. | User, 2026-12-06. The `SHAPING_FROM` precedent in `iteration_errors` ([ADR 0040](../../decisions/0040-agent-neutral-design-workflow.md)) | The validator passes on the current tree, including the prototype and design plans |
| VR-4 | The rule is recorded in an ADR, and the harness map row for `docs/plans/*` and the validator list in the agent workflow describe it. | [AGENTS.md](../../../AGENTS.md) (every decision as an ADR). [Harness map](../../harness.md) (add a check with its row) | Inspect the ADR, the map row and the workflow list; the validator passes |
| VR-5 | The rule reuses the existing Markdown helpers and keeps the validator read-only and offline. | [Agent workflow](../../development/agent-workflow.md#harness-checks) (no writes or network requests) | Code review of the diff; the pre-commit hook passes |
| VR-6 | In any active plan, whatever its date, a table whose header starts with `ID \| Criterion` gets the VR-1 column and VR-2 row checks. | User, 2026-12-06 (Q2). [Prototype overview](../../prototype/README.md#phase-acceptance-record) (phase records in the 2026-12-02 plan) | A scratch copy of the prototype plan with a phase record missing its Source column fails; the current plan passes |

Constraints: Python 3.9 compatible; one local milestone commit; the user's unrelated working-tree changes stay out of it.

Skills considered: `$doc-gardening` contributes only the boundary that meaning stays its job, which is the out-of-scope line above. `$iso-9241-dialogue-review`, `$impeccable` and the design skills do not apply to a non-UI validator rule. The environment skills `engineering:testing-strategy` and `engineering:code-review` were considered. Their advice, such as negative test cases, is already covered by VR-1 and VR-2, so they add no separate criteria.

Questions put to the user, both decided on 2026-12-06:

- **Q1, conflict.** The [collect-requirements plan](../completed/2026-12-05-collect-requirements.md) is dated 2026-12-05, but its criteria table has the columns `ID | The skill is ready when… | Verification` and no Source column. VR-1 would fail it. One option is to add a Source column to that plan, which keeps one format. The other is to exempt it or accept its header, which leaves an exception in the first plan the rule covers. Recommendation: add the column. **Decided:** after asking what the column holds and why, the user chose to add the column.
- **Q2, missing decision.** The prototype overview now asks for a phase record as a subsection of the 2026-12-02 prototype plan, which VR-3 exempts by date. One option is to also check any table in an active plan whose header starts with `ID | Criterion`, whatever the plan's date. That validates the Phase 7 and 8 records without touching older content. The other is to keep the date rule only. Recommendation: check the opt-in tables too. **Decided:** check them, now VR-6.
- **Assumption A1.** Columns are matched by name, case-insensitively. Extra columns, such as Status, are allowed.

## Changes After Agreement

None yet. The ADR, implementation and verification are recorded in the [collect-requirements plan](../completed/2026-12-05-collect-requirements.md).
