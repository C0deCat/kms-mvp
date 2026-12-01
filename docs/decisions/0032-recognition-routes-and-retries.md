# 0032. Recognize Locally Only on This Computer and Retry Only on Request

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The independent review of screen 10 found that the local route assumed a job could wait for another paired computer that is switched off, although the audio can reach a helper only through the browser on the same computer. It also found that an automatic retry of server recognition would spend the member's own API key without their consent, and that a wrong file format was caught only after upload.

## Decision

- «На этом компьютере» means the paired helper running on the computer where KMS is open. KMS offers the local route only when it detects that helper. Other paired devices appear only in Settings KMS › Локальный помощник. A job never waits for another computer.
- If the helper stops during a job, it keeps its local copy of the audio and continues from the same place when it runs again.
- Server recognition is retried only when the member asks. KMS makes no promises about what the provider charges for a retry.
- The format and size of a recording are checked when it is chosen or dropped, before any upload. Audio dropped into Files opens the recognition dialog first, so the local route stays possible.

## Consequences

- Screen 10 drops the "waiting for an offline computer" state and adds "the helper is not running on this computer" and the file checks. [ADR 0030](0030-local-helper-pairing.md) is unchanged: pairing still happens once per computer.
