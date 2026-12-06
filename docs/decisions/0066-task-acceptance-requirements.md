# 0066. Plan a Project Skill for Collecting Task Acceptance Requirements

- **Status:** Accepted
- **Date:** 2026-12-05

## Context

Desktop prototype Phase 6 passed all 23 automated behavior IDs. Comparison with the approved Files panel still identified a missing action for opening uploaded documents and images ([F-54](../plans/open-findings.md)). The project already asks agents to agree on observable criteria before making changes. Reconstructing the full scope from multiple sources late in a phase makes omissions expensive to address.

## Decision

Plan a project skill named `collect-requirements`. For a task, feature, phase or milestone, it will gather applicable requirements from project documentation, project and environment skills, and the user's requests and decisions. The user and agent will resolve material gaps and conflicts. The agreed record will be the single source of truth for acceptance of that scope.

## Consequences

Implementation, review and closeout can reference the same criteria. The originating documents retain their broader authority, and generated test reports provide evidence for individual criteria. The [skill creation plan](../plans/completed/2026-12-05-collect-requirements.md) defines the work and pilot cases. Adoption of the detailed workflow follows validation of the skill.
