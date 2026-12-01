# 0038. Recordings are ordinary files, linked from the session template

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

[ADR 0006](0006-recordings-transcripts-summaries.md) made the audio recording a file library item that owns its transcript. The designs of screens 10 and 11 still treated a session's recording as something special. The session record had an «Аудиозапись» property, processing started from it, and the recording page linked its session in the header. The user clarified the model:

- A recording is a file. Showing which pages link to it is a feature of every file, not of recordings.
- Session recordings are no different from any other recording.
- A session is a template. The template's body contains a link to the recording file. Until the recording exists, following the link offers to create a recording named after the link.

## Decision

- The recording page is a file page:
  - Its title is the file name.
  - Its meta holds file facts: format, duration, size, and who sees the transcript.
  - Its «Связанные страницы» section lists the pages that link to it, as for any file.
  - It has no session-specific fields.
- The Sessions template body contains «Аудиозапись: [[{Название} · аудиозапись]]». For session 14 the link names «Сессия 14 · аудиозапись».
- An unresolved link (a link whose target does not exist yet) is a core feature:
  - It is shown as a dashed link marked «(ещё не создана)».
  - Following it offers to create the target with the link's name. For a link to an audio recording, the create dialog asks for the audio file and where to recognize it.
  - The uploaded file name is only the source.
  - Files › Загрузить still creates recordings that no page links to.
- The draft summary is a processing result on the recording. «Где сохранить» defaults to the page that links to the recording. If several pages link to it, the GM chooses one. If none do, the GM picks a page.

## Consequences

- This supersedes the last sentence of ADR 0006's decision: the session template no longer saves the summary. The summary goes under the linking page by default.
- This replaces the start from the «Аудиозапись» property recorded in the [audio processing iteration](../design/iterations/2026-12-01-audio-processing.md).
- Screens 10 and 11 and the file library follow this model. The `Block` component gains an unresolved link.
