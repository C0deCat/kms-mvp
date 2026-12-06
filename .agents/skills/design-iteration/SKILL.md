---
name: design-iteration
description: Run a KMS MVP screen design iteration end to end, from baseline and plan through components, boards, local checks, independent review and ISO acceptance to the iteration record and milestone commit. Use whenever a screen, state or artboard is designed or changed.
---

# Design Iteration

Every agent runs a design iteration the same way ([ADR 0040](../../../docs/decisions/0040-agent-neutral-design-workflow.md)). The [design workflow](../../../docs/design/design-workflow.md) says what each step must achieve. This skill says how.

## 1. Baseline and Plan

1. Read the screen's row in the [screen map](../../../docs/design/screens.md), its last iteration record in `docs/design/iterations/`, the open findings, and the ADRs the change touches.
2. Note the baseline: the last accepted commit for the screen, from its iteration record or `git log -- design/canvas/project/<board>` (phone boards: `design/canvas-phone/project/<board>`).
3. Write or update the milestone plan in `docs/plans/active/`. Include the affected boards and the next step. Draft it in your runtime's planner if you have one, but the repository file is the plan. List a new plan in the [plans index](../../../docs/plans/README.md).
4. Run `$collect-requirements` to write the iteration's acceptance record in the plan: the scenarios, the applicable GOST subclauses as criteria, the approved boards and specified behavior it must keep, and the open findings it closes. Agree the record with the user before building.
5. Record every decision the user makes in chat as an ADR before building on it.

## 2. Shaping

Run `$impeccable` on the scenario before building. Typical commands are `shape` for a new screen or state, `critique` or `audit` for a revision, and `clarify` for copy. It reads [PRODUCT.md](../../../PRODUCT.md). Note each command and its main outcome for the `## Shaping` section of the iteration record. If you skip it, say why there. Design choices the user agrees with become criteria in the acceptance record, with `$impeccable` as their source. Other suggestions stay recommendations.

## 3. Components First

List the controls and patterns the boards need, and find each one in KMS Catalog (`design/system/project/components/`, listed in [kms-catalog.md](../../../docs/design-system/kms-catalog.md)).

- Missing pattern, or a component that needs a new state or prop: run `$design-system-component` first, then come back.
- Never draw a control in artboard markup. Never copy a component's look into a local `<style>`.

## 4. Boards

1. Read `$claude-design-canvas` for the file format and [artboard-rules.md](references/artboard-rules.md) for the project's board rules.
2. If the page has a screen source in `design/canvas/src/`, edit the source and run `npm run design:build -- --page <id>`. A new screen gets a source modelled on `design/canvas/src/screen-11.js`. A hand-made board moves to a source the first time it changes substantially.
3. Place new boards in the `canvas.json` of their canvas, `design/canvas/project/` for desktop or `design/canvas-phone/project/` for a `-Phone` board ([ADR 0055](../../../docs/decisions/0055-separate-phone-canvas.md)): a `boards` entry, an `order` entry and a title note per page. Then set each board's height to its rendered height (step 5).

## 5. Local Checks

1. Run `npm run design:check` and fix every error. Treat each warning as a finding to fix or record.
2. Run `npm run test:design`.
3. Run `npm run design:shots -- --page <id>`, plus `--component <Name>` for each changed component. Look at every screenshot and check for:
   - content taller than the frame, or a sidebar cut short;
   - names or units that wrap badly;
   - overlap that isn't an intended overlay;
   - copy that contradicts the [glossary](../../../docs/design/glossary.md) or an ADR;
   - leftovers from the previous model (search the boards for the replaced wording).
4. When shared components changed, also shoot the other screens that use them.

## 6. Independent Review

Required for changes to end-to-end flows, permissions or navigation, and recommended for any new screen. Give a separate reviewer (another agent, a subagent or a person) the brief in [review-brief.md](references/review-brief.md), filled in with the record's criteria. Don't add your own conclusions to it. Fix the blocking findings, and fix or record the minor ones. Add any missed obligation the reviewer reports to the record with its source. Then reshoot the boards.

## 7. Acceptance

Run `$iso-9241-dialogue-review` on the local renders against the acceptance record. Name the reviewed commit and the baseline commit. If the verdict is Changes Required, fix and repeat from step 5.

## 8. Records

1. **Iteration record.**
   - The first iteration of a screen gets a new file, `docs/design/iterations/YYYY-MM-DD-<topic>.md`.
   - A later iteration of the same screen appends a `## Second iteration: <topic>` (Third, and so on) section to that file, with the same parts.
   - Parts: scenario and baseline, a link to the acceptance record, links and scope, `## Shaping`, decisions with ADR links, independent review, specified behaviour, verdict with criterion IDs, open findings.
   - Label each change found after the record was agreed as a defect, missed obligation, scope change or recommendation, as `$collect-requirements` describes.
   - Link boards with the canvas fragments `#page-…` and `#artboard-…`.
2. **Other documents.** Update:
   - the Design Status table and the summary in the [screen map](../../../docs/design/screens.md);
   - the [open findings](../../../docs/plans/open-findings.md);
   - [kms-catalog.md](../../../docs/design-system/kms-catalog.md) when components changed;
   - the product documents when the model changed;
   - the active plan: Progress, Current State, Next Step.
3. Run `python scripts/check-docs.py`.

## 9. Milestone

1. Commit by the [automatic commit rules](../../../docs/development/agent-workflow.md#automatic-commits).
2. Run `$doc-gardening`.
3. If your runtime can read and publish claude.ai artifacts, run `$claude-design-sync`. Otherwise write «sync pending» with the commit in the active plan's Current State, and stop there.
