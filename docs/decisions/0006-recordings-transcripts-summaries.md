# 0006. Recordings Own Transcripts and Summaries Are Pages

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The earlier model saved the transcript and recap together as session materials. With sessions reduced to a database template, the recording needs its own place. Transcripts contain everything said at the table, including GM secrets, while recaps are often shared with players.

## Decision

An audio recording is a file library item that owns its transcript, just as a scanned PDF owns its OCR text. The transcript has speakers and timecodes, is corrected in place, and is indexed by search. With local recognition the audio stays on the GM's computer, and the recording holds only the transcript and metadata.

The Summarize action generates a draft summary. The GM saves it as a separate page in a chosen location, and the page links back to the recording. A recording can have several summaries. Transcripts are private to the GM by default. Summary pages have their own permissions. In the TTRPG module, the session template saves the summary as a child page of the session.

## Alternatives

- Keep the transcript and recap together in the session record. Rejected because they need different permissions and a recording can have several recaps.

## Consequences

- [US-24](../product/user-stories.md#us-24) and screens 10 and 11 follow this model.
- Summary instructions are deferred to [US-58](../product/user-stories.md#us-58): a dialog with an instructions field and a list of instruction templates.
