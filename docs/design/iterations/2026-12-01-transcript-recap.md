# Transcript and Recap

## Scenario and Baseline

The GM corrects a recording transcript, reviews an AI draft and saves a separately permissioned recap under the session before manually updating linked records.

First iteration. Accepted audio processing, file library and note editor.

## Artboards

Local canvas page `screen-11`.

- [Transcript-Server](../../../design/canvas/project/DS-Transcript-Server.dc.html)
- [Transcript-Local](../../../design/canvas/project/DS-Transcript-Local.dc.html)
- [Transcript-Edit](../../../design/canvas/project/DS-Transcript-Edit.dc.html)
- [Transcript-Generating](../../../design/canvas/project/DS-Transcript-Generating.dc.html)
- [Transcript-NoAI](../../../design/canvas/project/DS-Transcript-NoAI.dc.html)
- [Transcript-Retry](../../../design/canvas/project/DS-Transcript-Retry.dc.html)
- [Transcript-Draft](../../../design/canvas/project/DS-Transcript-Draft.dc.html)
- [Transcript-Saved](../../../design/canvas/project/DS-Transcript-Saved.dc.html)

## Independent review

The reviewer found plain timecodes, an ambiguous edit action and one-option draft selectors. Server timecodes now expose seek controls. Both routes show a per-line edit action, and the draft has alternative locations and audiences. The reviewer rechecked the updated renders.

## Dialogue acceptance

PASS 4.3.1, 4.4.3, 4.7.2 and 4.8.3. The local and server views distinguish audio availability. A failed correction retains the text. Separate boards cover generation, missing AI access, retry, draft review and the saved recap. Linked records are presented for manual follow-up.

## Specified behavior

SPECIFIED for release verification under 4.4.3, 4.7.6 and 4.8.3. Search at a timecode focuses the matching line. Seeking is available only for server audio. Opening a correction retains scroll and playback position. On either route, a failure keeps the editable text until retry succeeds or the GM cancels. Local editing never reveals a player. Announce save status and restore focus to the row. Generate from saved corrections. Returning from API key settings preserves the recording and transcript. Retry generation on request. A draft stays editable until saved. Default the TTRPG destination to the session, verify the chosen audience before save, and prevent duplicate pages on retry. A saved recap links to its source but grants no recording access. The source remains restricted to the processing member and workspace owner. Opening an entity card permits only authorized manual edits.

## Verdict

Accepted on the local artboards after fixes and independent reinspection. No open design findings for this screen. The working release verifies the specified behavior.
