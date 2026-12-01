# 0030. Pair the Local Helper with the Account Once

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

[ADR 0011](0011-triage-architecture-draft-stories.md) accepted "the short-lived job code for the local helper" as a screen state from the architecture draft. With that model, the GM enters a new code in the helper for every recording. While planning screen 10, the user rejected this. A code per job is tedious for a GM who records every session. It would also have to be redesigned if the helper grows into a full desktop KMS client.

## Decision

- The local recognition helper connects to the user's account once. KMS shows a single-use pairing code («Код подключения»), which expires about 15 minutes after it is issued. The user enters it in the helper.
- After pairing, the helper is a device of the account. KMS sends recognition jobs to it without any further code. The pairing stays in place until the user disconnects it from Settings › KMS › «Локальный помощник» or from the helper itself.
- A wrong, used, or expired code is rejected in the helper. The helper sends the user back to KMS for a new code. KMS issues a new code on request, which invalidates the previous one.
- The processing dialog offers a paired device by name and shows whether it is online. If the device is offline, the job waits for it, or the user can switch to the server.
- The pairing belongs to the account, not to a workspace. A desktop client can later use the same pairing.

## Alternatives

- A short-lived code for each job, as in ADR 0011. Rejected as tedious, and as a dead end for a desktop client.
- Signing in to the helper with Google. Deferred: it requires a browser flow from the helper, while a code works for a small utility and can be replaced once a desktop client exists.

## Consequences

- This amends the job-code consequence of ADR 0011. Row 10 of the [screen map](../design/screens.md) shows the pairing code, a rejected code, and the paired device instead of a code for each job.
- The Settings section for the helper (screen 12) lists the paired devices with their status and «Отключить».
- Specified behavior for screen 10 covers code expiry, invalidation, offline devices, and disconnection.
