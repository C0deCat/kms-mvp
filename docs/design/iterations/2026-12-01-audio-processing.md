# Audio Recording Processing

## Scenario and Baseline

After session 14, Вика adds its recording to the session record and chooses where to recognize it: on her computer, so the audio never leaves it, or on the server. The first time, she connects the local helper to her account with a one-time code. She then follows the progress, and when something fails she learns why and how to continue.

Screen 10 had no previous version. The baseline is the [file library](2026-12-01-file-library.md), where recordings show their transcription state, and [ADR 0006](../../decisions/0006-recordings-transcripts-summaries.md).

## Links and Scope

The artboards are on the canvas page [10 · Audio Recording Processing](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-10). They are static.

| Artboard | What it shows |
| --- | --- |
| [Распознавание · выбор](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-Start) | The dialog over the session record «Сессия 14»: the chosen file, «На этом компьютере» with the paired helper online, and «На сервере KMS», each saying where the audio stays, how long it takes, and who pays. |
| [Подключение помощника](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-Pair) | No helper yet (the local route disabled with «Подключить помощник»), the pairing code with its expiry, and the paired state. |
| [Помощник распознавания](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-Helper) | The helper window: entering the code, a wrong code, an expired or used code, and the paired helper recognizing «Сессия 14». |
| [Настройки · локальный помощник](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-Settings) | The section of Settings › KMS that the pairing creates: paired devices, their status, and «Отключить». |
| [Распознавание · статус](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-Status) | The recording page with the three steps and progress, and the same states in «Аудиозаписи». |
| [Распознавание · состояния](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-States) | The helper closing during a job, the helper paired but not running, a file rejected before upload (format and over 2 GB), a server failure with manual retry, no AI access, an expired code, the helper disconnected elsewhere, and done. |

Stories covered: [US-22](../../product/user-stories.md#us-22), [US-23](../../product/user-stories.md#us-23), and [US-53](../../product/user-stories.md#us-53) for recognition. The transcript and the summary are screen 11.

## Decisions

- The local helper pairs with the account once, and jobs then need no code ([ADR 0030](../../decisions/0030-local-helper-pairing.md)). The user chose this over a code for each job.
- Processing starts on the recording: from the session record's «Аудиозапись» property or from Files. In the local route, the GM picks the file in KMS and the browser hands it to the paired helper on the same computer, so the audio never reaches the server. Both choices came from the user while planning.
- Local recognition needs no AI access. Server recognition uses the member's own API key, and without it the server route stays visible but disabled, with the reason and «Подключить ключ API».
- After the independent review, the user decided that the local route means the helper on the computer where KMS is open, that server recognition retries only on request, and that files are checked before upload ([ADR 0032](../../decisions/0032-recognition-routes-and-retries.md)). «Аудиозапись» now always names the recording, and «сессия» the session record.
- KMS Catalog gains `Dialog`, `DeviceStatus`, `ModeChoice`, `PairingCode`, `HelperWindow`, `CodeField`, `DeviceList`, and `JobProgress`.

## Independent Review

The reviewer is described in the [sign-in record](2026-12-01-sign-in.md#independent-review). Findings for this screen:

| Finding | Resolution |
| --- | --- |
| The local route waits for a switched-off paired computer, which the audio cannot reach. | Decided by the user ([ADR 0032](../../decisions/0032-recognition-routes-and-retries.md)). The waiting state became «помощник не запущен», and a helper that closes keeps its copy and resumes. |
| Automatic retry spends the member's key; the billing promise cannot be kept. | Decided by the user: manual retry only, no billing claims. |
| An unsupported format is caught after upload and the file is deleted without asking; no over-2 GB state. | Fixed. Both are checked when the file is chosen, and nothing is uploaded or deleted. |
| The helper never shows an expired or used code. | Fixed. A helper window shows it and sends the user to «Новый код» in KMS. |
| «Запись» names both the recording and the session record. | Fixed across the artboards; the recording page is titled «Сессия 14 · аудиозапись». |
| «Только вы» is false for a GM who is not the workspace owner. | Specified (S-6). The artboards show Вика, who is the owner. |
| The code field is strict about how people type the code. | Specified (S-2). The placeholder no longer looks like a real code. |
| Settings paths, «ждёт помощник», «помощник введёт код». | Fixed: «Настройки KMS › Локальный помощник», «Аккаунт › Ключ API», «ждёт помощника», «когда вы введёте код в помощнике». |
| Announcements of the code, progress, and copy; the dialog switching to expired or paired; confirmations for «Отключить» and «Отменить распознавание». | The code is read character by character and «Скопировать» confirms; the rest is specified (S-3 to S-5). |

## Specified Behavior

- **S-1. Choosing the route.** The dialog opens with focus on the selected option. «На этом компьютере» is available only when KMS detects the paired helper on this computer; if it is paired but not running, the option says so and becomes available as soon as the helper starts. «На сервере KMS» is unavailable without AI access and says how to connect a key. The last used available route is preselected.
- **S-2. Pairing code.** A code has 6 characters from an alphabet without look-alikes (no 0/O, 1/I/L), is single-use, and lasts 15 minutes. The helper accepts it in any case, with or without the dash, and maps Cyrillic look-alikes (К, М, Р, Н, Х and others) to Latin. After 5 wrong attempts the helper waits one minute. «Новый код» invalidates the previous one.
- **S-3. Pairing feedback.** The open dialog checks for pairing every few seconds. On success it switches to «Помощник подключён» and announces it; at expiry it switches to the expired state and announces it, with focus on «Новый код». «Скопировать» announces «Скопировано».
- **S-4. Progress.** Status announcements are polite and throttled: at each step change and every 25%. Errors are announced once as alerts. Progress survives closing the tab; the recording page and the Files row show the current state on return.
- **S-5. Stopping.** «Отменить распознавание» asks for confirmation and discards the partial transcript; a file uploaded to the server stays in Files. «Отключить» in the helper or in Settings asks for confirmation while a job runs; the job then fails with «Помощник отключён».
- **S-6. Who sees the transcript.** A transcript is visible to the member who processed the recording and to the workspace owner. For a member who is not the owner, the copy reads «видите только вы и владелец пространства».
- **S-7. Retries.** A local job resumes from the helper's copy when the helper runs again. A server job is retried only by «Повторить» and reuses the uploaded file. «Распознать на сервере…» after a local failure asks for the file again, because the audio is only on this computer.

## Dialogue Acceptance

Run as for the [sign-in screen](2026-12-01-sign-in.md#dialogue-acceptance), on canvas version `1796125801-cef3`, after the review fixes. There is no previous version.

Scenarios: Вика starts recognizing the session 14 recording on her computer; pairs the helper the first time; enters a wrong and an expired code in the helper; manages paired devices; follows progress; recovers when the helper closes or is not running, the file is rejected, the server fails, there is no AI access, the code expires, or the helper is disconnected elsewhere.

| Status | GOST subclause | Observation |
| --- | --- | --- |
| PASS | 4.3.2, 4.6.4 | Each route says where the audio stays, how long it takes, and who pays, before the choice. |
| PASS | 4.4.3, 4.5.3 | Three named steps, progress, time left, and where the job runs. |
| PASS | 4.4.4 | The code field and the code box say what the code is and where it comes from. |
| PASS | 4.7.2 | An unavailable route stays visible with the reason and a fix; the other route remains. |
| PASS | 4.8.1, 4.8.8 | Format and size are checked before anything is uploaded. |
| PASS | 4.8.3, 4.5.9 | Every failure names its cause and the recovery: start the helper, new code, another file, retry, connect a key. |
| PASS | 4.3.5 | After one pairing, recognizing on this computer takes one click. |
| SPECIFIED | 4.4.3, 4.7.6 | Pairing and progress feedback, focus, and announcements: S-1, S-3, S-4. |
| SPECIFIED | 4.8.1, 4.8.10 | Code tolerance, confirmations, and retries: S-2, S-5, S-7. |
| SPECIFIED | 4.3.1 | Who sees the transcript: S-6. |

**Verdict: Accepted** for the scenarios above. No regressions: this is the first version of the screen. The behavior above is specified for the release.

## Open Findings

None for this screen. The Settings window, including Аккаунт › Ключ API, is screen 12 ([F-16](../../plans/open-findings.md)).

## Second iteration: recordings are files

[ADR 0038](../../decisions/0038-recordings-are-files-linked-from-template.md) replaces the start from the session's «Аудиозапись» property. The work was done locally under [ADR 0037](../../decisions/0037-local-design-sync-at-milestones.md).

- [Link](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-Link): the session body shows «Аудиозапись: Сессия 14 · аудиозапись (ещё не создана)», a dashed, unresolved link that the Sessions template added.
- [Start](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-Start): following the link opens «Создать аудиозапись «Сессия 14 · аудиозапись»». The dialog has the chosen audio file with «Выбрать другой аудиофайл», where to recognize, «Отмена» and «Создать и распознать». Every variant in [States](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-States) and [Pair](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-Pair) uses the same dialog. After pairing, the helper returns the GM with «Вернуться к созданию аудиозаписи».
- [Status](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Audio-Status) is the recording's file page. «Краткое содержание» is unavailable until the transcript is ready, and «Связанные страницы» is shown. The transcript appears «здесь», with no promise about the session page.
- Library rows are named after the files. «Голоса NPC · заготовки» shows that a recording with no session looks the same. The file library and home boards use the same names.

Independent review found two blocking issues, both fixed: Status lacked the header action and «Связанные страницы», and the dialog variants used «Начать распознавание» with no way to choose another file. Fixed minor findings: the pairing return label, and «184 МБ» now stays on one line. F-18 remains open for library names that wrap. The [shared sidebar pass](2026-12-01-kms-catalog-design-system.md#shared-control-borders-and-sidebar) closed F-19.

Dialogue acceptance on local renders:
- PASS: 4.3.4, 4.4.1, 4.4.5, 4.5.1, 4.5.7, 4.7.2, 4.8.1.
- SPECIFIED:
  - Following an unresolved link opens the create dialog with the name filled in from the link. Cancelling leaves the link unresolved.
  - After creation, the link resolves to the file, and the session appears in the file's «Связанные страницы».
  - Creating a file whose name is already taken asks whether to link to the existing file instead.

Verdict: **Accepted** on [screen-10](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-screen-10).

## Prototype acceptance

The approved desktop artboard sources are from `382f328`. The reviewed implementation is `b3a64b3`. The full matrix and final affected browser traces are in `test-results/e2e/` and `test-results/phase-6-final/`, respectively.

Phase 6 covers the Session placeholder and library upload entry points, the mock local helper, route and AI availability, cancellation, explicit server retry, local resume, and the transfer to the transcript. The approved local baseline includes `DS-Audio-Link`, `DS-Audio-Start`, `DS-Audio-Pair`, `DS-Audio-Status`, and `DS-Audio-States`. Compare the 1440 px `s10-local-route.png`, `s10-job-progress.png`, and `s10-transferring-transcript.png` captures with those artboards.

The independent review found that recognition skipped its final transfer state and that an uploaded audio extension could prevent reuse of a matching recording. The follow-up added the transfer step and normalizes the standalone filename for duplicate detection. The [browser matrix](../../prototype/acceptance-matrix.md) records S10-S1 through S10-S7 and S10-B1. The real installer, device detection, and on-device pairing (S10-B2) remain `SPECIFIED`.

For S10-S4, Firefox checks progress and return after leaving the route. The check that closes the recording tab and opens a replacement tab runs in Chromium. Firefox startup interrupted the same replacement-tab check during review, so that part remains `NOT_VERIFIED` under [F-44](../../plans/open-findings.md). Repeat it in development and production preview in Phase 8.

**Verdict: Accepted with the F-44 deferral.** The recording progress, retry, pairing, and reuse paths passed their browser checks. The prototype status is **Partial** until the Firefox replacement-tab check passes.

## Phase 8 recheck

The Firefox replacement-tab check now runs in both browsers as `S10-S4 @firefox processing is visible and continues after closing its tab`. The cause of F-44 was that Firefox pages opened by the browser rather than by another page start without a controlling mock worker, and the mock library reloads such pages. The prototype now registers a small worker wrapper that claims an uncontrolled page before the mock starts. The check passed 15 of 15 times on the development server and 10 of 10 on the production preview, and in three consecutive full runs with no retries. The [browser matrix](../../prototype/acceptance-matrix.md) records the result.

**Verdict: Accepted.** Audio Processing is Ready. [F-44](../../plans/open-findings.md) is closed.
