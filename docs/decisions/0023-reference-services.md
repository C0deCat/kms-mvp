# 0023. Make Reference Services a Core Entity with Module-Defined Instances

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

[ADR 0010](0010-external-reference-lookup.md) looks up 5etools entries by title instead of importing them. Designing the search screen, the user pointed out that KMS is purpose-agnostic by design: 5etools is one external source among many that other modules may need. Each such source has its own API, authentication, and query syntax, but search needs the same output from all of them.

## Decision

- The core defines one entity for an external lookup source: **Внешний справочник**, short **Справочник**, in English **Reference service**. A result from it is a **Статья справочника**, or **Reference entry**.
- A module defines instances of the entity, each with its own adapter for the service's input. The TTRPG module defines 5etools. A workspace enables the instances its modules offer in the module's section of workspace settings.
- Every adapter returns the same output for an entry: title, entry kind (module-defined, such as «Правило» or «Заклинание»), book or version, and a link to the entry in the service. It may also return the entry's text as Markdown when the service makes that easy, as 5etools does. Other services may not.
- KMS fetches the output, text included, with the query and does not store it, which keeps ADR 0010's rule against importing content.
- Each instance has its own state in search: results, nothing found, unavailable, or not connected.
- A house rule can reference a reference entry with Replaces, as well as a PDF fragment ([US-45](../product/user-stories.md#us-45)). The reference stores the instance, the entry identifier, and the link.

## Alternatives

- A 5etools integration in the TTRPG module only. Rejected: every other module would need its own search block and states.
- Title, kind, book, and link only, with no text. Rejected: the user wants the text where the service provides it, so the GM can check an entry without leaving KMS.

## Consequences

- Search shows reference entries in the same ranked list as workspace material, with a badge that names the service ([ADR 0024](0024-search-results.md)).
- The [product overview](../product/overview.md#reference-services) describes the entity, and the [glossary](../design/glossary.md) adds its terms.
- The Settings screen (screen 12) shows reference services as instances in the TTRPG module's section.
