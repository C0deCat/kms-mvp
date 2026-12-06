# Agent Workflow

Use [AGENTS.md](../../AGENTS.md) as the entry point. Product requirements, traceable user stories, acceptance scenarios, and design decisions live in the repository. Before making changes, collect the applicable requirements into one acceptance record with [`$collect-requirements`](../../.agents/skills/collect-requirements/SKILL.md) and agree it with the user ([ADR 0066](../decisions/0066-task-acceptance-requirements.md)). Implementation, review and closeout use that record.

## Harness Checks

The [harness map](../harness.md) describes every part of the repository and the rule that keeps it correct. Run `python scripts/check-docs.py` from the repository root to check the staged snapshot. Git runs the same command through the local `pre-commit` hook. Enable hooks once per clone with `git config --local core.hooksPath .githooks`. The hook requires Python 3.9 or newer on the command path as `python` or `python3`.

The validator checks:

- staged whitespace, UTF-8 Markdown, and local links and anchors;
- that the harness map covers every tracked file and that every document under `docs/` is reachable from `AGENTS.md`, which stays within 40 lines;
- unique story IDs, the mapping of first-release stories to screens, and a Design Status row with allowed values for every screen;
- ADR numbering, titles, fields, sections, and the ADR index;
- active plan sections, that the named commit exists in the branch history, and the columns, filled cells and unique IDs of acceptance record tables ([ADR 0068](../decisions/0068-validate-acceptance-records.md));
- finding IDs and statuses, and a scenario and verdict in every iteration record;
- the IDs, GOST subclauses, checks and phases of the [specified behavior registry](../prototype/specified-behaviors.md);
- the canvas index, its board files, and the glossary's forbidden phrases on current canvas pages;
- a Claude wrapper with the same `name` and `description` for every skill in `.agents/skills/`.

It reports the file and line where available and says how to fix each issue. English is the project documentation language and is reviewed as part of acceptance. Source titles and quotations may stay in the original language. External URLs, the published canvas, and whether documents still match decisions are checked by [`$doc-gardening`](../../.agents/skills/doc-gardening/SKILL.md).

When Node and the dependencies are installed, the hook runs `npm run design:check`, `npm run typecheck`, `npm run lint`, and `npm run test:unit`. The [design workbench](design-workbench.md) describes the render tests and the local viewer. Run the [prototype browser suite](../prototype/README.md#run-phase-2) separately. Install Node 20 or newer and run `npm ci` before committing changes under `design/` or `apps/`.

Fix any blocking error and rerun the validation. The hook reads the Git index, performs no writes or network requests, and never creates a commit. The project currently uses the local hook. Reuse the same validator if CI is introduced.

## Skills

Project skills live in `.agents/skills/<name>/` and are the single source for every agent runtime. Codex reads them directly. Claude Code reads a thin wrapper in `.claude/skills/<name>/SKILL.md` that points to the source. [CLAUDE.md](../../CLAUDE.md) imports [AGENTS.md](../../AGENTS.md), so both runtimes follow the same instructions.

`$impeccable` is vendored in `.agents/skills/impeccable/` at a fixed version under its Apache-2.0 license, so every runtime uses the same copy ([ADR 0040](../decisions/0040-agent-neutral-design-workflow.md)). Remove any older per-user install or junction of it. Its `VENDORED.md` says how to update it. `$claude-design-canvas` is a verbatim copy of the Claude Design type's format guide, refreshed at each milestone sync. Figma skills come from the Figma plugin and are needed only for the Figma archive.

The project skills cover what used to depend on one runtime:

| Need | Skill or file | Runtime notes |
| --- | --- | --- |
| The acceptance record of a task, phase or iteration | [`$collect-requirements`](../../.agents/skills/collect-requirements/SKILL.md) | Any runtime. Ask the user about conflicts and missing decisions. |
| A screen iteration from baseline to commit | [`$design-iteration`](../../.agents/skills/design-iteration/SKILL.md) | Any runtime. |
| A new or changed component | [`$design-system-component`](../../.agents/skills/design-system-component/SKILL.md) | Any runtime. |
| The artboard file format | [`$claude-design-canvas`](../../.agents/skills/claude-design-canvas/SKILL.md) | Any runtime; no claude.ai access needed. |
| Independent review | [review brief](../../.agents/skills/design-iteration/references/review-brief.md) | A subagent, another agent, or a person. |
| Plans | `docs/plans/active/` | A runtime planner only drafts; the repository file is the plan. |
| Milestone sync with Claude Design | [`$claude-design-sync`](../../.agents/skills/claude-design-sync/SKILL.md) | Needs read and publish access to claude.ai artifacts (the Artifact tool in Claude Code). Without it, record «sync pending» in the active plan. |

### Specialist and Environment Skills

Specialist skills inform the acceptance record. They do not keep separate checklists that decide acceptance ([ADR 0067](../decisions/0067-specialist-input-to-task-acceptance.md)).

- `$iso-9241-dialogue-review` supplies the applicable GOST R ISO 9241-110-2016 subclauses during collection and issues the verdict against the record at review. Its design comparison and browser evidence rules for prototype phases stay in force ([ADR 0061](../decisions/0061-prototype-phase-design-acceptance.md), [ADR 0062](../decisions/0062-prototype-browser-and-interaction-evidence.md)).
- `$impeccable` shaping, critique and audit outputs become criteria only when the user agrees with them, with `$impeccable` as their source. Its other suggestions and general heuristics stay recommendations. The vendored copy is never edited.
- Environment skills, such as plugin or runtime skills, contribute only when the task asks for what they cover. Their obligations enter the record with the skill named as the source.
- A reviewer may use any of these methods to gather evidence or challenge coverage. A missed binding obligation is added to the record with its source, and the affected scope is checked again before closing.

## Automatic Commits

- Commit to the current branch, including `main`, after each completed, independently verifiable milestone. Review the diff, run the relevant checks, stage only the milestone's changes, and inspect the staged diff before committing.
- Keep existing work intact. If the index already contains unrelated changes, or a file mixes the milestone with changes whose ownership is unclear, leave the changes in place and report what blocks the commit.
- Use a short English subject that describes the outcome. Record the commit hash and the checks run when reporting completion.
- If checks fail, fix the cause and rerun them. Leave incomplete or unverifiable work uncommitted and record the blocker. Honor the user's instructions about publishing and Git history. The automatic policy covers local commits.

## Independent Review and Plans

For design changes to an end-to-end flow, permissions, or navigation, have a separate reviewer inspect the artboards and the affected scenarios against the acceptance record. Record the evidence, resolve the findings, then run the [final design acceptance review](../design/design-workflow.md). The reviewer may use the previous version and checks that the specified behavior covers what the artboards cannot show ([ADR 0025](../decisions/0025-acceptance-on-artboards.md)). Record any material evidence gap when the required review cannot be completed.

Keep an English execution plan in `docs/plans/active/YYYY-MM-DD-<topic>.md` for work that spans sessions, and list it in the [plans index](../plans/README.md). Its `## Task and Acceptance` section is the acceptance record, in the format of the [record example](../../.agents/skills/collect-requirements/references/record-example.md). Record that section, progress, the current branch and latest verified commit, the decision log with links to ADRs, blockers, and the next concrete step. Update the same file as the work advances, and move it to `docs/plans/completed/` when it is done. Record decisions as ADRs in the [decision records](../decisions/README.md).

Further reading: [OpenAI on harness engineering](https://openai.com/ru-RU/index/harness-engineering/) and [Anthropic on harness design](https://www.anthropic.com/research/harness-design-long-running-apps).
