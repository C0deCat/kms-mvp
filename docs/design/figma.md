# Figma Workflow and Design Acceptance

## Designs and Links

Use Figma as the primary workspace for mockups, components, variants, and interactive transitions. Select the Figma skills that match the operation and use `$impeccable` during the iteration to shape or evaluate scenarios, hierarchy, UX copy, accessibility, and edge cases. Add links here to the Figma file, design system, and prototype as they become available.

- [KMS MVP design file](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL)
- [Campaign search design directions](iterations/2026-11-27-campaign-search-directions.md)
- [Current direction C refinement](iterations/2026-11-28-campaign-search-refinement.md)

Record requirements and decisions in the [product documentation](../product/overview.md), the [screen map](screens.md), the [design system documentation](../design-system/colors.md), and the iteration records. Link to the specific affected frames in each record.

## Workflow

1. Before making changes, record the user role, task, expected outcome, affected frames, and the previously accepted version or agreed baseline. For the first iteration, record that there is no previous version.
2. Make the design changes in Figma and walk through the affected prototype scenarios. If a shared component changed, include the screens where it affects the interaction. Include adjacent steps if a transition, feedback, or way to return has changed.
3. For changes to end-to-end flows, permissions, or navigation, obtain an independent review against the agreed acceptance criteria. Record the evidence and address the findings before final design acceptance. Follow the [agent workflow](../development/agent-workflow.md#independent-review-and-handoffs).
4. Run [`$iso-9241-dialogue-review`](../../.agents/skills/iso-9241-dialogue-review/SKILL.md) as the final design acceptance step. Record the verdict and the scenarios and states you verified. If the review is incomplete, record the evidence still needed. After fixes, repeat the affected scenarios and rerun the acceptance review.
5. Save the iteration record in `docs/design/iterations/YYYY-MM-DD-<topic>.md`. Create the folder for the first iteration. If a decision changes requirements or the design system, update the relevant document and link to it from the record. Use the [MVP validation scenarios](../product/mvp-validation.md) when testing the working product.

## Iteration Record

- **Scenario and goal.** User role, task, and expected outcome.
- **Links and scope.** Current frames, prototype, previous version or agreed baseline, and the screens, transitions, and states checked.
- **Decisions.** Changes and their effects on requirements or components.
- **Independent review.** Record the evidence, findings, and resolutions when an independent review applies.
- **Verdict.** Accepted, Changes Required, or Verification Needed.
- **Open findings.** Frame, step, GOST subclause, observation, consequence, and fix or way to verify it.
