# 0077. Identify Search Service Callers by a Demo Sign-in Cookie

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

The prototype tells MSW who is asking through `x-kms-demo-account` and `x-kms-demo-scenario` headers, which the client sets freely. The assignment says the service must not treat them as proof of identity, and that a local demonstration uses only study data and profiles defined by the server. Real sign-in through Supabase (PW2) is out of scope. The user chose this approach on 2026-12-14.

## Decision

- `services/search/profiles.json` defines the profiles and their memberships:
  - `owner` (Вика) owns «Пепел Вейрмута» and «Заметки по ваншотам»
  - `boris` (Борис) is a member of «Пепел Вейрмута»
  - `anya` (Аня) is a member of both
- `POST /api/search-session {profile}` issues an HttpOnly, SameSite=Strict cookie signed with HMAC-SHA256 under a secret generated at start-up. It works only when `KMS_DEMO_SIGNIN=1`, and it rejects unknown profiles.
- Every other service route reads the caller only from that cookie and ignores `x-kms-demo-*`.
- In service mode the client signs in as the account the prototype selected. It signs in again once when the service answers `unauthenticated`, for example after a restart.

## Consequences

- The demo sign-in is an imitation of authentication. The guide says so, and it must stay off outside local demos.
- Restarting the service invalidates sessions, and the client recovers automatically.
