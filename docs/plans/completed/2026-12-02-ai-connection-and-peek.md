# AI Connection and Side Peek

## Task and Acceptance

The user reviewed the synced screens 12, 4 and 8 milestone and asked for two changes:

- Settings › Аккаунт › Доступ к AI becomes a connection with a provider, an API address, a key, a connection check and a model per task ([ADR 0045](../../decisions/0045-ai-connection-provider-address-models.md)).
- The record side peek becomes a half-screen, full-height, resizable panel that works as the editable record page ([ADR 0046](../../decisions/0046-side-peek-half-screen-page.md)).

Each screen is reworked with [`$design-iteration`](../../../.agents/skills/design-iteration/SKILL.md): components first with `$design-system-component`, local checks, an independent review, `$iso-9241-dialogue-review` on local renders, an iteration record, and a commit per screen.

Acceptance:

- The screen map shows screens 12, 4 and 8 as States Complete and Acceptance Accepted again.
- `npm run design:check` has 0 errors. `npm run test:design` and `python scripts/check-docs.py` pass.
- The canvas and KMS Catalog are synced with `$claude-design-sync` and read back with no differences.

## Progress

- [x] **Phase 0: decisions.** ADR 0045 and ADR 0046, the overview, US-53, the glossary and the screen map.
- [x] **Phase 1: screen 12.**
  - Add `AiConnection` in place of `ApiKeyField`, with states empty, checking, connected, invalid, unreachable and a task without a model.
  - Rebuild the account boards in `design/canvas/src/screen-12.js`, and add boards for a compatible address, the check in progress, an address that does not answer, and a task without a model.
  - Point the degraded-state copy on screens 7, 10 and 11 to «Настройки › Аккаунт › Доступ к AI».
- [x] **Phase 2: screen 4.**
  - Add a split layout with a resize separator to `RecordPeek`, an editable mode to `PropertyList`, and an `aside` option to the artboard shell.
  - Rebuild the Peek and RandomDraw boards, and add boards for editing a property, the «/» menu in the peek and a resized peek.
- [x] **Phase 3: screen 8.** Move the session peek to the same layout, with the session body editable.
- [x] **Phase 4: milestone.** Records, open findings, the Catalog count, `$doc-gardening`, and `$claude-design-sync`.

## Current State

Branch `main`. Latest verified design commit `936e37d`. Screens 12, 4 and 8 are Accepted again after an independent review and the ISO 9241-110 acceptance in the [iteration record](../../design/iterations/2026-12-02-ai-connection-and-peek.md). F-21 tracks a backdrop that differs on three Settings boards. KMS Catalog still has 88 components, because `AiConnection` replaced `ApiKeyField`. The milestone is synced as canvas `1796191606-40c4` and KMS Catalog `1796191554-1002`, and both read back with no differences. The format mirror was refreshed with the new canvas type release.

## Decision Log

- [ADR 0045](../../decisions/0045-ai-connection-provider-address-models.md): the AI connection with a provider, an address and a model per task.
- [ADR 0046](../../decisions/0046-side-peek-half-screen-page.md): the side peek as a half-screen editable page.

## Next Step

None. The work continues in the [KMS MVP design plan](../active/2026-11-27-kms-mvp-design.md#next-step).
