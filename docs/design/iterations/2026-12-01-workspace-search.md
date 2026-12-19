# Workspace Search

## Scenario and Baseline

A game master in the workspace «Пепел Вейрмута» searches during play for a rule or a campaign detail, checks why each result appears, and opens the original passage. The house rule must come first, and the original must stay reachable. The baseline is the Figma archive's [Results C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-1023) with its [refinement](2026-11-28-campaign-search-refinement.md), and the [home on components](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home) for the sidebar, heading, and search field.

## Links and Scope

The artboards are on the canvas page [7 · Workspace Search](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-07). They were first built on the shared page `kms-catalog`, which was split by screen in [ADR 0029](../../decisions/0029-canvas-page-per-screen.md). They are static. Under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md), acceptance runs on them without a prototype.

| Artboard | What it shows |
| --- | --- |
| [Поиск · результаты · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search) | «короткий отдых» with seven results: the house rule «Отдых в пути» first, the replaced PHB passage found in English with a group comment, a private comment, and two referencing pages, two 5etools entries (one expanded to its text), a session record, a transcript line, and a location found by meaning. |
| [Поиск · по смыслу · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-Semantic) | A situation described in words, «отряд под водой, кончается воздух», with the PDF filter active: three of eight results, each with its matching passage marked. |
| [Поиск · без доступа к AI · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-NoAI) | The same query without AI access: a notice on how to connect a key, and the three exact matches that remain. The house rule still links to the original. |
| [Поиск · состояния · KMS Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-States) | Loading, nothing found with a suggested query, nothing found under a type filter, an AI service failure, an unavailable reference service, no reference service connected, and an entry without text. Each state shows its own query in the field. |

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

## Independent Review

A separate reviewer checked the four artboards, the component code, and screenshots against row 7 of the [screen map](../screens.md), the stories, ADR 0007, 0010, 0023, and 0024, the glossary, and WCAG 2.2 AA. Resolutions:

| Finding | Resolution |
| --- | --- |
| The AI service failure state is missing. | Fixed. The [states artboard](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-States) shows a warning notice with «Повторить», and the exact matches remain. |
| Linking a house rule with Replaces is not shown. | Moved by the user's decision to the page editor and the PDF viewer ([ADR 0026](../../decisions/0026-replaces-link-in-editor.md)). |
| The player's view of a house rule is not shown (US-49). | Specified below (S-11). |
| On the no-AI artboard, «PDF 0» and «Справочники 0» read as “not searched”. | Kept. Without AI, PDFs and reference services are still searched for exact matches with the Russian query. The zeros are true, and the notice says so. |
| English text has no `lang`. | Fixed. `SearchResult` applies `lang` to the title, excerpt, and entry text, and the 5etools entries set it. |
| `SearchSummary` makes the sort control part of a live region. | Fixed. Only the count is a status region. |
| Every state shares one search field. | Fixed. Each state shows its own query in its field. |
| No English copy. | Specified below as a copy table (S-12). |
| The switcher's `aria-label` repeats the heading. | Fixed. The button's name is its text plus a hidden “(сменить пространство)”. |
| «Показать все типы» and the suggested query are links. | Fixed. Both are buttons because they change the current view. |
| The title link and «Открыть в источнике» are two tab stops for one target. | Kept. The labeled action is the agreed source action, and the title is the expected link. S-10 orders them. |
| The empty state shows the sort control. | Fixed. Sort is hidden when nothing is shown. |
| The «опишите ситуацию своими словами» tip is wrong without AI. | Specified below (S-9). |
| US-27 is shown in one direction only. | Specified below (S-8). |
| «Метки» and «Ключ API» are not in the glossary. | Fixed. The glossary adds them. |
| «PHB 2024 с. 181» wraps in the call number column. | Kept. It matches `CallNumberList` on the home, and the wrapped label stays readable. |

## Dialogue Acceptance

The review followed [`$iso-9241-dialogue-review`](../../../.agents/skills/iso-9241-dialogue-review/SKILL.md) on the published canvas after the fixes, with design system version `1796109083-bcf0`. Under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md), what the artboards show was checked, and the rest is specified in the next section. The baseline is the Figma Results C. Scope chips under the search field were removed on purpose in ADR 0007, which is not a regression.

Scenarios, all for the GM in «Пепел Вейрмута» during play:

1. Find a known rule and check its source: «короткий отдых» ([results](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search)).
2. Describe a situation without the term and narrow to PDF ([by meaning](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-Semantic)).
3. Search without AI access ([no AI](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-NoAI)).
4. Wait, then recover from a typo, an empty filter, an AI failure, an unavailable or unconnected reference service ([states](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Search-States)).
5. Switch workspace, open a source and return, and use the keyboard (specified).

| Status | GOST subclause | Observation |
| --- | --- | --- |
| PASS | 4.3.1, 4.3.2, 4.4.1 | Each result shows its source badge, path, call number, the matched fragment, and a labeled action to open it. The workspace is named in the heading and the field's label. |
| PASS | 4.3.4, 4.7.5 | Defaults are all types and the most relevant first. Type filters with counts, tags, and «Показано 3 из 8» narrow large result sets. |
| PASS | 4.4.3, 4.5.2 | Loading names the query and the workspace. The count is announced. Specified: S-1 to S-3. |
| PASS | 4.4.5, 4.5.1 | Actions name their verb. Terms follow the glossary. Reference entries say «Справочник 5etools» and open the service with an external mark. |
| PASS | 4.5.4, 4.5.7 | One ranked list in the catalog style of the home. The sidebar, heading, and field match the home. |
| PASS | 4.5.6, 4.5.9 | Notices state what is missing, why, and what to do: AI access, an AI failure, an unavailable or unconnected service. Each tone matches its weight. |
| PASS | 4.6.4, 4.6.5 | Notes say why a row matched by meaning or in another language, and the matched passage is marked. |
| PASS | 4.7.2, 4.7.8 | The GM can open the source, the original of a house rule, or the entry in the service, and can expand entry text. |
| PASS | 4.8.3, 4.8.4 | Errors name their cause. A typo gets a suggested query, and an empty filter gets «Показать все типы». |
| SPECIFIED | 4.8.9, 4.7.3 | Recovery keeps the query, workspace, and filters. Returning from a source restores the list. S-4 to S-7. |
| PASS | 4.9.1 | The new text and icon pairs meet WCAG 2.2 AA. English titles and text carry `lang`. Specified: S-10, S-12. |
| SPECIFIED | 4.5.8, 4.7.6, 4.9.7 | Ctrl K, focus placement and order, and keyboard operation. S-10. |
| SPECIFIED | 4.5.3 | A slow search or reference service. S-3. |
| N/A | 4.8.10, 4.7.4 | Search and opening sources change no data. |

No `FAIL` and no `NOT_VERIFIED` items remain.

## Specified Behavior

The working release verifies these items under [MVP validation](../../product/mvp-validation.md) scenarios 3, 4, 5, 6, 11, and 14.

- **S-1. Switching the workspace (F-01).** The switcher in the heading is a button that opens a menu of the member's workspaces, with the current one checked. Arrow keys move through it, Enter selects, and Escape closes it and returns focus to the switcher. Choosing another workspace on the results screen runs the same query there at once. The heading, the field's label, and the URL (`?ws=…&q=…&type=…`) change immediately. Stale results are removed, and the loading state names the new workspace. The type filter is kept, and tags are cleared because they belong to the workspace. Results never mix workspaces, and house rules apply only in their own workspace.
- **S-2. Loading.** Results replace the list in one step. The skeleton appears only if results take longer than 300 ms. The status region announces «N результатов по запросу «q»» once.
- **S-3. Slow responses.** After 5 seconds the loading text adds «Поиск занимает больше обычного» and a «Отменить» button that keeps the previous results. Reference services have their own 4-second timeout. Workspace results are shown without waiting, and late entries are added at the end of the list with an announcement, never above the item in focus.
- **S-4. Opening a source and returning (F-02).** «Открыть в источнике» and the title open the source in the same tab: a PDF at its page with the passage highlighted and scrolled into view, a page at its block, a record, a transcript at its timecode. Reference entries open the service in a new tab, and the button's accessible name ends with «(откроется в новой вкладке)». The source shows «← К результатам «q»». It and the browser's Back button return to the same query, workspace, filter, tags, sort, expanded entries, and scroll position, without reloading for 30 minutes. Focus returns to the action of the result that was opened.
- **S-5. Retry (F-03).** «Повторить» queries only the service that failed. The button shows «Повторяем…» and is disabled while it runs. Workspace results are not reloaded or reordered. On success the notice disappears, the entries take their ranked places, and the status announces how many were added. On another failure the notice stays and shows the time of the last attempt.
- **S-6. Suggested query and filters (F-03).** The suggested query button puts the corrected query into the field and runs it in the same workspace with the same filters. The typed query stays in the browser history. «Показать все типы» and «Сбросить фильтр» clear the type filter and keep the query.
- **S-7. Connecting AI.** «Подключить ключ» opens Account settings at the AI key. After the key is saved, «Вернуться к поиску» runs the same search again. «Не показывать» on the notice about unconnected services is stored per member and can be undone in workspace settings. Members who are not editors do not see that notice.
- **S-8. Cross-language search (US-27).** It works both ways. An English query finds Russian material with the note «Найдено в тексте на другом языке», and the marks follow the matched passage.
- **S-9. Empty results without AI.** The tip says «Проверьте написание или поищите другое слово» and omits «опишите ситуацию своими словами», because search by meaning is off.
- **S-10. Keyboard and focus (F-04).** Ctrl K (Cmd K on macOS) focuses the search field from anywhere and selects its text. Enter submits, and an empty query does nothing. After results arrive, focus stays in the field. The first Tab stop is a «Перейти к результатам» skip link. The tab order is: switcher, field, «Найти», sort, type filters left to right, «Метки», «Сбросить фильтр», notice actions, then each result in rank order (title, inline links, «Показать полностью», the open action). Disabled filters are skipped. Filters are toggle buttons that respond to Enter and Space. Sort and tags open lists where the arrows move, Enter chooses, and Escape closes and returns focus. Every control shows the 2px `focus` ring.
- **S-11. Permissions (US-49).** Restricted material never appears: no row, no count, no referencing page, no comment, no placeholder. Other members' private comments are never shown. A member who may not open the original of a house rule sees the house rule without the «Заменяет» line, and that member's original row has no «В этом пространстве заменено» line. House rules stay first under every sort order.
- **S-12. English copy (F-04).** The English interface uses these strings, following the [glossary](../glossary.md). The layout wraps the same way, because no English label is much longer than its Russian one.

| Russian | English |
| --- | --- |
| Поиск в пространстве «X» | Search in workspace “X” |
| Найти | Search |
| N результатов по запросу «q» · Показано 3 из 8 | N results for “q” · Showing 3 of 8 |
| Сначала самые подходящие | Most relevant first |
| Все · Страницы · Записи баз · PDF · Аудиозаписи · Доски · Справочники · Метки | All · Pages · Database records · PDF · Audio recordings · Boards · Reference services · Tags |
| Сбросить фильтр · Показать все типы | Clear filter · Show all types |
| Открыть в источнике · Открыть оригинал · Открыть в 5etools | Open in source · Open original · Open in 5etools |
| Заменяет · В этом пространстве заменено правилом «X» | Replaces · Replaced in this workspace by “X” |
| Совпадение по смыслу · Найдено в тексте на другом языке | Matched by meaning · Found in text in another language |
| Ссылаются на фрагмент · для группы · видно только вам | Pages referencing this fragment · for the group · visible only to you |
| Справочник 5etools · Показать полностью · Свернуть текст | Reference service 5etools · Show full text · Collapse text |
| Ищем «q» в пространстве «X»… | Searching for “q” in workspace “X”… |
| Ничего не найдено · Искать «q» | No results · Search for “q” |
| Поиск по смыслу и на другом языке недоступен · Подключить ключ | Search by meaning and across languages is unavailable · Connect a key |
| Справочник 5etools не отвечает · Повторить | Reference service 5etools is not responding · Retry |
| Справочники не подключены · Открыть настройки · Не показывать | No reference services connected · Open settings · Don't show again |

## Verdict

Accepted, within the reviewed scenarios, under [ADR 0025](../../decisions/0025-acceptance-on-artboards.md). No new or worsened violation was found, and no state is missing. Limits: the behavior in S-1 to S-12 is specified, not observed, and the release must verify it. Screen-reader output was not tested. The English layout follows from the copy table, not from an English artboard. The source opened from a result is screen 6, which is not designed yet.

## Open Findings

- F-01, F-02, F-03, and F-04 are closed by the specified behavior S-1 to S-6, S-10, and S-12.
- None remain open for this screen.

## Prototype Acceptance

**Verdict** Accepted for the Phase 3 desktop search dialogue. Reviewed implementation `34196e5` against the approved desktop search artboards and the specified behavior above. The [acceptance matrix](../../prototype/acceptance-matrix.md) links the Chromium traces.

| Registry item | Status | Observation |
| --- | --- | --- |
| S07-S1 | PASS | Choosing a workspace reruns the query in that workspace. The heading, accessible field name, and URL follow the new scope. The type stays selected and workspace tags clear. |
| S07-S2 | PASS | The skeleton waits 300 ms. Results replace the workspace list together, with one count announcement and a separate announcement for late references. |
| S07-S3 | PASS | At five seconds the search offers cancellation and retains the earlier results. Independent reference requests time out and late entries append without moving focus. |
| S07-S4 | PASS | A source opens in the current tab at its passage. The return link and browser Back restore the query, filters, expanded rows, scroll, and focus. A reference service opens in a new tab with the behavior in its action label. Rapid return resumes a pending reference lookup. |
| S07-S5 | PASS | A reference retry leaves workspace results in place, disables its action while pending, and announces the added results. |
| S07-S6 | PASS | A suggested query runs in the same scope and keeps the previous query in browser history. Clearing a type filter keeps the query. |
| S07-S7 | PASS | An owner can connect a mock AI key and resume the search, or hide and restore the reference-service notice. Members cannot perform those editor actions. |
| S07-S8 | PASS | Queries in English and Russian both distinguish and mark cross-language hits in the matching text. |
| S07-S9 | PASS | Without AI the empty-search state offers a spelling tip. |
| S07-S10 | PASS | The first Tab stop skips to results. Ctrl K selects the query. Empty submission leaves the URL and focus alone. The result disclosure precedes its source action in the tab order. The accessibility scan passes. |
| S07-S11 | PASS | A restricted original and its Replaces relationship are absent. The house rule ranks first under alternate sorts. Revocation in another tab clears the search while it is open. |
| S07-S12 | PASS | The recorded English walkthrough and visual inspection covered the heading, controls, result and disclosure labels, missing-AI state, and wrapping at the desktop viewport. |

The review covered retrieval during play, empty and slow responses, service recovery, keyboard navigation, permission changes, and search-to-source return. The independent review identified stale access on return, a lost pending reference request, generic non-PDF source destinations, and the disclosure tab order. The final build checks access before displaying restored results, resumes pending lookup, exposes seeded source passages, and uses the specified action order.

## Phase 8 evidence (P8D-1)

The criteria are P8D-1 of the [Phase 8 acceptance record](../../plans/completed/2026-12-02-prototype.md#phase-8-acceptance). The 1440 px captures are in `test-results/phase-8-evidence/`, and the board renders in `design/.shots/canvas/`. Every test for this screen carries `@firefox` and passes in Chromium and Firefox.

The comparison pairs `DS-Search` with `s07-search.png` and the no-AI state board with `s07-no-ai.png`. It found one difference, now fixed: the result count was small grey text instead of the board's summary heading. Intended differences: «Метки» and the sort order are native selects because the Catalog chips for them are static; the type labels are plural as in the filter chips; result paths are shown for pages and PDFs only; and the seed has six results where the board shows seven. The semantic board has no matching query in the mock, so semantic ranking is covered by MVP-3 in part E.

| Registry item | Status | Observation |
| --- | --- | --- |
| S07-S1 to S07-S11 | PASS | Workspace switching, timing, slow and failed services, return to results, corrections, AI notices, cross-language marks, the empty tip, keyboard paths and restricted material. Pointer and keyboard paths are separate tests. Chromium and Firefox. |
| S07-S12 | SPECIFIED | Manual check of the English copy, kept for release. |

Dialogue acceptance against GOST R ISO 9241-110-2016: 4.3.4, 4.4.3, 4.5.2, 4.5.3, 4.6.1, 4.7.2 and 4.7.6 PASS. No regressions against the accepted artboards.

**Verdict: Accepted** for screen 7 in both browsers.

## Ordinary citations in search

**Scenario and baseline.** A participant quotes a PDF passage on a page without a role, and a player searching for that passage sees which pages cite it. Baseline `e5c39cb`. Criteria CITE-1 to CITE-3 and REG-2 are in the [acceptance record](../../plans/active/2026-12-19-feature-prerequisites.md#agreed-desktop-acceptance--seven-mock-scenarios). The changed surface is the result's «Ссылаются на фрагмент» line, which already served Replaces quotes.

### Shaping

No `$impeccable` command was run. The result reuses the existing references line of the accepted search result.

### Independent review

A separate reviewer first returned Not accepted with five blocking findings: missing typed results, raw UTC timestamps in the created and edited cells, no Replaces control in C-56-01, citations that depended on the query term inside one passage, and a C-57-03 check that never switched workspace. All five were fixed and the reviewer accepted the slice on the second pass. The minor findings were addressed in the same change: a URL correction checked in the interface, the reader's missing schema controls, return and reload checks for links, the reset warning text, a second member after reset, `aria-pressed` and a live announcement on the widget grip, and the widget options entry kept visible but unavailable. Two untested interactions stay open as F-62 and F-63.

### Specified behavior and dialogue acceptance

| Registry item | Status | Observation |
| --- | --- | --- |
| S07-B1 | PASS | C-56-01 quotes «заметки мастера» inside the indexed chronicle passage and «Хроники северных гаваней» as a separate passage on the same page, and adds a Replaces quote on another page as the control. Search shows two passages, each citing only «Нижний город», with no Replaces or house rule label and no control page (CITE-1). Each backlink opens its own block and each quote opens its own PDF mark, and Back returns focus to the link (CITE-2). After the page is restricted the player sees no references, label, page name or separate passage, and the owner keeps both (CITE-3). Chromium and Firefox. |
| S07-S4 | PASS | REG-2. Search keeps query, filters and focus on return in the full run. |

Dialogue acceptance against GOST R ISO 9241-110-2016: 4.3.6, 4.5.3, 4.7.3 and 4.7.8 PASS. No regressions against the accepted search results.

**Verdict: Accepted** for the desktop prototype in both browsers.
