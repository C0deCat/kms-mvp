---
name: iso-9241-dialogue-review
description: Review a design iteration (local canvas renders, or the Figma archive) against GOST R ISO 9241-110-2016. Check affected screens and transitions, compare them with the previous version, and issue a verdict based on any regressions found.
---

# Design Acceptance Review Against GOST R ISO 9241-110-2016

Run the review after a design iteration is complete when the user or workflow invokes this skill. Assess the dialogue in the context of users' goals, tasks, and working conditions. The verdict applies to the scenarios reviewed and the scope of the iteration.

## Start From the Acceptance Record

The task's agreed acceptance record, written with [`$collect-requirements`](../collect-requirements/SKILL.md), is the basis for acceptance ([ADR 0067](../../../docs/decisions/0067-specialist-input-to-task-acceptance.md)). During collection, the [checklist](references/checklist.md) supplies the applicable GOST subclauses as task-specific criteria with their scenarios and verification methods. At review:

- Read the record in the task's plan. Use its scenarios, criteria, methods and evidence. If no record exists, stop and ask for one to be collected, or collect it with the user before reviewing.
- Use the checklist independently to challenge coverage. A binding subclause that applies to the scope but is missing from the record is a missed obligation. Report it with its source. The task owner adds it to the record, and the affected scope is checked before closing the review. An optional improvement is a recommendation and does not affect the verdict unless the user adopts it.
- Cite criterion IDs, and registry IDs where the criterion reuses one, in each status, finding and verdict.

## Define the Scope

- Gather the current design version from the repository: the canvas sources in `design/canvas/project/` (desktop) and `design/canvas-phone/project/` (phone), and the design system in `design/system/project/`. Render it with the [design workbench](../../../docs/development/design-workbench.md), using `npm run design:shots -- --page <id>` or `--board <id>` and the `npm run design` viewer. Design work is local, and the published Claude Design canvas lags behind it until the milestone sync ([ADR 0037](../../../docs/decisions/0037-local-design-sync-at-milestones.md)), so do not review from claude.ai. Use the Figma file only for archived directions. Also gather the change description and the previously accepted version or agreed behavioral baseline. The baseline is the commit named in the screen's last accepted iteration record, which you can render from a checkout of that commit. Use the artboard fragments (`#page-…`, `#artboard-…`), which work in the workbench and, after the sync, on the canvas. Identify the materials you used. Acceptance runs on the static artboards and their states. A prototype is not required ([ADR 0025](../../../docs/decisions/0025-acceptance-on-artboards.md)).
- Include changed frames, screens where a changed component affects the dialogue, and adjacent steps if a change affects a transition, feedback, or the way to return. Identify any coverage gaps if dependent screens are unavailable.
- For each affected scenario, take the user, goal, expected outcome and applicable subclauses from the record. Consider all seven principles when you check its coverage.

## Check the Scenarios

- Walk through the flow to its outcome. Check affected waiting, error, cancellation, and recovery paths where applicable. Use the frames to verify the states they depict. Describe the transitions between them.
- Record a status and observation for each applicable check. Use `PASS` when observed behavior satisfies the criterion in the scenario reviewed. Use `FAIL` for an observed violation. Use `N/A` when the criterion does not apply and explain why. Use `SPECIFIED` when the criterion depends on behavior that static artboards cannot show, such as transitions, focus and keyboard order, timing, persistence, or failure handling. Write how the dialogue must behave, concretely enough to verify in the release. Use `NOT_VERIFIED` when a state, screen, or other material the artboards should show is missing, and state what would close the gap.
- Consider what each artifact can verify. A static frame can confirm a message's content. Data persistence, keyboard operation, and behavior during failures cannot be observed on a frame: specify them, and check any visible part, such as a focus indicator or an error message, on the frames. Use `FAIL` for a missing state when the criterion applies and the reviewed materials clearly show a path that omits it.
- Compare each confirmed defect with the equivalent step in the previous version. Mark it as new, worsened, known, or of unknown origin. During a follow-up review, recheck the fixed scenarios and the steps they affect.

## Prototype Acceptance

Apply this review at the close of each [desktop prototype](../../../docs/prototype/README.md) phase. Use the approved local artboards as the design baseline and the running prototype as implementation evidence. [ADR 0056](../../../docs/decisions/0056-prototype-as-application-base.md) · [ADR 0061](../../../docs/decisions/0061-prototype-phase-design-acceptance.md)

### Compare the prototype with the approved design

- Record the prototype commit and approved artboard version. Identify affected screens, states, and transitions, including adjacent steps changed by a shared component. Walk through the same scenarios using comparable roles, fixture data, and viewport sizes. Compare KMS Catalog components, layout, copy, visible states, and established interaction patterns. Attach paired captures or a prototype trace with the matching artboard reference. For a phase without user-facing changes, record `N/A` for visual comparison and explain why.
- When a new user requirement entails a departure from the approved design, record the explicit agreement, the change, and its reason. Use a design iteration to update the artboards and affected specifications in the same implementation phase. Review the result against that approved revision.

### Verify the specified behavior

After each implementation iteration, run the changed scenarios and affected adjacent transitions with Playwright in Chromium and Firefox. At phase close run the complete Chromium project and the affected `@firefox` cases. Use normal entry points and exercise the next useful action, repeat, cancel, and every supported input method where applicable. Capture intermediate states when they affect the outcome. Examples include rendering after loading, retry after a stalled worker, a list during loading, and layout or scroll during a drag. Keep the failing regression check and passing follow-up. Record browser, input method, state, and trace in the review. [ADR 0062](../../../docs/decisions/0062-prototype-browser-and-interaction-evidence.md)

Trace the requirements recorded during artboard acceptance to the [specified behavior registry](../../../docs/prototype/specified-behaviors.md). Record missing registry items or gaps in evidence and include them in the review. Run `npm run test:e2e` and `npm run e2e:matrix` and use the [acceptance matrix](../../../docs/prototype/README.md#acceptance-matrix) as evidence for each registry item.

- Use `PASS` for an automated item when the passing test and a walkthrough confirm the full requirement. Check each specified interaction method and applicable state. Use `NOT_VERIFIED` and name the missing evidence if coverage is incomplete.
- Use `FAIL` for a failing test or a walkthrough that demonstrates a violation. Record its origin and the affected task.
- A `manual` item takes `PASS` or `FAIL` from a walkthrough recorded with a Playwright trace or video. A `release` item stays `SPECIFIED`.

### Resolve discrepancies and record the verdict

Fix each discrepancy in the current phase and repeat the affected checks, or record it in [open findings](../../../docs/plans/open-findings.md) before phase close. For each deferral, include expected behavior, evidence, the specific later phase that will fix it, and the criterion for rechecking it. Keep the observed result in the review record and keep the affected screen `Partial` while the discrepancy remains open. Name the deferred finding and target phase in the phase record.

Write the results in the screen's «Prototype acceptance» section. Include the reviewed versions, the phase's acceptance record, scenarios, comparison evidence, matrix, status of each criterion and registry ID, findings, and verdict.

## Issue a Verdict

- **Changes Required** applies when the review confirms a new or worsened violation. Describe the fix and how to verify it.
- **Verification Needed** applies when the review has found no confirmed regressions so far and a material gap prevents an acceptance decision. This may be an unavailable screen, a missing state, or a missing baseline needed to determine when a violation appeared. `SPECIFIED` items are not gaps. Identify the evidence needed.
- **Accepted** applies when the review finds no regressions within the checked scope and no material gaps remain. Report known violations, any limits of the review, and the specified behavior.

State the verdict, the acceptance record and its criterion IDs, the scenarios reviewed, and the versions used: the reviewed commit and the baseline commit, plus the canvas version only if the review ran after a sync. Give each criterion its status and evidence. For each finding, include an artboard or node link or another available identifier, the step, the criterion ID, the GOST subclause, the status, the defect's origin if known, the observation, the impact on the user, and the fix or next check. Summarize the remaining results by scenario. List the `SPECIFIED` behavior in its own section of the report, so it can be verified in the release. When several subclauses apply to the same defect, cite them in one finding. List missed obligations added to the record and recommendations separately.
