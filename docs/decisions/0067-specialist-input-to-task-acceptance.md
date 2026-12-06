# 0067. Use Specialist Skills to Inform One Task Acceptance Record

- **Status:** Accepted
- **Date:** 2026-12-05

## Context

[ADR 0066](0066-task-acceptance-requirements.md) calls for one agreed record per task. The dialogue review skill currently selects applicable GOST subclauses and issues a verdict at closeout. Impeccable combines design methods, contextual heuristics and evaluation tools. Applying each source as a separate acceptance checklist would leave the effective criteria distributed.

## Decision

In the planned workflow, collect applicable obligations from all relevant sources before implementation. Express each as a task-specific criterion in the agreed record and cite its origin. Record required evidence and review procedures alongside the criteria they support. Keep contextual advice available for design decisions.

Reviewers use the agreed record to determine acceptance. They can use specialist methods to gather or interpret evidence and independently challenge coverage. If review reveals an omitted binding obligation, correct the record with its source and verify the affected scope before closing it. Route genuine conflicts and proposed scope changes through user agreement. An optional improvement remains a recommendation unless adopted.

## Consequences

The [skill plan](../plans/completed/2026-12-05-collect-requirements.md) includes changes to project-owned review instructions and a pilot of the revised handoff. Existing design comparison and browser evidence requirements in [ADR 0061](0061-prototype-phase-design-acceptance.md) and [ADR 0062](0062-prototype-browser-and-interaction-evidence.md) carry through to the applicable task records.
