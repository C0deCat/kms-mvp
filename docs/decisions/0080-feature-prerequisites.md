# 0080. Prioritize MVP feature prerequisites

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

The coverage report at `f972dd6` separates missing tests from 26 cases that require product or integration work.

## Decision

The user chose to implement the prerequisites for category C first. Track the original case IDs in the [active plan](../plans/active/2026-12-19-feature-prerequisites.md) until each scenario is ready for category B.

## Consequences

Feature readiness and completed test coverage are tracked separately. A fixture cannot establish readiness for a case that requires an actual service, device or independent input.
