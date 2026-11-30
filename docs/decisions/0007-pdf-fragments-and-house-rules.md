# 0007. Comment on and Reference PDF Fragments, and Mark House Rules with Replaces

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

Round 1 offered a “Rules” search scope, but rules had no place in the sidebar. Rules were implicitly three things: rulebooks, 5etools, and house rules. [ADR 0005](0005-core-and-modules.md) removes rules as an entity, so house rules and rule notes need another anchor.

## Decision

Users can comment on a selected PDF fragment, privately or for the group, and reference it from a page through a quote block that keeps a copy of the excerpt. Search results for a passage show its visible comments and referencing pages, and comment text is searchable. A reference can carry a module-defined role. The TTRPG module adds Replaces: a page with a Replaces reference is a house rule, and search shows it ahead of the original within its workspace.

## Consequences

- [US-45](../product/user-stories.md#us-45) uses Replaces references. [US-56](../product/user-stories.md#us-56) covers comments and references.
- The search scope chips leave the home screen. Type filters live on the results screen.
