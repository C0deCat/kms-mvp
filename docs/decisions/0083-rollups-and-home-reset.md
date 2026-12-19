# 0083. Offer type-specific rollups and save a confirmed home reset immediately

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

The user confirmed the seven cases in ADR 0082 and selected the expanded calculation set and immediate reset.

## Decision

Offer values, unique values and record count on accessible links. Numbers also support sum, mean, minimum, maximum and range. Dates support earliest and latest. Recompute from authorized records on change.

Confirmation saves the current workspace default as the member's home immediately. Cancel leaves the draft intact.

## Consequences

Verify availability by property type and reload after reset without pressing Done.
