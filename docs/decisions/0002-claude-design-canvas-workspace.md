# 0002. Use the Claude Design Canvas as the Primary Design Workspace

- **Status:** Accepted
- **Date:** 2026-11-28

## Context

Mockups were made in Figma. The Figma Starter quota blocked edits through the MCP tools, the in-app browser had view-only access, and interactive dialogue acceptance stayed at Verification Needed. An earlier “KMS” design system artifact on claude.ai did not reflect the current direction.

## Decision

Mockups, interactive states, and prototypes live on the [KMS MVP canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri) in Claude Design. Components and tokens will live in a new Claude Design design system artifact, created once the style is chosen. The Figma file becomes a read-only archive of directions A, B, and C. The earlier “KMS” design system artifact is not used.

## Alternatives

- Continue in Figma on a paid plan. Rejected because of cost and the slower agent loop.
- Reuse the earlier design system artifact. Rejected because style exploration restarts from new directions.

## Consequences

- The [design workflow](../design/design-workflow.md) links canvas pages, artboards, and prototype flows by URL fragment.
- Round 1 of the style exploration starts from three new directions instead of the Figma ones.
- The canvas source must also be kept in the repository, as decided in [ADR 0012](0012-canvas-source-in-repository.md).
