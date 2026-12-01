# 0026. Create Replaces References in the Editor and the PDF Viewer

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The screen map asked screen 7, Workspace Search, to show how the GM links a house rule to the original with a Replaces reference ([ADR 0007](0007-pdf-fragments-and-house-rules.md)). The independent review of the search artboards found that they show only the result of the link. The reference itself is a quote block on a page, made from a PDF fragment or a reference entry, so search is not where it is created.

## Decision

- The GM creates a Replaces reference in the page editor (screen 3) by giving a quote block the Replaces role. The quote block points to a PDF fragment or a [reference entry](0023-reference-services.md).
- The PDF viewer (screen 6) copies a fragment reference that can take the Replaces role once pasted into a page.
- Search (screen 7) shows the result: the house rule ranks first in its workspace, and members who may open the original keep the link to it.

## Consequences

- The [screen map](../design/screens.md) moves the linking step from row 7 to rows 3 and 6.
- The search acceptance no longer requires an artboard for the linking step.
