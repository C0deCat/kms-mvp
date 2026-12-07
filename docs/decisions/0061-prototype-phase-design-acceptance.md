# 0061. Accept prototype phases against approved design and specifications

- **Status:** Accepted
- **Date:** 2026-12-03

## Context

The desktop prototype already requires tests and walkthroughs for the behavior specified during artboard acceptance. In Phase 4, the user reported editor controls that were out of position and problems moving blocks. The existing phase criteria did not explicitly require a comparison of the working prototype with approved artboards and established interface conventions. A passing keyboard check for moving a block covers only one of the supported ways to move it. [ADR 0056](0056-prototype-as-application-base.md)

## Decision

- Review the user-facing scope of each phase against the approved local artboards and the application's established interface conventions. Compare equivalent screens, states, and transitions using comparable roles, data, and viewport sizes. Check KMS Catalog components, layout, copy, states, and interaction patterns. Record the artboard and prototype versions, the reviewed scenarios, and paired captures or a prototype trace with the matching artboard reference. For phases without user-facing changes, mark visual comparison `N/A` and give the reason.
- Apply GOST R ISO 9241-110-2016 to the implemented dialogue. Trace the requirements from artboard acceptance to the `SPECIFIED` registry and to evidence from the running prototype. Confirm that each applicable behavior is fully exercised by a test or recorded walkthrough. Record missing registry items or coverage and include them in the review. Release-only items retain their existing `SPECIFIED` status.
- Before closing the phase, fix each discrepancy and recheck the affected scenarios, or record it as an open finding with expected behavior, evidence, a named later phase, and a criterion for rechecking it. A deferred finding retains its observed status, and the affected screen remains `Partial` while the discrepancy is open. The phase record lists deferred findings and their target phases.
- When a new user requirement calls for a departure from the approved design, explicitly agree and record what changes and why. Include a design iteration in the implementation phase to update the artboards and the affected specifications. Use the approved revision as the acceptance baseline for the change.

## Consequences

The active prototype plan and the dialogue review skill apply these checks at phase close. Repeat acceptance of the Phase 4 scope before starting Phase 5. In Phase 8, review the evidence for previously completed Phases 2 and 3 and walk through cases that lack the required evidence. Apply the new criteria at the close of Phases 5 through 8. [ADR 0062](0062-prototype-browser-and-interaction-evidence.md) adds browser, input-path, and intermediate-state evidence. [Desktop prototype plan](../plans/completed/2026-12-02-prototype.md)
