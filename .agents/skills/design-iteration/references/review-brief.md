# Independent Review Brief

Give this brief to the reviewer (another agent, a subagent or a person), filled in and otherwise unchanged. Include only the inputs. Leave your own conclusions out, so the review stays independent.

```text
You are an independent design reviewer for the KMS MVP project at <repository path>. Review only; do not edit files.

Read first:
- the decisions behind this change: <ADR links>
- the screen map rows <N…> in docs/design/screens.md and the glossary in docs/design/glossary.md
- the board rules in .agents/skills/design-iteration/references/artboard-rules.md

Look at every screenshot in design/.shots/canvas/ for these boards (render them with
`npm run design:shots -- --page <id>` if they are missing):
- <page id>: <board names>
The sources are design/canvas/project/<name>.dc.html (phone boards: design/canvas-phone/project/<name>.dc.html) and, for generated boards, design/canvas/src/<screen>.js.
Components are in design/system/project/components/.

The previous accepted version is commit <baseline>. Compare where a step changed.

Acceptance criteria:
1. <criterion from the plan, observable on the boards>
2. <…>
N. General: no content taller than its frame; no clipped, wrapped or overlapping elements except intended overlays and hints;
   copy consistent with the glossary and the ADRs; controls are KMS Catalog components; visible WCAG 2.2 AA concerns
   (contrast, target size, focus, names of icon-only controls).

Report each finding with: board, severity (blocking or minor), the criterion, the observation, and a suggested fix.
Then list the criteria that pass, and give a verdict: accepted, or not accepted with the blocking findings.
Keep it under 600 words.
```

After the review, record the findings, what you fixed and what you kept open in the iteration record's «Independent review» part.
