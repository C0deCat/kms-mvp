# 0069. Point to the Settings Window, Apply Existing Preferences, and Place Board Images from Files

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

The Phase 7 acceptance record of the [prototype plan](../plans/completed/2026-12-02-prototype.md#phase-7-acceptance) found three gaps between the approved boards and what the prototype can show:

- Search, audio recognition and Summarize each have a temporary one-field AI key form from Phases 3 and 6. [ADR 0045](0045-ai-connection-provider-address-models.md) puts the connection in Settings › Аккаунт with a provider, an address, a key and a model per task.
- Settings › KMS shows «Язык интерфейса» and «Тема». Only search has English copy, and no dark theme has been designed.
- The board's «Изображение» tool has no specified source. The boards show only a placed image.

The user decided all three in chat on 2026-12-06.

## Decision

- Remove the temporary AI key forms. Every «Подключить AI» pointer opens the Settings window at Аккаунт › Доступ к AI over the current screen. Closing it returns to the same query, file or transcript.
- Save the language per account. It switches the copy that has an English version, currently search, and the rest stays Russian.
- Keep the «Тема» row in Settings › KMS as on the approved board, without its function. A choice is neither applied nor stored, and the prototype keeps the light theme. The MVP adds the function with a working dark theme under [F-56](../plans/open-findings.md). The user settled this on 2026-12-06, after first asking to remove the row.
- «Изображение» opens the «Добавить на доску» picker filtered to images in the file library, with the file access checks of [ADR 0031](0031-file-access-hierarchy.md).
- Settings keeps its open section in the URL. Mock AI check failures come from scenario flags. Export downloads a ZIP of JSON. On desktop, «Добавить источник» opens a menu of the available sources, as on the phone. The seed adds Олег and a pending invitation for ira@example.test and keeps Аня.

## Alternatives

- Keep the temporary forms beside Settings. Rejected: two AI forms break consistency across similar dialogues (GOST 4.5.7).
- Translate every screen and build a dark theme now. Rejected as out of proportion to the prototype. It needs its own design iteration.
- Save the theme choice without rendering it, or remove the row. The user rejected both on 2026-12-06: the control stays as on the board, and the MVP adds its function.
- Upload images from the computer in the board. Rejected for the prototype, because the library already uploads files and checks their access.

## Consequences

S07-S7, S10-S1 and S11-B3 are rerun against the Settings window. The registry gains S09-B12 to S09-B20 and S12-B10 to S12-B18. S09-B5 follows [ADR 0052](0052-full-viewport-boards-and-dice-on-demand.md): a quick die sets a one-die expression.
