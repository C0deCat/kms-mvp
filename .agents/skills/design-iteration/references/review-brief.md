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

The acceptance record is in <plan path>, section <section>. Its criteria, with their IDs and sources:
<ID>: <criterion> (source: <source>; verification: <method>)
<…>
General (G): no content taller than its frame; no clipped, wrapped or overlapping elements except intended overlays and hints;
   copy consistent with the glossary and the ADRs; controls are KMS Catalog components; visible WCAG 2.2 AA concerns
   (contrast, target size, focus, names of icon-only controls).

Report each finding with: board, severity (blocking or minor), the criterion ID, the observation, and a suggested fix.
You may challenge coverage. If a binding source (an approved board, a specified behavior, an applicable GOST subclause in
.agents/skills/iso-9241-dialogue-review/references/checklist.md, an ADR) applies to this scope but the record leaves it out,
report it as a missed obligation with its source. Report optional improvements separately as recommendations.
Then list the criterion IDs that pass, and give a verdict: accepted, or not accepted with the blocking findings.
Keep it under 600 words.
```

After the review, record the findings, what you fixed and what you kept open in the iteration record's «Independent review» part. Add each missed obligation the reviewer found to the acceptance record with its source, and recheck the affected boards.
