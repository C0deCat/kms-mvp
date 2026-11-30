# 0018. Require WCAG 2.2 AA Alongside the GOST Dialogue Review

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

Design acceptance followed GOST R ISO 9241-110-2016 for dialogue principles, and iteration records checked text contrast at 4.5:1. No accessibility standard was named for contrast, keyboard use, focus, or target size.

## Decision

Every screen meets WCAG 2.2 AA. Dialogue acceptance continues to follow GOST R ISO 9241-110-2016 through the dialogue review skill.

## Alternatives

- WCAG 2.1 AA. Rejected because 2.2 adds checks the home already needs, such as alternatives to dragging and focus that is not obscured.
- GOST R ISO 9241-110 alone. Rejected because it does not set measurable criteria such as contrast ratios.

## Consequences

- The [design workflow](../design/design-workflow.md) names both standards. Contrast evidence keeps using the WCAG relative luminance formula, which is the same in 2.2.
- `PRODUCT.md` records the standard for `$impeccable`.
