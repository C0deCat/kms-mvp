# 0074. Run Search Against a Real Service in a Separate Mode

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

Practical work 4 asks for working campaign search on the existing desktop front end, with a real model taking part in every new query. The prototype answers every request from MSW, and [ADR 0056](0056-prototype-as-application-base.md) accepts it from Playwright results against those mocks. The assignment forbids changing those criteria retroactively, and it does not require moving the whole prototype to a server.

## Decision

- The web client has two modes. **Prototype mode** (`npm run web`) stays as it is: every handler is mocked. **Service mode** (`npm run web:service`, `VITE_KMS_SEARCH=service`) leaves out the MSW handlers for these routes:
  - `GET /api/workspaces/:id/search`
  - `GET /api/workspaces/:id/search-access`
  - `GET` and `POST` under `/api/workspaces/:id/pdf/:book`
  - `GET /api/workspaces/:id/references`
- In service mode the Vite dev server proxies those routes and `/api/search-session` to the search service. Every other route stays on MSW.
- The client keeps its existing `request()` and `searchResponse` contract. A non-JSON error, such as the proxy's answer when the service is down, becomes `ApiError('offline')`. The existing unavailable notice with «Повторить» then shows it.
- Note pages, records, boards, settings and the file library stay on MSW in both modes. The corpus exports their text from the same seed, so a card's excerpt matches the page that opens. One exception: the body text of «Нижний город» exists only in service mode and in the corpus. The prototype's S03-S12 tests open that note as the empty note.
- PDF originals move to the service in service mode, so a closed original is refused by the same access rules as its search results.
- In service mode the service answers `references: false`, because 5etools is out of scope for this work. The AI notice shows the service's recovery step and «Повторить» instead of the mock key form.
- Service-mode tests live in `tests/e2e/service/` with their own Playwright config. The prototype suite ignores that folder and keeps every ADR 0056 test unchanged.

## Consequences

- Prototype acceptance and regression stay as they were. Service-mode acceptance is the PW4 plan's record.
- Service mode needs Docker and Python as well as Node. The [search service guide](../development/search-service.md) covers the setup.
- Material that exists only in MSW, such as uploaded files, is not searchable in service mode.
