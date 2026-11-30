# 0019. Give $impeccable a Product Context File

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

`$impeccable` reads product context from `PRODUCT.md` at the repository root. Without it, every command reported missing context, and the round 2 critique used generic personas instead of the GM at the table. The product facts already live in `docs/product/` and the ADRs.

## Decision

`PRODUCT.md` holds a condensed product record written by `$impeccable init`: users, purpose, positioning, operating context, constraints, evidence, principles, and the accessibility standard. It links to the product documents, which stay authoritative. The user confirmed the primary user (the GM, then players), the positioning (a verified answer during play, and a core with modules), and the accessibility standard ([ADR 0018](0018-accessibility-standard.md)).

No `DESIGN.md` is written. Style A is recorded in [ADR 0015](0015-confirm-style-a.md) and will live in the design system artifact, so a second copy of the tokens would drift.

## Consequences

- The [harness map](../harness.md) covers `PRODUCT.md`. The [doc gardening skill](../../.agents/skills/doc-gardening/SKILL.md) checks that it still matches the product documents.
- `.impeccable/critique/` snapshots stay local and are ignored by Git.
