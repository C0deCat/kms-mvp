# 0084. Cover all category B cases and fix only small defects

- **Status:** Accepted
- **Date:** 2026-12-20

## Context

The coverage handoff at `f972dd6` proposes 41 category B cases: tests for features the prototype already has. [ADR 0080](0080-feature-prerequisites.md) put category C first. That work has finished its desktop slice.

## Decision

Write all 41 B cases in one milestone, as Playwright tests in the existing suites. Tests extend the spec of the screen they exercise and carry the registry ID in their titles and the story and case IDs in metadata. When a case shows that the feature fails, fix the prototype if the defect is small and local. Otherwise record an open finding, mark the test `fixme` with the finding ID and move the case to C.

## Consequences

The service cases B-12-01 and B-27-01 run in the search service suite. A case moved to C is tracked in the [B plan](../plans/completed/2026-12-20-category-b-tests.md) and the open findings, not passed.
