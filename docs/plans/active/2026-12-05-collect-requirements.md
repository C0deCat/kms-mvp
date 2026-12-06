# Create the collect-requirements Skill

## Task and Acceptance

Create a project skill that turns a request and its applicable sources into one agreed, maintainable task acceptance record. Use the task's existing plan when available. For a small standalone task, a short checklist in its agreed work record is sufficient. The skill is ready when every criterion below holds.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| CR-1 | It identifies the requested outcome and scope, follows relevant references from the project entry point, and considers user instructions, decisions, conventions, findings, approved designs and applicable project or environment skills. | [ADR 0066](../../decisions/0066-task-acceptance-requirements.md), user, 2026-12-05 | Inspect the pilot records for source references, including relevant skill provisions and user decisions. Distinguish binding requirements from advice and unresolved assumptions. |
| CR-2 | Each acceptance criterion has a stable reference, an observable outcome, its source and a verification method. The record also captures applicable delivery constraints, scope boundaries and open questions. | [ADR 0066](../../decisions/0066-task-acceptance-requirements.md), user, 2026-12-05 | A reviewer can select the check for each criterion and trace it back to a document, design, skill or user decision. Existing behavior IDs are reused where they match. |
| CR-3 | It consolidates duplicates, checks source scope and superseded decisions, and presents genuine conflicts or missing decisions to the user with their consequences. | [ADR 0066](../../decisions/0066-task-acceptance-requirements.md), user, 2026-12-05 | In a pilot with conflicting inputs, the draft shows both sources and the pending decision. After a user decision the same record reflects the agreed outcome. |
| CR-4 | Implementation and review can use the agreed criteria throughout the task. Later discoveries distinguish a defect against an agreed criterion from a proposed change to scope. | [ADR 0066](../../decisions/0066-task-acceptance-requirements.md), [ADR 0067](../../decisions/0067-specialist-input-to-task-acceptance.md) (late findings) | Exercise one change after agreement. Preserve the decision and link the affected criterion, evidence and final disposition, including an explicitly agreed deferral where applicable. |
| CR-5 | The skill works for UI and non-UI work and can be discovered from the project workflows in both supported runtimes. | [ADR 0066](../../decisions/0066-task-acceptance-requirements.md), [skill and wrapper convention](../../development/agent-workflow.md#skills) | Run both pilots below, check the canonical skill and Claude wrapper, and run the project harness. |
| CR-6 | The agreed record contains the applicable obligations regardless of source. Each acceptance verdict cites criterion IDs and evidence. Specialist methods remain available for design and evidence collection. | [ADR 0067](../../decisions/0067-specialist-input-to-task-acceptance.md) | In the Files pilot, have a reviewer work from the record and its linked evidence. Trace a GOST subclause to a scenario and verdict, and distinguish an Impeccable heuristic from a binding design requirement. |

## Progress

- [x] Record the purpose, scope and skill acceptance criteria under [ADR 0066](../../decisions/0066-task-acceptance-requirements.md).
- [x] Draft the canonical skill under `.agents/skills/collect-requirements/` and its Claude wrapper. Include a compact example of the acceptance record.
- [x] Change the project-owned [dialogue review skill](../../../.agents/skills/iso-9241-dialogue-review/SKILL.md), [design iteration skill](../../../.agents/skills/design-iteration/SKILL.md), review brief and workflow entry points together. Select applicable GOST subclauses during collection. At review, use the record's scenario criteria, methods and evidence to issue the verdict. Preserve independent review and the existing design and browser evidence rules.
- [x] Document how the project uses vendored Impeccable and environment skills in the [agent workflow](../../development/agent-workflow.md#specialist-and-environment-skills). Extract relevant obligations and agreed design choices into the record. Use shaping, critique, renders or audits where appropriate.
- [ ] Exercise a late discovery in the Files pilot: restore a missed binding requirement and recheck it, or record an optional recommendation separately.
- [ ] Replay the Files slice of Phase 6 using its original inputs. Check that the resulting criteria cover opening an uploaded PDF or image and returning to the same file and list position. Use [F-54](../open-findings.md) as the answer key after collection.
- [x] Pilot a non-UI task with a user constraint, overlapping guidance and a material conflict. Check that only relevant skills contribute requirements and user input resolves the conflict. The pilot task is a `scripts/check-docs.py` rule that enforces the acceptance record format in active plans dated from 2026-12-05. Record the agreed rule in an ADR before building it, then update the harness map and the validator list in the agent workflow. Done in the [validator pilot record](../pilots/2026-12-06-validator-record.md) and [ADR 0068](../../decisions/0068-validate-acceptance-records.md).
- [ ] Refine the skill from both pilots, link it from `AGENTS.md` and the agent workflow, validate, and record acceptance against CR-1 through CR-6.

## Current State

Branch `main`. Latest verified commit `ff4ad13`. The plan includes the specialist review migration and the validator pilot. The skill and wrapper are drafted at `22a0a89`, and the review skills, brief and workflow documents use the record. The validator pilot is complete and the record check is in `scripts/check-docs.py`. The Files replay is running.

## Decision Log

- 2026-12-05. [ADR 0066](../../decisions/0066-task-acceptance-requirements.md) records the agreed purpose. Use the existing [project skill and wrapper convention](../../development/agent-workflow.md#skills).
- 2026-12-05. [ADR 0067](../../decisions/0067-specialist-input-to-task-acceptance.md) defines how specialist input and late findings enter the agreed record.
- 2026-12-06. The user chose to run the whole plan, including both pilots, in one session. The validator will enforce the record format in active plans dated from 2026-12-05, and collecting the requirements for that check is the non-UI pilot.
- 2026-12-06. The validator pilot raised a conflict: this plan's own table had no Source column. After asking what the column holds and why, the user chose to add it rather than exempt the plan. The user also chose to check `ID | Criterion` tables in any active plan, so phase records in the prototype plan are covered. [ADR 0068](../../decisions/0068-validate-acceptance-records.md).

## Next Step

Draft the skill instructions and example. Start with source selection, the user decision step, and the handoff of agreed criteria to implementation and review.
