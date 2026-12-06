# 0068. Validate the Format of Acceptance Records in Plans

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

[ADR 0066](0066-task-acceptance-requirements.md) and [ADR 0067](0067-specialist-input-to-task-acceptance.md) make one agreed acceptance record the basis for implementation and review. Each criterion has a stable ID, an observable outcome, its source and a verification method. Unchecked structure drifts ([ADR 0014](0014-harness-map-and-checks.md)). The user asked for the validator to enforce the format. The requirements for the rule were collected in the [non-UI pilot](../plans/pilots/2026-12-06-validator-record.md) of `$collect-requirements`.

## Decision

- `scripts/check-docs.py` checks the `## Task and Acceptance` section of every active plan whose file name date is 2026-12-05 or later. It must contain a table with the columns ID, Criterion, Source and Verification. Columns are matched by name, case-insensitively, and extra columns are allowed.
- In any active plan, whatever its date, a table whose header starts with `ID | Criterion` is checked the same way. Phase records in older plans opt in by using the format.
- In each checked table, every row has a non-empty ID, Criterion, Source and Verification, and IDs are unique within the table.
- The collect-requirements plan adds a Source column to its criteria rather than being exempted, so the first plan under the rule uses the one format.

## Alternatives

- Make Source optional. Rejected because it would weaken the traceability that CR-2 and ADR 0067 require in every future record.
- Check only by date. Rejected because phase records in the 2026-12-02 prototype plan would go unchecked.

## Consequences

The validator does not judge whether a criterion is observable or a source still applies. Review and `$doc-gardening` cover that. Older plans pass unchanged until they add a record in the new format. The harness map and the [agent workflow](../development/agent-workflow.md#harness-checks) list the check.
