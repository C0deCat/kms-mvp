---
name: iso-9241-dialogue-review
description: Review a design iteration (Claude Design canvas or Figma) against GOST R ISO 9241-110-2016. Check affected screens and transitions, compare them with the previous version, and issue a verdict based on any regressions found.
---

# Design Acceptance Review Against GOST R ISO 9241-110-2016

Run the review after a design iteration is complete when the user or workflow invokes this skill. Assess the dialogue in the context of users' goals, tasks, and working conditions. Use the [checklist](references/checklist.md) to select criteria. The verdict applies to the scenarios reviewed and the scope of the iteration.

## Define the Scope

- Gather the current design version from the Claude Design canvas or Figma, the change description, and the previously accepted version or agreed behavioral baseline, if available. Use available links to artboards or nodes and change records. Identify the materials you used. Acceptance runs on the static artboards and their states. A prototype is not required ([ADR 0025](../../../docs/decisions/0025-acceptance-on-artboards.md)).
- Include changed frames, screens where a changed component affects the dialogue, and adjacent steps if a change affects a transition, feedback, or the way to return. Identify any coverage gaps if dependent screens are unavailable.
- For each affected scenario, identify the user, goal, and expected outcome. Consider all seven principles. Select the subclauses that apply to the task and affected states.

## Check the Scenarios

- Walk through the flow to its outcome. Check affected waiting, error, cancellation, and recovery paths where applicable. Use the frames to verify the states they depict. Describe the transitions between them.
- Record a status and observation for each applicable check. Use `PASS` when observed behavior satisfies the criterion in the scenario reviewed. Use `FAIL` for an observed violation. Use `N/A` when the criterion does not apply and explain why. Use `SPECIFIED` when the criterion depends on behavior that static artboards cannot show, such as transitions, focus and keyboard order, timing, persistence, or failure handling. Write how the dialogue must behave, concretely enough to verify in the release. Use `NOT_VERIFIED` when a state, screen, or other material the artboards should show is missing, and state what would close the gap.
- Consider what each artifact can verify. A static frame can confirm a message's content. Data persistence, keyboard operation, and behavior during failures cannot be observed on a frame: specify them, and check any visible part, such as a focus indicator or an error message, on the frames. Use `FAIL` for a missing state when the criterion applies and the reviewed materials clearly show a path that omits it.
- Compare each confirmed defect with the equivalent step in the previous version. Mark it as new, worsened, known, or of unknown origin. During a follow-up review, recheck the fixed scenarios and the steps they affect.

## Issue a Verdict

- **Changes Required** applies when the review confirms a new or worsened violation. Describe the fix and how to verify it.
- **Verification Needed** applies when the review has found no confirmed regressions so far and a material gap prevents an acceptance decision. This may be an unavailable screen, a missing state, or a missing baseline needed to determine when a violation appeared. `SPECIFIED` items are not gaps. Identify the evidence needed.
- **Accepted** applies when the review finds no regressions within the checked scope and no material gaps remain. Report known violations, any limits of the review, and the specified behavior.

State the verdict, the scenarios reviewed, and the versions used. For each finding, include an artboard or node link or another available identifier, the step, the GOST subclause, the status, the defect's origin if known, the observation, the impact on the user, and the fix or next check. Summarize the remaining results by scenario. List the `SPECIFIED` behavior in its own section of the report, so it can be verified in the release. When several subclauses apply to the same defect, cite them in one finding.
