# 0003. Keep Project Skills in One Source with Claude Wrappers

- **Status:** Accepted
- **Date:** 2026-11-28

## Context

The project was set up for Codex. Its skill lives in `.agents/skills/`, and `$impeccable` was installed only for Codex. Claude Code reads skills from `.claude/skills/`. Symbolic links need developer mode on Windows and are fragile in Git.

## Decision

`.agents/skills/` stays the single source for project skills. Each skill has a thin wrapper in `.claude/skills/<name>/SKILL.md` with the same name and description, pointing to the source. [CLAUDE.md](../../CLAUDE.md) imports [AGENTS.md](../../AGENTS.md). The user-level `$impeccable` skill is shared through a directory junction, as described in the [agent workflow](../development/agent-workflow.md#skills).

## Consequences

- Both runtimes follow the same instructions and skills.
- The documentation validator checks that every skill has a wrapper with matching metadata and that no wrapper is orphaned.
