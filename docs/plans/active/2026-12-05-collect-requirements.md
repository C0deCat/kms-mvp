# Create the collect-requirements Skill

## Task and Acceptance

Create a project skill that turns a request and its applicable sources into one agreed, maintainable task acceptance record. Use the task's existing plan when available. For a small standalone task, a short checklist in its agreed work record is sufficient.

| ID | The skill is ready when… | Verification |
| --- | --- | --- |
| CR-1 | It identifies the requested outcome and scope, follows relevant references from the project entry point, and considers user instructions, decisions, conventions, findings, approved designs and applicable project or environment skills. | Inspect the pilot records for source references, including relevant skill provisions and user decisions. Distinguish binding requirements from advice and unresolved assumptions. |
| CR-2 | Each acceptance criterion has a stable reference, an observable outcome, its source and a verification method. The record also captures applicable delivery constraints, scope boundaries and open questions. | A reviewer can select the check for each criterion and trace it back to a document, design, skill or user decision. Existing behavior IDs are reused where they match. |
| CR-3 | It consolidates duplicates, checks source scope and superseded decisions, and presents genuine conflicts or missing decisions to the user with their consequences. | In a pilot with conflicting inputs, the draft shows both sources and the pending decision. After a user decision the same record reflects the agreed outcome. |
| CR-4 | Implementation and review can use the agreed criteria throughout the task. Later discoveries distinguish a defect against an agreed criterion from a proposed change to scope. | Exercise one change after agreement. Preserve the decision and link the affected criterion, evidence and final disposition, including an explicitly agreed deferral where applicable. |
| CR-5 | The skill works for UI and non-UI work and can be discovered from the project workflows in both supported runtimes. | Run both pilots below, check the canonical skill and Claude wrapper, and run the project harness. |

## Progress

- [x] Record the purpose, scope and skill acceptance criteria under [ADR 0066](../../decisions/0066-task-acceptance-requirements.md).
- [ ] Draft the canonical skill under `.agents/skills/collect-requirements/` and its Claude wrapper. Include a compact example of the acceptance record.
- [ ] Replay the Files slice of Phase 6 using its original inputs. Check that the resulting criteria cover opening an uploaded PDF or image and returning to the same file and list position. Use [F-54](../open-findings.md) as the answer key after collection.
- [ ] Pilot a non-UI task with a user constraint, overlapping guidance and a material conflict. Check that only relevant skills contribute requirements and user input resolves the conflict.
- [ ] Refine the skill from both pilots, link it from the agent workflow, validate, and record acceptance against CR-1 through CR-5.

## Current State

Branch `main`. Latest verified commit `d7474b5`. Planning is complete. Skill authoring and pilots are pending.

## Decision Log

- 2026-12-05. [ADR 0066](../../decisions/0066-task-acceptance-requirements.md) records the agreed purpose. Use the existing [project skill and wrapper convention](../../development/agent-workflow.md#skills).

## Next Step

Draft the skill instructions and example. Start with source selection, the user decision step, and the handoff of agreed criteria to implementation and review.
