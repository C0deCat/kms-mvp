# 0010. Look Up External References Instead of Importing Them

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The architecture draft (practical work 2, see [sources](../sources/README.md)) imported permitted 5etools sets and open SRD packs into a local KMS catalog and opened them in an internal viewer. The user confirmed that this was a design error. The product design looks entries up in the external service.

## Decision

KMS looks up entries in external reference services such as 5etools by title. A result shows the book or version and links to the entry in the service. KMS does not import or store their content. An unavailable service produces a distinct state in search. The TTRPG module adds the connection to workspace settings. [US-14](../product/user-stories.md#us-14) keeps its original wording.

## Alternatives

- A local catalog of imported reference sets with provenance. Rejected together with US-50 and US-51 in [ADR 0011](0011-triage-architecture-draft-stories.md).

## Consequences

- Validation scenario 5 keeps the unavailable-service check.
- The import path for reference sets in the architecture draft is no longer needed. An open SRD can still be uploaded as an ordinary PDF and searched through OCR.
- [ADR 0023](0023-reference-services.md) generalizes this lookup into a core reference service entity with module-defined instances, and allows an optional Markdown text that is fetched with the query and not stored.
