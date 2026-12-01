# 0024. Show Search Results as One Ranked List with Source Badges

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

Screen 7, Workspace Search, combines exact, semantic, and cross-language matches with reference service entries, house rules, fragment comments, and referencing pages. Search must stay readable when AI access or a reference service is missing. The user chose how to arrange the results while shaping the screen.

## Decision

- **One ranked list.** Results are not grouped by match kind or by source. House rules come first, then the rest by relevance.
- **The matching fragment is highlighted.** Exact and cross-language matches mark the words that matched. A semantic match marks the passage that matched and adds a short note explaining why the row is there.
- **Source badges.** Each row has a badge for its source: the material type for workspace content, or «Справочник <name>» for a reference entry. A reference entry's badge is outlined and dashed, carries an external-link mark, and its call number rule is dashed, so it never reads as workspace material.
- **House rules.** A page with a Replaces reference sits on a navy tint with a «Заменяет» label and a link to the original. The original's row says it is replaced in this workspace and links to the house rule. Members who may open the original keep that link.
- **Fragment comments and references.** A PDF passage shows its visible comments, marked as group or private, and the pages that reference it.
- **Degraded states.** Without AI access, an information notice explains that search by meaning and across languages is unavailable and how to connect a key. Exact matches stay. An unavailable reference service gets a warning notice with «Повторить» that keeps the query, while workspace results stay complete. A workspace with no reference service connected shows an information notice to editors only, and it can be dismissed.
- **Filters.** Type filters with counts live on the results screen. A type with no results stays visible but disabled unless it is the active filter.

## Alternatives

- Sections for exact matches and matches by meaning. Rejected: a strong semantic match could sit below weak exact ones.
- A separate column or section for reference services. Rejected: the user wants entries ranked with workspace material and told apart by their badge.

## Consequences

- The KMS Catalog design system adds `SearchSummary`, `SearchFilters`, `SearchResult`, `SearchResults`, and `Notice`, described in the [design system guide](../design-system/kms-catalog.md).
- The [workspace search iteration](../design/iterations/2026-12-01-workspace-search.md) records the artboards.
