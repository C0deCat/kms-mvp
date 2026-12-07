# 0062. Require browser and interaction evidence for prototype acceptance

- **Status:** Accepted
- **Date:** 2026-12-04

## Context

The Phase 4 follow-up passed in Chromium. Firefox subsequently stalled while opening the same PDF. The previous tests also missed movement during a repeated pointer selection, mouse expansion in the contents tree, and the next editing action after a page ended in a non-text block. [ADR 0061](0061-prototype-phase-design-acceptance.md) still governs comparison with the approved artboards and the dialogue specifications.

## Decision

- After each implementation iteration, use Playwright in Chromium and Firefox for the changed scenarios and adjacent transitions affected by shared components. At phase close run the complete Chromium project and the affected Firefox cases. The Firefox project selects tests tagged `@firefox`.
- Exercise the normal entry into the scenario and the next useful action. Check each supported input path independently and exercise repeat and cancel where available. Add an observable assertion for intermediate states that affect the result, such as loading and recovery, the availability of a list before rendering, or canvas geometry during a drag.
- Reproduce defects against the previous behavior with a regression check and keep the paired result after the fix. Record browser, input method, state and trace. An assertion in one browser or input path is evidence for that path. A material gap remains `NOT_VERIFIED`.

## Consequences

The [prototype plan](../plans/completed/2026-12-02-prototype.md) and [dialogue review skill](../../.agents/skills/iso-9241-dialogue-review/SKILL.md) apply this rule alongside ADR 0061. Browser acceptance runs through Playwright.
