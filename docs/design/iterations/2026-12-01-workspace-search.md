# Workspace Search

## Scenario and Baseline

A game master in the workspace «Пепел Вейрмута» searches during play for a rule or a campaign detail, checks why each result appears, and opens the original passage. The house rule must come first, and the original must stay reachable. The baseline is the Figma archive's [Results C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-1023) with its [refinement](2026-11-28-campaign-search-refinement.md), and the [home on components](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home) for the sidebar, heading, and search field.

## Links and Scope

The artboards are on the canvas page [KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-kms-catalog), in a second row under the home states. They are static. Under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md), acceptance runs on them without a prototype.

| Artboard | What it shows |
| --- | --- |
| [Поиск · результаты · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search) | «короткий отдых» with seven results: the house rule «Отдых в пути» first, the replaced PHB passage found in English with a group comment, a private comment, and two referencing pages, two 5etools entries (one expanded to its text), a session record, a transcript line, and a location found by meaning. |
| [Поиск · по смыслу · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-Semantic) | A situation described in words, «отряд под водой, кончается воздух», with the PDF filter active: three of eight results, each with its matching passage marked. |
| [Поиск · без доступа к AI · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-NoAI) | The same query without AI access: a notice on how to connect a key, and the three exact matches that remain. The house rule still links to the original. |
| [Поиск · состояния · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-States) | Loading, nothing found with a suggested query, nothing found under a type filter, an unavailable reference service, no reference service connected, and an entry without text. |

Stories covered: [US-11](../../product/user-stories.md#us-11), [US-12](../../product/user-stories.md#us-12), [US-13](../../product/user-stories.md#us-13), [US-14](../../product/user-stories.md#us-14), [US-27](../../product/user-stories.md#us-27), [US-45](../../product/user-stories.md#us-45), [US-49](../../product/user-stories.md#us-49), [US-53](../../product/user-stories.md#us-53), and [US-56](../../product/user-stories.md#us-56). Not in scope: switching workspaces, opening a source and returning, and keyboard use. The dialogue review specifies them.

## Decisions

- 5etools becomes one instance of a core reference service entity, named «Справочник» and “Reference service”. Modules define the instances. An entry may carry Markdown text that is fetched with the query and not stored. Recorded in [ADR 0023](../../decisions/0023-reference-services.md).
- The results form one ranked list with source badges and the matching fragment highlighted. Reference entries sit in the same list with an outlined service badge. Missing AI access and an unavailable service show as notices above the list. Recorded in [ADR 0024](../../decisions/0024-search-results.md).
- The KMS Catalog design system gains `SearchSummary`, `SearchFilters`, `SearchResult`, `SearchResults`, `Notice`, and five icons (`externalLink`, `comment`, `audio`, `refresh`, `translate`). No tokens were added.
- The glossary adds «Справочник», «Статья справочника», «Поиск по смыслу», and «Модуль НРИ».
- The `$impeccable` shape step settled the anatomy with the user. Its detector flagged only the cream ground, which is the confirmed style A token from [ADR 0015](../../decisions/0015-confirm-style-a.md).

## Verification

- The new component previews and all four artboards were rendered in the built-in browser at 1440 by 900, and the results artboard also at 900 wide, with no console errors and no horizontal scroll. The artboards were rendered by a local interpreter of the canvas markup, because the built-in browser was not signed in to claude.ai. The interpreter reproduced the home artboard faithfully. After the user signed in to the built-in browser, all four artboards and the reset dialog were also checked on the published canvas. They match the local render and fit their frames.
- The new text and icon pairs meet WCAG 2.2 AA. The lowest is the warning icon on the ground at 5.37:1. The muted text on the house-rule tint is 5.69:1.
- The canvas copies of `bundle.css` and `bundle.js` match the design system by SHA-256.
- Fixed during the check: the house-rule row was offset from the call number column, and an active type filter with no results was disabled and could not be turned off.

## Verdict

Verification Needed. The user reviews the artboards. Dialogue acceptance runs on these artboards and specifies the behavior they cannot show ([ADR 0025](../../decisions/0025-acceptance-on-artboards.md)).

## Open Findings

- F-01, F-02, and F-04 stay open until the dialogue review specifies the behavior they describe.
- [F-03](../../plans/open-findings.md): both missing states are designed on the [states artboard](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-States). That retry and the suggested query keep the query and scope still needs to be specified in the dialogue review.
