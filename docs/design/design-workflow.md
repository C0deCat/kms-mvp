# Design Workflow and Acceptance

## Workspace and Links

Design work happens locally, in the canvas sources in `design/canvas/` (desktop) and `design/canvas-phone/` (phone, [ADR 0055](../decisions/0055-separate-phone-canvas.md)) and the design system source in `design/system/`, viewed and checked with the [design workbench](../development/design-workbench.md). The Claude Design canvas receives the result once per milestone ([ADR 0037](../decisions/0037-local-design-sync-at-milestones.md)). Each screen has its own canvas page, `screen-NN`, named after the screen, and later iterations of a screen change its artboards there ([ADR 0029](../decisions/0029-canvas-page-per-screen.md)). Work on a screen reads only its page. The style exploration rounds keep their own pages. Components and tokens live in the KMS Catalog design system, which is installed into the canvas. The source layout is described in the [canvas reference](../references/claude-design-canvas.md). Use `$impeccable` during the iteration to shape or evaluate scenarios, hierarchy, UX copy, accessibility, and edge cases. It reads product context from [PRODUCT.md](../../PRODUCT.md). Its outputs become acceptance criteria only when the user agrees with them. Otherwise they are recommendations. Every screen meets WCAG 2.2 AA, and dialogue acceptance follows GOST R ISO 9241-110-2016, as decided in [ADR 0018](../decisions/0018-accessibility-standard.md).

Link canvas items in the records using the canvas URL plus a fragment. The links become valid at the milestone sync. `#page-<id>` opens a page, `#artboard-<path>` opens an artboard, and `#play-<path>` plays a prototype flow from that artboard.

- [KMS MVP canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri)
- [KMS MVP · Phone canvas](https://claude.ai/artifact/P3xgF6MMWr6J8AUPUQBrck)
- [Claude Design style exploration](iterations/2026-11-28-claude-design-style-exploration.md)
- [KMS Catalog design system](iterations/2026-12-01-kms-catalog-design-system.md)
- [Workspace search](iterations/2026-12-01-workspace-search.md)
- [Note page and editor](iterations/2026-12-01-note-page.md)
- [Record database and entity card](iterations/2026-12-01-record-database.md)
- [Session plan](iterations/2026-12-01-session-plan.md)
- [Sign-in and invitation](iterations/2026-12-01-sign-in.md)
- [Settings](iterations/2026-12-01-settings.md)
- [File library](iterations/2026-12-01-file-library.md)
- [Notion import](iterations/2026-12-01-notion-import.md), [PDF viewer](iterations/2026-12-01-pdf-viewer.md) and [transcript and recap](iterations/2026-12-01-transcript-recap.md)
- [Audio recording processing](iterations/2026-12-01-audio-processing.md)
- [Phone files, PDF, and recordings](iterations/2026-12-02-phone-files.md)
- [Phone boards, chat, and dice](iterations/2026-12-02-phone-boards.md)
- [Phone Settings and AI recovery](iterations/2026-12-02-phone-settings.md)
- [Campaign search design directions](iterations/2026-11-27-campaign-search-directions.md)
- [Direction C refinement](iterations/2026-11-28-campaign-search-refinement.md)

Record requirements in the [product documentation](../product/overview.md), the [screen map](screens.md), and the [design system documentation](../design-system/colors.md). Record decisions as [ADRs](../decisions/README.md), and record each iteration in an iteration record. Link to the specific affected artboards in each record.

### Figma Archive

The [KMS MVP Figma file](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL) holds the first comparison of directions A, B, and C and the direction C refinement on its page `Архив`. It is read-only reference material. New design work does not continue there.

The same file also mirrors the current desktop boards on the page `Desktop` (one section per screen) and the KMS Catalog components on the page `KMS Catalog`. The phone boards are in the file [KMS MVP Mobile](https://www.figma.com/design/SUi4A4kPRz6saQvjNDPKGi), page `Phone`. The mirror is imported at milestones from static HTML with the [batch import plugin](../../tools/figma-import/README.md), and the local boards stay the source of truth ([ADR 0072](../decisions/0072-figma-html-mirror.md), [ADR 0073](../decisions/0073-own-batch-import-plugin.md)).

## Workflow

[`$design-iteration`](../../.agents/skills/design-iteration/SKILL.md) carries out these steps the same way in every runtime ([ADR 0040](../decisions/0040-agent-neutral-design-workflow.md)).

1. Before making changes, record the user role, task, expected outcome, affected artboards, and the previously accepted version or agreed baseline. For the first iteration, record that there is no previous version. Collect the iteration's acceptance record with [`$collect-requirements`](../../.agents/skills/collect-requirements/SKILL.md) and agree it with the user. It holds the applicable GOST subclauses, approved designs, specified behavior and findings as criteria with sources and checks ([ADR 0066](../decisions/0066-task-acceptance-requirements.md), [ADR 0067](../decisions/0067-specialist-input-to-task-acceptance.md)).
2. Build artboards from KMS Catalog components. A control or pattern the catalog lacks becomes a component first, with [`$design-system-component`](../../.agents/skills/design-system-component/SKILL.md). Generated boards change in their screen source in `design/canvas/src/`. Make the design changes locally and walk through the affected scenarios on the artboards and their states. If a shared component changed, include the screens where it affects the interaction. Include adjacent steps if a transition, feedback, or way to return has changed.
3. For changes to end-to-end flows, permissions, or navigation, obtain an independent review against the acceptance record. Record the evidence and address the findings before final design acceptance. Follow the [agent workflow](../development/agent-workflow.md#independent-review-and-plans).
4. Run [`$iso-9241-dialogue-review`](../../.agents/skills/iso-9241-dialogue-review/SKILL.md) as the final design acceptance step. It checks what the artboards show and specifies the behavior they cannot show, as decided in [ADR 0025](../decisions/0025-acceptance-on-artboards.md). Record the verdict, the scenarios and states you verified, and the specified behavior. If the review is incomplete, record the evidence still needed. After fixes, repeat the affected scenarios and rerun the acceptance review.
5. Save the iteration record in `docs/design/iterations/YYYY-MM-DD-<topic>.md`. If a decision changes requirements or the design system, record an ADR, update the relevant document, and link both from the record. Update the Design Status table in the [screen map](screens.md#design-status) and the [open findings](../plans/open-findings.md). Use the [MVP validation scenarios](../product/mvp-validation.md) when testing the working product.
6. At the end of the milestone, commit, then sync Claude Design with [`$claude-design-sync`](../../.agents/skills/claude-design-sync/SKILL.md) if your runtime can publish to claude.ai. Otherwise record «sync pending» in the active plan.

Style exploration rounds are user-led comparisons. They record directions, feedback, and decisions. Dialogue acceptance starts once a screen in the chosen style has its states on artboards. After that, the [desktop prototype](../prototype/README.md) turns the specified behavior into tested behavior, and a «Prototype acceptance» section in the screen's record changes its statuses from the test results ([ADR 0056](../decisions/0056-prototype-as-application-base.md)).

## Iteration Record

- **Scenario and goal.** User role, task, expected outcome, and a link to the acceptance record.
- **Shaping.** The `$impeccable` commands used and what they changed, or why none were used. Required in a `## Shaping` section for records dated from 2026-12-02.
- **Links and scope.** Current artboards, previous version or agreed baseline, and the screens, transitions, and states checked.
- **Decisions.** Changes and their effects on requirements or components, with links to the ADRs they produced.
- **Independent review.** Record the evidence, findings, and resolutions when an independent review applies.
- **Specified behavior.** What the artboards cannot show and how it must work: transitions, focus and keyboard order, timing, persistence, and failure handling. The working release verifies it.
- **Verdict.** Accepted, Changes Required, or Verification Needed, with the status and evidence of each criterion ID.
- **Changes after agreement.** Each defect, missed obligation, scope change, or recommendation found after the record was agreed, with the affected criterion IDs and the disposition.
- **Open findings.** Artboard, step, GOST subclause, observation, consequence, and fix or way to verify it.
