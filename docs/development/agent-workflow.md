# Agent Workflow

Use [AGENTS.md](../../AGENTS.md) as the entry point. Product requirements, traceable user stories, acceptance scenarios, and design decisions live in the repository. Find the current requirements and agree on observable acceptance criteria before making changes.

## Documentation Checks

Run `python scripts/check-docs.py` from the repository root to check the staged snapshot. Git runs the same command through the local `pre-commit` hook. Enable hooks once per clone with `git config --local core.hooksPath .githooks`. The hook requires Python 3.9 or newer on the command path as `python` or `python3`.

The validator checks staged whitespace, UTF-8 Markdown, local links and anchors, unique story IDs, and coverage of the first-release stories in the screen map. It reports the file and line for each issue where available. The screen map links each story to its catalog entry. English is the project documentation language and is reviewed as part of acceptance. The validator allows source titles and quotations in the original language. The validator also requires every skill in `.agents/skills/` to have a Claude wrapper in `.claude/skills/` with the same `name` and `description`. External URLs and canvas behavior are reviewed separately.

Fix any blocking error and rerun the validation. The hook reads the Git index, performs no writes or network requests, and never creates a commit. The project currently uses the local hook. Reuse the same validator if CI is introduced.

## Skills

Project skills live in `.agents/skills/<name>/` and are the single source for every agent runtime. Codex reads them directly. Claude Code reads a thin wrapper in `.claude/skills/<name>/SKILL.md` that points to the source. [CLAUDE.md](../../CLAUDE.md) imports [AGENTS.md](../../AGENTS.md), so both runtimes follow the same instructions.

`$impeccable` is a user-level skill. Codex keeps it in `~/.codex/skills/impeccable`. For Claude Code, link the same folder once per machine:

```powershell
New-Item -ItemType Junction -Path "$HOME\.claude\skills\impeccable" -Target "$HOME\.codex\skills\impeccable"
```

The junction needs no administrator rights, and both runtimes share one copy and its updates. Figma skills come from the Figma plugin and are needed only for the Figma archive.

## Automatic Commits

- Commit to the current branch, including `main`, after each completed, independently verifiable milestone. Review the diff, run the relevant checks, stage only the milestone's changes, and inspect the staged diff before committing.
- Keep existing work intact. If the index already contains unrelated changes, or a file mixes the milestone with changes whose ownership is unclear, leave the changes in place and report what blocks the commit.
- Use a short English subject that describes the outcome. Record the commit hash and the checks run when reporting completion.
- If checks fail, fix the cause and rerun them. Leave incomplete or unverifiable work uncommitted and record the blocker. Honor the user's instructions about publishing and Git history. The automatic policy covers local commits.

## Independent Review and Handoffs

For design changes to an end-to-end flow, permissions, or navigation, have a separate reviewer inspect the prototype and the affected scenarios against the agreed acceptance criteria. Record the evidence, resolve the findings, then run the [final design acceptance review](../design/design-workflow.md). The reviewer may use the prototype and the previous version. Record any material evidence gap when the required review cannot be completed.

Create an English handoff in `docs/development/handoffs/YYYY-MM-DD-<topic>.md` for work that spans sessions. Record the task, acceptance criteria, decisions, current branch and latest verified commit, checks and evidence, blockers, and the next concrete step. Update the same file as the work advances.

Further reading: [OpenAI on harness engineering](https://openai.com/ru-RU/index/harness-engineering/) and [Anthropic on harness design](https://www.anthropic.com/research/harness-design-long-running-apps).
