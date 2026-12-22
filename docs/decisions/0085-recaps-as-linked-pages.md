# 0085. Recaps are created from instructions and linked to the recording

- **Status:** Accepted
- **Date:** 2026-12-22

## Context

[ADR 0006](0006-recordings-transcripts-summaries.md) lets a recording have several summaries, each saved from a reviewed draft. It defers instructions to [US-58](../product/user-stories.md#us-58), after the MVP. The prototype allows only one summary: «Краткое содержание» becomes unavailable once a recap is saved (F-64). The recording page also shows a «Рекап сохранён» notice and «Обновите вручную», and lists the linked pages below a transcript that can run for hours.

The GM needs different recaps for themselves and for the players. The user reviewed the prototype on 2026-12-22 and decided the following.

## Decision

- **Settings before generation.** «Краткое содержание» opens a settings page. It has a preset, editable instructions, the page title, the parent page and who can read the result.
- **Presets.** The core has one neutral preset. A module can contribute more. The TTRPG module adds «Рекап мастера» and «Рекап игрока». Members cannot save presets for now.
- **Preset list.** One line shows the chosen preset. Its list has descriptions, groups by source and a search from eight options, so any number of module presets fits.
- **«Свои инструкции».** This option is pinned above the presets and lasts for one run. Editing a preset switches to it and keeps the text and the caret. Choosing it by hand shows the member's own text from this visit, or an empty field if there is none. Leaving it with text shows «Ваши правки заменены инструкциями «…»» with «Вернуть мой текст», which restores both the text and the choice. It cannot run empty.
- **No draft step.** The result is saved as an ordinary page as soon as it is ready, and is edited there. This replaces the draft review in ADR 0006.
- **Private first.** «Кто может читать» starts at «Только вы» for every preset, because nobody has reviewed the text yet. Opening the page to members is deliberate, and a warning says they will see the text first.
- **Core wording.** The settings, access, warnings, progress and messages belong to the core and use its terms with or without a module ([ADR 0005](0005-core-and-modules.md)): «Участники», «Краткое содержание». Words such as «игроки», «мастер» and «рекап» appear only in module presets and in the pages made from them.
- **Background work.** The recording shows the current generating block, and the member can continue working anywhere in KMS. When the page is saved, a message appears on whichever KMS page they are on: «Краткое содержание записи <file name> сохранено · Открыть».
- **Several recaps, one at a time.** A recording can have any number of recaps. While one is being generated, the action is unavailable for that recording and says why. Other recordings are not affected.
- **Linked pages.** Each recap appears in «Связанные страницы», which sits above the transcript. The «Рекап сохранён» notice is removed.
- **«Обновите вручную».** This is ordinary recap content: headings that link to the pages the recap may concern. The «Рекап мастера» instructions ask for it. The recording page no longer shows it.

## Alternatives

- A dialog for instructions, as US-58 proposed. Replaced by a page at the user's request.
- Always private, or an audience set by the preset. Rejected: the first always costs an extra step, and the second can show players an unreviewed text.
- Preset cards side by side, drafted first. Rejected because they do not scale. A list beside the instructions needs a separate phone layout, and a native select shows no descriptions.
- Remembering edited instructions for the workspace. Rejected for now, because it amounts to user presets.
- A title written by AI. Rejected because it is unknown in advance and can reveal a secret in the page tree.

## Consequences

- US-58 moves into the MVP without user-created presets. US-24, the product overview, the MVP validation and the glossary change with the design.
- S11-B4 and S11-B6 describe the draft and are replaced. `RecapDraft` is no longer used on screen 11.
- The catalog needs a pop-up message component.
- Duplicating a whole page is a separate later task. Until then the GM makes a second recap from other instructions or restricts blocks for some members.
