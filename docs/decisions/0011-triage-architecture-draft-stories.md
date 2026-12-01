# 0011. Triage the Additional Stories from the Architecture Draft

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The architecture draft (practical work 2, see [sources](../sources/README.md)) merged the product design stories with the functional requirements FR-01 to FR-11 and added US-46 to US-54. It also refined several existing stories. The user treats the draft as open to discussion because it predates design and code.

## Decision

| Story | Decision |
| --- | --- |
| [US-46](../product/user-stories.md#us-46) Workspace management and access revocation | Accepted for the first release. |
| [US-47](../product/user-stories.md#us-47) Named relations and graph | Graph deferred after MVP. Relation properties cover named relations. |
| [US-48](../product/user-stories.md#us-48) Weighted random tables | Accepted as a TTRPG database template with a Weight property and a Roll action. |
| [US-49](../product/user-stories.md#us-49) Visibility in every view | Accepted. |
| US-50 Reference card provenance | Rejected, see [ADR 0010](0010-external-reference-lookup.md). |
| US-51 Open SRD set import | Rejected, see [ADR 0010](0010-external-reference-lookup.md). |
| [US-52](../product/user-stories.md#us-52) Export | Workspace export accepted. The filtered group export is deferred. |
| [US-53](../product/user-stories.md#us-53) Own AI API key | Accepted. |
| [US-54](../product/user-stories.md#us-54) AI through a subscription | Deferred until a payment provider is chosen. |

Refinements accepted: [US-11](../product/user-stories.md#us-11) search for every participant with type and tag filters, [US-21](../product/user-stories.md#us-21) dice expressions with a modifier and a roll log, and [US-18](../product/user-stories.md#us-18) separate checks for a canvas and its materials. The draft's refinement of [US-14](../product/user-stories.md#us-14) is rejected.

Architecture consequences that affect the interface are accepted as screen states: Google sign-in, the short-lived job code for the local helper (replaced by a one-time pairing in [ADR 0030](0030-local-helper-pairing.md)), semantic search falling back to exact matches when AI is unavailable, and the no-AI-access state.

## Consequences

- The catalog, screen map (rows 3, 4, 7, 9, 10, 12, and the new row 13), overview, and validation scenarios 12 to 14 reflect this triage.
- IDs US-50 and US-51 stay unused.
