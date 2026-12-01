@AGENTS.md

# Claude Code Notes

[AGENTS.md](AGENTS.md) is the single source of project instructions. This file only maps them to Claude Code.

- **Skill notation.** A `$name` reference in the documentation means invoking that skill with the Skill tool.
- **Project skills.** Skills live in `.agents/skills/`. Each has a thin wrapper in `.claude/skills/` with the same name and description, for example the [dialogue review wrapper](.claude/skills/iso-9241-dialogue-review/SKILL.md). Add a wrapper whenever you add a project skill.
- **Impeccable.** The project vendors `$impeccable` with a wrapper. Remove an older per-user junction in `~/.claude/skills/impeccable` so only the project copy loads. See [skills setup](docs/development/agent-workflow.md#skills).
- **Plans.** Plan mode drafts a plan. Once approved, copy it into `docs/plans/active/` (or update the active plan) before building, because other runtimes resume from there.
- **Independent review.** Run it as a general-purpose subagent with the filled-in [review brief](.agents/skills/design-iteration/references/review-brief.md), and relay its findings.
- **Sync.** The Artifact tool is the capability `$claude-design-sync` needs: `list` with `scope: "files"`, `read` with `paths` into a new `out_dir`, and `publish` with `url`, `root`, `file_path` and `files`.
- **Design workspace.** Design locally in `design/canvas/` and `design/system/` with the design workbench, following the [design workflow](docs/design/design-workflow.md). Sync the [KMS MVP canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri) and the design system artifact only at the end of a milestone ([ADR 0037](docs/decisions/0037-local-design-sync-at-milestones.md)). Publish the canvas from `design/canvas/` as the root, as described in the [canvas reference](docs/references/claude-design-canvas.md). The Figma file is an archive of earlier directions. Use the `figma:*` plugin skills only when working with that archive.
