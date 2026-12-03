# 0059. Compact layouts in shared KMS Catalog components

- **Status:** Accepted
- **Date:** 2026-12-03

## Context

The design review found that nested borders, reserved columns, and repeated padding leave less space for records, passages, and controls.

## Decision

Apply the density pass in the shared KMS Catalog. Database tables keep their declared column order, pinned title, selection, calculations, and horizontal overflow where needed. Text retains a readable full value. Phone record cards, filters, file rows, PDF controls, and transcript rows use the available width, with at least 44 px for touch targets. Desktop file access opens within the existing access section. Its inheritance and available grants follow ADR 0031.

## Consequences

Both canvases inherit the updates through the catalog install. Compare local renders before and after and include every visually changed board in the review.
