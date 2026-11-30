# 0014. Describe the Harness in a Checked Map

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

OpenAI's [harness engineering](https://openai.com/ru-RU/index/harness-engineering/) article argues that agents can use only what the repository holds. It recommends a short entry point that maps a structured knowledge base, versioned plans, quality tracking, and mechanical checks that keep the structure correct. Before this decision, the canvas source and the requirement sources lived outside the repository, the plan lived in a user folder, open findings were spread across iteration records, and the validator checked only links, stories, and skills.

## Decision

- [docs/harness.md](../harness.md) is the map of the harness. Each row names a path pattern, its purpose, and its checks. The validator fails when a tracked file is not covered by the map or a row matches no file.
- [AGENTS.md](../../AGENTS.md) stays a short entry point of at most 40 lines, and every document under `docs/` must be reachable from it through links.
- Decisions are ADRs ([ADR 0001](0001-record-decisions-as-adrs.md)). Plans live in `docs/plans/`, open findings in one list, requirement sources in `docs/sources/`, external references in `docs/references/`, and the canvas source in `design/canvas/` ([ADR 0012](0012-canvas-source-in-repository.md)).
- The screen map carries a Design Status table, which plays the role of a quality score for the design phase.
- The glossary lists phrases the core interface must avoid, and the validator searches current artboards for them.
- The validator checks ADR structure, plan sections and commits, finding IDs, iteration verdicts, the design status, and the canvas index. Its messages say how to fix each problem.
- A `doc-gardening` skill covers the drift the validator cannot see, such as stale content and a newer published canvas.

## Alternatives

- A machine-readable manifest in JSON or YAML. Rejected because a Markdown table is readable by people and agents, and the validator already parses Markdown tables.
- Relying on review alone. Rejected because the article and this project's history show that unchecked structure drifts.

## Consequences

- Adding a new kind of file requires a row in the harness map, so the map cannot fall behind silently.
- The checks run locally in the pre-commit hook. A CI job can reuse the same script once a remote exists.
