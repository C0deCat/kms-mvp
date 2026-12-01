---
name: claude-design-sync
description: Sync a finished KMS MVP milestone to Claude Design - read and merge edits made on claude.ai, publish the KMS Catalog design system and the canvas, record the versions, and read them back. Use at the end of a design milestone, only in a runtime that can read and publish claude.ai artifacts.
---

# Claude Wrapper for Claude Design Sync

The skill is maintained in one place for every agent runtime. Read the [skill instructions](../../../.agents/skills/claude-design-sync/SKILL.md) in full, then follow them. Keep the `name` and `description` above identical to the source skill. `scripts/check-docs.py` enforces this. In Claude Code, the Artifact tool is the capability the skill asks for: `read` with `paths` and `out_dir`, `list` with `scope: "files"`, and `publish` with `url`, `root`, `file_path` and `files`.
