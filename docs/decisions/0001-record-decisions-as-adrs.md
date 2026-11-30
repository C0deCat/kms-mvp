# 0001. Record Decisions as Numbered ADRs

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

Product and design decisions were made in chat with the user and then spread across the overview, the screen map, iteration records, and handoffs. The reasons and the rejected options stayed in the chat. An agent in a new session can only use what the repository contains.

## Decision

Each decision that changes requirements, scope, the design workflow, or the harness gets an architecture decision record (ADR) in `docs/decisions/NNNN-<topic>.md`. ADRs are numbered in sequence, written in English, and listed in the [decision index](README.md). An ADR states its status, date, context, decision, and consequences, and can list the alternatives considered.

ADRs are not edited to change a decision. A new ADR supersedes the old one, and the old ADR's status becomes “Superseded by” with a link. Requirement documents describe the current state and link to the ADR that explains it.

## Consequences

- Decisions and their reasons survive across sessions and agents.
- The documentation validator checks numbering, required fields, statuses, and the index.
- Small wording fixes and clarifications that do not change a decision do not need an ADR.
