# SearchResult

SearchResult is one row of the ranked results: where the material comes from, the fragment that matched, and a labeled way to open it.

- **Source.** A badge names the material type (`type`, `icon`); `source` is the path, as parts with links. `callNumber` goes in the left column, as in `CallNumberList`.
- **Match.** `excerpt` is a list of text parts; `{ mark }` marks the words or the passage that matched. `match="semantic"` or `"crossLanguage"` adds a short note on why a non-literal row is here; set `lang` when the material is in another language: it applies to the title, the excerpt and the entry text (`titleLang` and `textLang` override it).
- **House rules.** `replaces` puts the row on a navy tint with a “Заменяет” label and a link to the original. The original row takes `replacedBy`. Both stay visible to members who may open them; nothing restricted is shown, not even as a placeholder.
- **Fragment comments and references.** `comments` show the author and whether the comment is for the group or private; `references` list the pages that cite the passage.
- **Reference services.** Set `service` (the instance name, such as “5etools”) for an entry from an external reference service. The badge becomes an outlined “Справочник <name>” with an external-link mark, the call number rule is dashed, and the action opens the entry in the service. `text` is the optional Markdown text the service supplies; it is fetched with the query, never stored, and shows clamped with “Показать полностью”.

`SearchResults` renders a list of rows in rank order. The app can pass `expanded` with `onExpandedChange` to restore a row after returning from a source. `expandedText` adds an excerpt disclosure for a local result. `externalTab` opens the title and action in a new tab. The caller supplies the new-tab announcement in `openLabel`. `labels` localizes the row and `houseRule` keeps the house-rule treatment when the caller has removed the original link.
