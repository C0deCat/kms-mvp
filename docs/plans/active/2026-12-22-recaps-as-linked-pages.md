# Recaps from instructions

## Task and Acceptance

The GM turns one session recording into several recaps for different readers by choosing or editing instructions, and keeps working in KMS while each is prepared ([ADR 0085](../../decisions/0085-recaps-as-linked-pages.md)).

In scope: [screen 11](../../design/screens.md) on desktop and phone boards, then the desktop prototype. Builds on the accepted third iteration in the [transcript and recap record](../../design/iterations/2026-12-01-transcript-recap.md) and the prototype at `fd2ee0d`.

**Status: agreed** with the user on 2026-12-22. The prototype tests carry the registry IDs added from this record, S11-B9 to S11-B15.

| ID | Criterion | Source | Verification |
| --- | --- | --- | --- |
| RC-1 | «Краткое содержание» opens a settings page for this recording. Leaving it starts nothing and returns to the recording with focus on the action. | User; GOST 4.5.8, 4.7.2 | Settings board, Playwright test |
| RC-2 | Without the TTRPG module the page offers one neutral core preset, with no campaign wording. With the module it also offers «Рекап мастера» and «Рекап игрока», marked as coming from the module. | User; [ADR 0005](../../decisions/0005-core-and-modules.md); GOST 4.5.1 | Boards for both workspaces, Playwright test in a TTRPG and a blank workspace |
| RC-3 | Choosing a preset fills the instructions. Editing them switches to «Свои инструкции» and keeps the text and the caret. The edit applies to this run only, and the preset keeps its original text. | User; GOST 4.7.7 | Boards, Playwright test with two runs |
| RC-4 | Switching from «Свои инструкции» with text to a preset shows «Ваши правки заменены инструкциями «…»». «Вернуть мой текст» restores the text and the choice. With an empty field there is no message. | User; GOST 4.7.4, 4.8.10 | Board and Playwright test |
| RC-5 | The title is filled from the preset and the session, for example «Рекап мастера · Сессия 14», and can be edited. A taken title gets a number. An empty title is explained before the run. | User; GOST 4.3.4, 4.8.1 | Playwright test with two runs of one preset |
| RC-6 | The parent page defaults to the page that links to the recording. With no such page, the GM chooses one before the run. | S11-B4, [overview](../../product/overview.md#audio-recordings-transcripts-and-summaries); GOST 4.3.4 | Board and Playwright test |
| RC-7 | «Кто может читать» starts at «Только вы» for every preset. Choosing members warns that they will see the text before the author has read it. | User; GOST 4.3.4, 4.8.10 | Board and Playwright test as owner and player |
| RC-8 | After the run starts, the recording shows the current generating block with an indeterminate bar and «Отменить». The player, search and corrections keep working. | User; S11-B8; GOST 4.4.3 | Generating board, `S11-B8` test |
| RC-9 | The block says the recap uses the transcript as it was at the start. Corrections made later are saved but not included. | Current prototype behavior; GOST 4.4.1 | Copy on the board, Playwright test that corrects a line during the run |
| RC-10 | While a recap is generated, the action is unavailable for that recording and its hint says why. It works for another recording. Afterwards it is available again. | User; S11-B7; F-64; GOST 4.4.3 | Playwright test with two recordings |
| RC-11 | Leaving the recording or reloading KMS does not stop the run. | User; GOST 4.7.3 | Playwright test that navigates and reloads |
| RC-12 | When the page is saved, «Краткое содержание записи <file name> сохранено · Открыть» appears on whichever KMS page the GM is on. «Открыть» leads to the new page. Only the member who started the run sees it. | User; GOST 4.3.1, 4.5.2 | Board, Playwright test from another page and as a second member |
| RC-13 | The message is announced politely, does not take focus or cover the page's actions, stays while hovered or focused, and can be closed. It stays at least 10 s. | GOST 4.7.1, 4.7.6; the 10 s of S11-B6 | Playwright test by keyboard, axe |
| RC-14 | There is no draft step. The result is an ordinary editable page with the chosen title, parent and audience, and a link to its recording. | User; S11-B5 | Recap board, Playwright test |
| RC-15 | The recording lists every recap in «Связанные страницы» above the transcript, with who can read it. It shows neither «Рекап сохранён» nor «Обновите вручную». | User; [ADR 0006](../../decisions/0006-recordings-transcripts-summaries.md) | Recording boards, B-24-01 without `fixme` |
| RC-16 | The «Рекап мастера» instructions ask for «Обновите вручную»: ordinary headings that link to existing pages, each with what to update. «Рекап игрока» and the core preset do not ask for it. Nothing is updated automatically. | User; [US-26](../../product/user-stories.md#us-26) | Recap board, Playwright test of both presets |
| RC-17 | A player never gets the transcript, the recording link or the title of a page they cannot open through a recap. | S11-B5, S03-S6; GOST 4.3.4 | Playwright test comparing API responses for owner and player |
| RC-18 | «Отменить» creates no page, keeps the transcript and returns focus to the action. | S11-B6; GOST 4.7.4 | `S11-B6` test, rewritten |
| RC-19 | An AI or saving failure is reported on the recording and by a message elsewhere, with the cause. «Повторить» reuses the settings and never creates a second page. | S11-B3, S11-B4; GOST 4.8.3, 4.8.9 | Retry board, Playwright test with both failures |
| RC-20 | Without AI access the action is unavailable and leads to the AI settings. Returning keeps the recording and its corrections. | S11-B3, S11-B7, S12-B12 | Existing tests |
| RC-21 | A transcript made on this computer, without server audio, supports the same flow. | S11-B1, MVP-8 | Playwright test on the local route |
| RC-23 | «Свои инструкции» is pinned first in the list. Choosing it by hand shows the member's own text from this visit, or an empty field if there is none. | User | Board and Playwright test |
| RC-24 | Running «Свои инструкции» with an empty field is stopped with a request to write instructions or choose a preset. | User; GOST 4.8.1 | Errors board, Playwright test |
| RC-25 | The preset list shows titles, descriptions and groups by source, and has a search from eight options. It works by keyboard and returns focus. | User; GOST 4.4.2, 4.7.6 | Boards with few and many presets, `ui` tests |
| RC-26 | The title follows the preset until the member edits it. The automatic switch to «Свои инструкции» keeps it. | User; GOST 4.3.4 | Playwright test |
| RC-27 | Core parts of the flow (settings, access, warnings, progress, messages, linked pages) use the same neutral wording with and without the TTRPG module. Module words appear only in module presets and the pages made from them. | User; [ADR 0005](../../decisions/0005-core-and-modules.md), [glossary](../../design/glossary.md) | Board inspection, Playwright test comparing both workspaces |
| RC-22 | The phone offers the same settings, progress and message with 44 px targets. | [ADR 0053](../../decisions/0053-phone-layout-scope.md) | Phone boards, `test:design` |

**Regressions:** S11-B1, S11-B2, S11-B5, S11-B7, S11-B8, S10-B items that lead to the recap, MVP-8, MVP-10, MVP-14 and B-26-01 pass, with their steps updated where the draft is gone.

**GOST coverage.** Also applicable to every row: 4.3.2, 4.3.5, 4.4.2, 4.4.5, 4.5.6, 4.5.7, 4.5.9, 4.6.4, 4.6.7, 4.8.2 and 4.8.8, checked in the dialogue review of the boards. Checked as unchanged: 4.3.7, 4.4.4, 4.5.4, 4.5.5, 4.7.8. RC-3 also covers 4.9.6. Not applicable: 4.3.3, 4.3.6 and 4.4.6 (no new formats or units); 4.5.3 (the block already states the usual duration); 4.6.1 to 4.6.3, 4.6.5 and 4.6.6 (no new concepts beyond the preset); 4.7.5 (one preset list, covered by RC-25); 4.8.4 to 4.8.7 (no automatic or deferred corrections); the rest of 4.9 (no personalization).

Constraints: design first, components before boards, copy by the [glossary](../../design/glossary.md), which forbids «Создать рекап». The core wording is «Краткое содержание», and «рекап» appears only in module presets and content. An independent review is required, because the flow and permissions change.

Out of scope: creating, saving or sharing presets, duplicating a whole page, several runs at once for one recording, a history of past messages, a real AI provider (C-24-01) and the phone prototype.

Open questions: none. The user confirmed the assumptions behind RC-4, RC-9, RC-13 and RC-19.

## Progress

- 2026-12-22. Drafted desktop boards with the linked pages above the transcript, the recap page and `DS-Transcript-Recaps`. They predate the settings page.
- 2026-12-22. Collected the requirements and agreed this record with the user.
- 2026-12-22. Built the `Toast` component and 9 new or rebuilt desktop boards. See the [fourth iteration](../../design/iterations/2026-12-01-transcript-recap.md#fourth-iteration-recaps-from-instructions).
- 2026-12-22. Replaced the preset cards with the `PresetPicker` component and added four settings boards.
- 2026-12-22. Rebuilt the phone boards without the draft step, with the preset list in a sheet.
- 2026-12-22. Closed the independent review findings, updated the product documents and accepted the boards.
- 2026-12-22. Built the flow in the desktop prototype with S11-B9 to S11-B15 and B-24-01, and closed F-64. See the [prototype acceptance](../../design/iterations/2026-12-01-transcript-recap.md#prototype-acceptance-of-the-fourth-iteration).

## Current State

Branch `main`. Latest verified commit `592456d`; the prototype is verified by the runs in its acceptance record. The desktop and phone boards are [accepted](../../design/iterations/2026-12-01-transcript-recap.md#dialogue-acceptance). The desktop prototype follows them, with F-66 and F-67 open. Claude Design sync is pending until the milestone ends.

## Decision Log

- 2026-12-22. The user asked for several recaps per recording, linked pages above the transcript and «Обновите вручную» on the recap page.
- 2026-12-22. The user removed the draft step and added the settings page, module presets and the message.
- 2026-12-22. The user chose: private by default with a choice, «Обновите вручную» only in the GM preset, page duplication later, instruction edits for one run, one core preset, a prefilled title field, and one run at a time ([ADR 0085](../../decisions/0085-recaps-as-linked-pages.md)).
- 2026-12-22. US-58 describes a dialog. The user's later request for a page takes precedence.
- 2026-12-22. Scope change by the user after seeing the boards: a preset list instead of cards, and «Свои инструкции». Changed RC-3 and RC-4, added RC-23 to RC-26. Empty instructions no longer run, because the core preset covers the neutral summary.
- 2026-12-22. Missed obligation, found by the user: the access option and warning said «Игроки», against ADR 0005. Added RC-27 and corrected RC-7 and the desktop boards. The phone boards followed, and the phrases joined the Avoid column of the glossary. `recording.tsx` changes with the prototype. Other screens are F-65.

## Next Step

Decide how a summary is saved in a workspace without pages (F-67), let a heading hold a link (F-66), then tidy the docs and sync the milestone.
