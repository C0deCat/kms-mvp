# 0035. Publish screens 2, 6 and 11 together after local acceptance

- **Status:** Superseded by [ADR 0037](0037-local-design-sync-at-milestones.md)
- **Date:** 2026-12-01

## Context

The user requested that remote publication be the last step for this batch so a service failure cannot interrupt local design or review.

## Decision

Complete all three screens, run independent review and local acceptance, and commit the checked files before publishing the batch.

## Consequences

Record the remote version only after confirmed publication. Until then the local canvas and its iteration records are the reviewed delivery.
