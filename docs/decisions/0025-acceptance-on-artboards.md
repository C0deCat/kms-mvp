# 0025. Accept Dialogue on Artboards and Specify the Behavior They Cannot Show

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The [design workflow](../design/design-workflow.md) started dialogue acceptance under GOST R ISO 9241-110-2016 only once a screen had an interactive prototype. Transitions, focus, keyboard use, and recovery stayed `NOT_VERIFIED`, and findings F-01 to F-04 waited for a prototype. Before building one for the search screen, the user decided that prototypes are excessive at this stage of design.

## Decision

- Dialogue acceptance runs on the static artboards and their states. A prototype is not required and is not built at this stage.
- The review checks every criterion that the artboards can show, such as content, labels, feedback messages, error and empty states, and visible scope, and records `PASS` or `FAIL`.
- For a criterion that depends on behavior the artboards cannot show, such as transitions, focus and keyboard order, timing, persistence, or failure handling, the review writes how the dialogue must work. It uses the status `SPECIFIED`. The description is concrete enough to verify in the release.
- The specified behavior is part of the acceptance report in the iteration record. The [MVP validation](../product/mvp-validation.md) of the working release verifies it.
- `NOT_VERIFIED` remains for a gap the artboards should close, such as a missing state or screen. A screen can be Accepted with `SPECIFIED` items. It stays at Verification Needed only for `NOT_VERIFIED` gaps.

## Alternatives

- An interactive prototype for each accepted flow. Rejected by the user as excessive at this stage.

## Consequences

- The [design workflow](../design/design-workflow.md), the [dialogue review skill](../../.agents/skills/iso-9241-dialogue-review/SKILL.md), and the [agent workflow](../development/agent-workflow.md) describe acceptance on artboards with specified behavior.
- Findings F-01 to F-04 close when the search acceptance specifies the behavior they describe, instead of waiting for a prototype.
- The Prototype column of the design status stays at None unless a prototype is later requested.
- The user later requested a desktop prototype. [ADR 0056](0056-prototype-as-application-base.md) builds it and turns `SPECIFIED` items into `PASS` or `FAIL` from its tests. Acceptance on artboards still applies to design iterations.
