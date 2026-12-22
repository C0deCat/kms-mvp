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
- Transcript-Draft, removed in the [fourth iteration](#fourth-iteration-recaps-from-instructions)
- [Transcript-Saved](../../../design/canvas/project/DS-Transcript-Saved.dc.html)

## Independent review

The reviewer found plain timecodes, an ambiguous edit action and one-option draft selectors. Server timecodes now expose seek controls. Both routes show a per-line edit action, and the draft has alternative locations and audiences. The reviewer rechecked the updated renders.

## Dialogue acceptance

PASS 4.3.1, 4.4.3, 4.7.2 and 4.8.3. The local and server views distinguish audio availability. A failed correction retains the text. Separate boards cover generation, missing AI access, retry, draft review and the saved recap. Linked records are presented for manual follow-up.

## Specified behavior

SPECIFIED for release verification under 4.4.3, 4.7.6 and 4.8.3. Search at a timecode focuses the matching line. Seeking is available only for server audio. Opening a correction retains scroll and playback position. On either route, a failure keeps the editable text until retry succeeds or the GM cancels. Local editing never reveals a player. Announce save status and restore focus to the row. Generate from saved corrections. Returning from API key settings preserves the recording and transcript. Retry generation on request. A draft stays editable until saved. Default the TTRPG destination to the session, verify the chosen audience before save, and prevent duplicate pages on retry. A saved recap links to its source but grants no recording access. The source remains restricted to the processing member and workspace owner. Opening an entity card permits only authorized manual edits.

## Verdict

Accepted on the local artboards after fixes and independent reinspection. No open design findings for this screen. The working release verifies the specified behavior.

## Second iteration: components

A check before publishing found hand-written markup, a browser-styled seek bar, state names in the H1 on the correction, draft and error boards, «Аудиозаписи» highlighted on the recap pages, a plain-text save error, «Сервис ИИ» instead of «AI», no cancel while the draft is generated, and no way back from the draft. The boards are rebuilt from `PageHeader`, `AudioPlayer`, `TranscriptTable`, `TaskProgress`, `Notice`, `RecapDraft`, `Block` and `Backlinks` ([ADR 0036](../../decisions/0036-components-for-import-pdf-transcript.md)).

- Recording boards keep the title «Сессия 14 · аудиозапись», or «Сессия 14 · транскрипт» when the audio stayed on the GM's computer, where the player says so. Breadcrumbs match the accepted file library.
- Server timecodes are seek buttons. The line at the player's position is marked as current.
- Correction happens in place. A failed save keeps the text, shows the error as an alert, and offers «Повторить сохранение» and «Отменить». «Исправить» on the other lines stays disabled until then.
- Generation shows progress with «Отменить», and the transcript stays usable. Missing AI access and a failed AI service are shown as `Notice`s that say what was saved.
- The draft is its own page under «Сессии › Сессия 14». The GM chooses the parent page and the readers, then picks «Сохранить как страницу», «К транскрипту» or «Удалить черновик». The saved recap confirms where it was saved, keeps the recording private, and lists the records to update manually.

Independent review: no blocking findings. Fixed minor findings: the access label is now «Игроки · могут читать», the current transcript line is marked, and only one correction can be pending. Draft deletion is specified below. The review raised F-17 for field border contrast.

Dialogue acceptance on the rebuilt artboards: PASS 4.3.1, 4.4.3, 4.5.2, 4.6.1, 4.7.2, 4.8.1 and 4.8.3. The earlier specified behavior still applies. Also SPECIFIED: «Удалить черновик» removes the draft and shows a status line with «Вернуть» for at least 10 seconds, and «Отменить» during generation keeps the transcript and returns focus to «Краткое содержание».

Verdict: **Accepted** on [screen-11](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-11). The [shared control-border pass](2026-12-01-kms-catalog-design-system.md#shared-control-borders-and-sidebar) later closed F-17.

## Third iteration: recordings are files

The user reviewed the published boards and made two points. A recording is an ordinary file, and a link from a session is just a link ([ADR 0038](../../decisions/0038-recordings-are-files-linked-from-template.md)). «Краткое содержание» under a transcript several hours long is out of reach, and its caption belongs in a hint ([ADR 0039](../../decisions/0039-pdf-toolbar-contents-panel-recap-action.md)). The work was done locally under [ADR 0037](../../decisions/0037-local-design-sync-at-milestones.md).

- Every recording board is a file page titled with the file name «Сессия 14 · аудиозапись». The meta holds file facts and who sees the transcript. «Связанные страницы» lists «Сессия 14» with the template line that links to it. There is no session link in the header.
- «Краткое содержание» is the header's main action. Its conditions are a hint, open on [Server](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Transcript-Server). On [NoAI](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Transcript-NoAI) and [Generating](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Transcript-Generating) the button is unavailable but focusable, and its hint gives the reason.
- The [draft](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Transcript-Draft) is under the recording. «Сохранить под страницей» defaults to «Сессия 14», with the hint «Предложена страница, которая ссылается на эту аудиозапись». The saved recap names its source as a link to the file.
- The access label now reads «Только вы» on all boards.

Independent review: two blocking findings were on screen 10 and are fixed there. The minor findings on this screen are fixed: the stray separator in the source meta, the capitalized «Вы», and the hint missing on NoAI. One finding is kept as specified behavior: the generation progress bar is indeterminate.

Dialogue acceptance on local renders:
- PASS: 4.3.1, 4.3.4, 4.4.1, 4.4.5, 4.5.1, 4.5.7, 4.7.2, 4.8.3.
- SPECIFIED:
  - The hint opens on hover and focus, stays while the pointer is on it, and closes on Escape.
  - The unavailable button uses `aria-disabled` and stays in the tab order.
  - The page header stays in place while the transcript scrolls, so the action remains reachable.
  - During generation the bar is indeterminate until the service reports progress.

Verdict: **Accepted** on [screen-11](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-11). The [shared control-border pass](2026-12-01-kms-catalog-design-system.md#shared-control-borders-and-sidebar) later closed F-17.

## Prototype acceptance

The approved desktop artboard sources are from `382f328`. The reviewed implementation is `b3a64b3`. The full matrix and final affected browser traces are in `test-results/e2e/` and `test-results/phase-6-final/`, respectively.

Phase 6 covers local and server recordings, timecode search, in-place correction, AI setup, generation and cancellation, draft recovery, and creating a page with the confirmed audience. The comparison uses `DS-Transcript-Server`, `DS-Transcript-Local`, `DS-Transcript-Edit`, `DS-Transcript-Generating`, `DS-Transcript-Draft`, and `DS-Transcript-Saved`. Compare the 1440 px browser captures for the server player, correction error, generation, and recap audience with those artboards.

The independent review found an inherited edit grant on a shared recap and a source link that attempted a download for local audio. The follow-up caps inherited access at read, uses the recording page as the source, and shows session entity cards through the existing note and record permissions. The [browser matrix](../../prototype/acceptance-matrix.md) records S11-B1 through S11-B8.

**Verdict: Accepted.** S11-B1 through S11-B8 passed in Chromium and Firefox. The final comparison in `test-results/phase-6-final/` rechecks that seeking to a timecode highlights the matching line and that saving a correction preserves playback.

## Fourth Iteration: Recaps from Instructions

2026-12-22, by [ADR 0085](../../decisions/0085-recaps-as-linked-pages.md) and the record in the [plan](../../plans/active/2026-12-22-recaps-as-linked-pages.md). Status: desktop and phone boards built. The independent review and dialogue acceptance are pending, so the earlier acceptance does not cover these boards.

- [Settings](../../../design/canvas/project/DS-Transcript-Settings.dc.html) replaces the draft: preset, instructions, title, parent and audience.
- After the user's first look, a `PresetPicker` list replaced the preset cards. [SettingsList](../../../design/canvas/project/DS-Transcript-SettingsList.dc.html) shows it open, and [SettingsMany](../../../design/canvas/project/DS-Transcript-SettingsMany.dc.html) shows ten presets with search. The extra presets there are invented to test the scale.
- [SettingsCustom](../../../design/canvas/project/DS-Transcript-SettingsCustom.dc.html) is the state after editing «Рекап мастера»: the choice switched to «Свои инструкции», and the text and title stayed. [SettingsCustomEmpty](../../../design/canvas/project/DS-Transcript-SettingsCustomEmpty.dc.html) is the same option chosen by hand.
- [SettingsPlayer](../../../design/canvas/project/DS-Transcript-SettingsPlayer.dc.html) shows a preset switch after an edit, with «Вернуть мой текст», and the warning when players can read the result.
- [SettingsCore](../../../design/canvas/project/DS-Transcript-SettingsCore.dc.html) is a workspace without the TTRPG module. No page links to its recording, so the parent is not preselected. [SettingsErrors](../../../design/canvas/project/DS-Transcript-SettingsErrors.dc.html) shows missing instructions, title and parent.
- [Generating](../../../design/canvas/project/DS-Transcript-Generating.dc.html) says that work can continue anywhere and that later corrections are not included. [Retry](../../../design/canvas/project/DS-Transcript-Retry.dc.html) keeps the settings.
- [Toast](../../../design/canvas/project/DS-Transcript-Toast.dc.html) and [ToastFailed](../../../design/canvas/project/DS-Transcript-ToastFailed.dc.html) show the message on another page. They use the new `Toast` component.
- [Saved](../../../design/canvas/project/DS-Transcript-Saved.dc.html) is an ordinary page with «Обновите вручную» as headings and text. [Recaps](../../../design/canvas/project/DS-Transcript-Recaps.dc.html) lists two recaps above the transcript.

### Phone

- [Settings](../../../design/canvas-phone/project/DS-Transcript-Phone-Settings.dc.html), [SettingsCustom](../../../design/canvas-phone/project/DS-Transcript-Phone-SettingsCustom.dc.html), [SettingsCustomEmpty](../../../design/canvas-phone/project/DS-Transcript-Phone-SettingsCustomEmpty.dc.html) and [SettingsPlayer](../../../design/canvas-phone/project/DS-Transcript-Phone-SettingsPlayer.dc.html) hold the same fields in one column. [SettingsList](../../../design/canvas-phone/project/DS-Transcript-Phone-SettingsList.dc.html) and [SettingsMany](../../../design/canvas-phone/project/DS-Transcript-Phone-SettingsMany.dc.html) open the preset list in a bottom sheet.
- [LocalSettings](../../../design/canvas-phone/project/DS-Transcript-Phone-LocalSettings.dc.html) and [LocalGenerating](../../../design/canvas-phone/project/DS-Transcript-Phone-LocalGenerating.dc.html) keep the path of a transcript without server audio. [StandaloneSettings](../../../design/canvas-phone/project/DS-Transcript-Phone-StandaloneSettings.dc.html) and [StandaloneErrors](../../../design/canvas-phone/project/DS-Transcript-Phone-StandaloneErrors.dc.html) cover a recording that no page links to.
- [Generating](../../../design/canvas-phone/project/DS-Transcript-Phone-Generating.dc.html), [Retry](../../../design/canvas-phone/project/DS-Transcript-Phone-Retry.dc.html), [Toast](../../../design/canvas-phone/project/DS-Transcript-Phone-Toast.dc.html), [ToastFailed](../../../design/canvas-phone/project/DS-Transcript-Phone-ToastFailed.dc.html), [Recaps](../../../design/canvas-phone/project/DS-Transcript-Phone-Recaps.dc.html), [Saved](../../../design/canvas-phone/project/DS-Transcript-Phone-Saved.dc.html) and [Player](../../../design/canvas-phone/project/DS-Transcript-Phone-Player.dc.html) match the desktop states.
- Twelve boards of the draft step are removed: ready, draft, discard and deleted states, and the saved confirmations.
