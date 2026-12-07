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
- [x] Exercise a late discovery in the Files pilot: restore a missed binding requirement and recheck it, or record an optional recommendation separately.
- [x] Replay the Files slice of Phase 6 using its original inputs. Check that the resulting criteria cover opening an uploaded PDF or image and returning to the same file and list position. Use [F-54](../open-findings.md) as the answer key after collection. Done in the [Files replay pilot](../pilots/2026-12-06-files-replay.md).
- [x] Pilot a non-UI task with a user constraint, overlapping guidance and a material conflict. Check that only relevant skills contribute requirements and user input resolves the conflict. The pilot task is a `scripts/check-docs.py` rule that enforces the acceptance record format in active plans dated from 2026-12-05. Record the agreed rule in an ADR before building it, then update the harness map and the validator list in the agent workflow. Done in the [validator pilot record](../pilots/2026-12-06-validator-record.md) and [ADR 0068](../../decisions/0068-validate-acceptance-records.md).
- [x] Refine the skill from both pilots, link it from `AGENTS.md` and the agent workflow, validate, and record acceptance against CR-1 through CR-6.

## Acceptance

Verdict: **Accepted** on 2026-12-06, with the limits below. Evidence: the [Files replay pilot](../pilots/2026-12-06-files-replay.md), the [validator pilot](../pilots/2026-12-06-validator-record.md), and `python scripts/check-docs.py` passing at the closing commit.

| ID | Status | Evidence |
| --- | --- | --- |
| CR-1 | PASS | Both records cite user decisions, ADRs, boards, the registry, findings and skill provisions. The Files pilot lists the skills it used and left out, with reasons. Both separate binding rows from advice and assumptions. The refined skill now keeps only binding rows in the table. |
| CR-2 | PASS | Every row has an ID, a source and a check, and the records list constraints, scope and questions. The Files record reuses S05-S1 to S05-S6 and S06-B1. The CR-6 reviewer picked the check for each row. ADR 0068 makes the validator enforce the columns. |
| CR-3 | PASS | The validator pilot put the Source-column conflict to the user with both sources and options. After the decision, the same record reflects it as VR-6 and ADR 0068. The Files pilot merged duplicates and wrote 15 questions with sources, options and recommendations. |
| CR-4 | PASS | MO-1 and MO-2 are recorded as missed obligations with their sources. R-1 to R-3 are separate recommendations. The disposition is [F-55](../open-findings.md), with a later phase and a recheck. Limit: the Files record was a replay and was never agreed with the user, so its post-agreement change was simulated. |
| CR-5 | PASS | The UI and non-UI pilots both ran. The canonical skill and its Claude wrapper pass the validator. The skill is linked from `AGENTS.md`, the agent workflow, the design workflow, `$design-iteration` and the prototype overview. Limit: the skill was run only in Claude Code. Codex reads the same `.agents/skills/` source. |
| CR-6 | PASS | The reviewer judged the Phase 6 build against the record alone and cited criterion IDs and evidence. It traced GOST 4.7.3 to P6F-13, its scenario and FAIL. It separated binding missed obligations from Impeccable and Nielsen heuristics. |

## Current State

Branch `main`. Latest verified commit `f6274c8`. The skill, the review migration, the record check and both pilots are complete, and the plan is accepted. The Files pilot found more Phase 6 differences from the boards, tracked as F-55 for Phase 8.

## Decision Log

- 2026-12-05. [ADR 0066](../../decisions/0066-task-acceptance-requirements.md) records the agreed purpose. Use the existing [project skill and wrapper convention](../../development/agent-workflow.md#skills).
- 2026-12-05. [ADR 0067](../../decisions/0067-specialist-input-to-task-acceptance.md) defines how specialist input and late findings enter the agreed record.
- 2026-12-06. The user chose to run the whole plan, including both pilots, in one session. The validator will enforce the record format in active plans dated from 2026-12-05, and collecting the requirements for that check is the non-UI pilot.
- 2026-12-06. The validator pilot raised a conflict: this plan's own table had no Source column. After asking what the column holds and why, the user chose to add it rather than exempt the plan. The user also chose to check `ID | Criterion` tables in any active plan, so phase records in the prototype plan are covered. [ADR 0068](../../decisions/0068-validate-acceptance-records.md).
- 2026-12-06. The Files pilot was replayed blind from `382f328` and recovered F-54 before implementation. Its review found more board differences in the Phase 6 build, opened as [F-55](../open-findings.md). The skill was refined from both pilots. Changes include source precedence, component READMEs, binding board actions, registry IDs for board-only criteria, regression, data and boundary rows, the coverage list, committing the record before the build, and the reviewer's role.

## Next Step

None. Phase 7 of the [prototype plan](../completed/2026-12-02-prototype.md) starts with its acceptance record.
