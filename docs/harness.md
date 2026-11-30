# Harness Map

The structure of the project's context harness: where each kind of knowledge lives and which rule keeps it correct. [AGENTS.md](../AGENTS.md) is the entry point. This map is the full layout. The reasons are in [ADR 0014](decisions/0014-harness-map-and-checks.md).

`python scripts/check-docs.py` enforces the map on every commit through the pre-commit hook. Every tracked file must match a row, and every row must match at least one tracked file. When you add a new kind of file, add a row here and, where it helps, a check in the validator.

## Layout

| Path | Purpose | Checks |
| --- | --- | --- |
| `AGENTS.md` | Entry point for every agent. A short map, not an encyclopedia. | At most 40 lines. Every document under `docs/` is reachable from it through links. |
| `CLAUDE.md` | Maps the instructions to Claude Code. | Imports `AGENTS.md`. |
| `README.md` | Overview for people. | Local links. |
| `PRODUCT.md` | Condensed product context for `$impeccable`, see [ADR 0019](decisions/0019-impeccable-product-context.md). | Local links. Doc gardening compares it with `docs/product/`. |
| `.gitattributes` | Line endings for hooks. | None. |
| `.githooks/*` | The pre-commit hook that runs the validator. | None. |
| `scripts/*` | The harness validator. | None. |
| `.agents/skills/*` | Project skills, the single source for every runtime. | Each skill has a Claude wrapper with the same name and description. |
| `.claude/skills/*` | Thin Claude Code wrappers for project skills. | No orphan wrappers. |
| `docs/harness.md` | This map. | Coverage in both directions. |
| `docs/product/*` | Product overview, user stories, and validation scenarios. | Unique story IDs under release headings. Local links and anchors. |
| `docs/sources/*` | Summaries of the documents the requirements come from. | Listed in the sources index. |
| `docs/decisions/*` | Numbered ADRs and their index. | Sequential numbers, title, status, date, required sections, and a matching index row. |
| `docs/design/*` | Screen map, design workflow, glossary, and iteration records. | Every first-release story maps to a screen. Every screen has a design status row. Iteration records have a scenario and a verdict. |
| `docs/design-system/*` | Design system documentation, currently the color palette. | Local links. |
| `docs/references/*` | Summaries of external tools and formats the work depends on. | Local links. |
| `docs/plans/*` | Execution plans and the open findings list. | Active plans have the required sections and a commit that exists. Finding IDs are unique with allowed statuses. |
| `docs/development/*` | Agent workflow, checks, and commit rules. | Local links. |
| `design/system/project/*` | Source of the KMS Catalog design system artifact, see [ADR 0021](decisions/0021-kms-catalog-design-system.md). | Local links. Doc gardening compares it with the published system and the canvas copy. |
| `design/canvas/project/*` | Source of the Claude Design canvas, including the installed design system copy in `ds/kms/`. | `canvas.json` is valid. Boards and files match. Current pages avoid the glossary's forbidden phrases. |

## What the Validator Cannot Check

Whether a document still matches the published canvas or the user's latest decisions, whether external links still work, and whether the writing is clear. The [doc gardening skill](../.agents/skills/doc-gardening/SKILL.md) covers these at milestones.
