# Claude Design Style Exploration

## Scenario and Baseline

A game master in an existing campaign opens the campaign workspace to search for a rule or NPC during play, check the next session, and reach recent material. The screen is the Campaign Workspace from the [screen map](../screens.md). Work moved from Figma to the [KMS MVP canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri). By the user's decision, round 1 starts from three new directions and does not build on the Figma directions A, B, or C. The earlier [direction C refinement](2026-11-28-campaign-search-refinement.md) remains in the Figma archive for reference. No design system is installed yet. One will be created from the chosen style.

Each direction uses the same Russian copy, fictional campaign, navigation, recent materials, session plan, and linked database view. Campaign content, names, and page numbers are illustrative. The linked view “NPC сессии 14” applies the [record database model](../../product/overview.md#record-databases): a saved filter chip, a sort, the split New button with templates, typed property headers, relation chips, a select, a person, an edited time, and a count footer.

## Round 1

[Round 1 page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-round-1)

| Direction | Idea | Organization | Signature move |
| --- | --- | --- | --- |
| [A. Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Main) | A library card catalog on warm card stock with an Oxford Navy shell. Source Serif 4 headings, IBM Plex Sans UI, IBM Plex Mono references. | Navy sidebar with the page tree, databases, boards, and materials. Search heading, recent materials beside the next session, and the linked view below. | Each material carries a call number such as “PHB 2024 с. 361” or “NPC 017”, separated by a Crimson Carrot rule like a catalog card. |
| [B. Reference](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round1-B) | An encyclopedic dictionary on white with black ink and rubricated red. Onest as a single family. | Black top bar with section tabs and a light contents column. A ruled search band, then dense two-column entries. | Recent material reads as dictionary entries: a bold headword, a small-caps type label, a short gloss, and a “см.” cross-reference. Relations in the table use the same arrow references. |
| [C. Run-through](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round1-C) | A stage manager's cue book in a dark theme for evening play. Commissioner as a single family, with Amber Flame as the cue light. | Labeled icon rail with a page and database panel. Search, then the running session, then the linked view beside recent material. | Session scenes form a cue rail. The current scene is lit amber, and the materials attached to it sit one click away. |

C shows Session 14 in progress, while A and B show it before the game. The difference is intentional: C demonstrates the play scene its dark theme is designed for.

Every direction uses real buttons, links, inputs, and labels. The campaign switcher is part of the search heading. The search field has a label and a Ctrl K hint. Table headers show property type icons. Tested text pairs reach at least 4.5:1, for example #5A5F6B on #F6F2EA at 5.73:1 in A, #C2400C on #FFFFFF at 5.21:1 in B, and #9FB2C8 on #10223A at 7.38:1 in C. The C search field border, #5A7DA6 on #10223A, reaches 3.75:1.

The `$impeccable` launcher was not run because its first run downloads a binary. The directions follow the skill's manual derivation and the Operate mode rules: the world contributes type, palette, density, and one signature move, while layout and controls stay standard.

## Feedback and Decisions

The user prefers direction A stylistically. Review of A raised product questions that changed the model before round 2:

- KMS is a general-purpose core extended by modules, and the TTRPG module ships with the first release. Sessions become a database template from that module, and rules become a folder and page section created by its workspace template. See [Core and Modules](../../product/overview.md#core-and-modules).
- An audio recording owns its transcript. A recap is generated as a draft summary and saved as a separate page. Summary instructions are deferred to [US-58](../../product/user-stories.md#us-58). See [Audio Recordings, Transcripts, and Summaries](../../product/overview.md#audio-recordings-transcripts-and-summaries).
- Settings form one window with Account, KMS, and Workspace sections, and modules add their own sections. The word “campaign” leaves the core interface. See [Settings](../../product/overview.md#settings).
- Users can comment on PDF fragments and reference them from pages, and both surface in search. A house rule is a page with a Replaces reference. See [PDF Fragments](../../product/overview.md#pdf-fragments) and [US-56](../../product/user-stories.md#us-56).
- The area under search is a personal, customizable home with widgets, and new members start from the workspace default. See [Workspace Home](../../product/overview.md#workspace-home) and [US-57](../../product/user-stories.md#us-57).
- The scope chips under the home search field go away. Type filters belong on the search results screen.

Round 2 will apply these decisions in style A after the additional MVP requirements from the architecture draft are reviewed.

## Round 2

[Round 2 page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-round-2)

A game master opens the workspace home before Session 14 to search, check the next session, and reach recent and pinned material, then adjusts the home and opens account settings. The baseline is [direction A](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Main), chosen in [ADR 0013](../../decisions/0013-style-direction-a.md). Round 2 keeps its type, palette, call numbers, Crimson Carrot rule, and fictional data, and applies [ADR 0005](../../decisions/0005-core-and-modules.md) to [ADR 0009](../../decisions/0009-personal-workspace-home.md). The `round-1` page is unchanged.

| Artboard | State | What it shows |
| --- | --- | --- |
| [Главная](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round2-Home) | Normal | The search heading with the workspace switcher, the search field, and the personal home: First record and Recent materials at half width, the NPC database view at full width, then Page preview and Pinned links at half width. |
| [Главная · настройка](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round2-Edit) | Edit mode | The “Настройка главной” bar with “Установить как главную по умолчанию”, “Вернуть главную по умолчанию”, and “Готово”. Widgets keep their home content under a control strip: drag handle, type and width, actions menu, and remove. The actions menu of the NPC widget is open. The status line reports a removed widget with “Вернуть”, and the “Добавить виджет” panel lists the five widget types. Revised after the critique. |
| [Главная · меню аккаунта](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round2-Menu) | Avatar menu open | The account menu over the home with the member's name and email, “Аккаунт”, “Настройки KMS”, and “Выйти”. Focus is on the first item. |
| [Главная · подтверждение сброса](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round2-Reset) | Reset dialog | The modal confirmation over edit mode after “Вернуть главную по умолчанию”: what is replaced, that it cannot be undone, and “Отмена” with focus next to “Вернуть главную”. Added after the round 2 feedback. |
| [Главная · состояния виджетов](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round2-States) | Widget states | No upcoming session, an empty view, a deleted source, a source without access, empty recent materials, a hidden pinned link, loading, a loading error, and an empty home. Added after the critique. |

### Decisions Applied

- **Core wording ([ADR 0005](../../decisions/0005-core-and-modules.md)).** The heading reads “Поиск в пространстве «Пепел Вейрмута»”, the switcher says “Сменить пространство”, and the sidebar landmark is “Навигация по пространству”. Domain words stay in content only, such as the page “Хроника кампании”. The validator's glossary check covers the `round-2` page.
- **Search ([ADR 0007](../../decisions/0007-pdf-fragments-and-house-rules.md)).** The search field sits directly under the heading. The scope chips are gone, and the placeholder names what search covers: pages, database records, files, and PDF fragments.
- **Sidebar ([ADR 0005](../../decisions/0005-core-and-modules.md)).** Home, then the core sections Страницы, Базы, Доски, and Файлы. Сессии is the first database, next to NPC, Локации, Фракции, and Квесты. The TTRPG template contributes the Правила page with Домашние правила, and the Правила and Аудиозаписи folders in Файлы.
- **Settings entry points ([ADR 0008](../../decisions/0008-settings-window.md)).** “Настройки” at the bottom of the sidebar opens the workspace settings. Its accessible name is “Настройки пространства”. The avatar button opens the menu, whose “Аккаунт” and “Настройки KMS” items open the settings window at those sections.
- **Personal home ([ADR 0009](../../decisions/0009-personal-workspace-home.md)).** A line above the widgets says the home is the member's own and based on the workspace default. Each widget shows its title and, beneath it, its type and source. “Ближайшая сессия” is a First record widget over the Sessions database, filtered to upcoming sessions and sorted by date, with properties and the “Открыть сессию” and “Ширма мастера” actions. The NPC view of Session 14 keeps the round 1 record database model. Recent materials includes an audio recording with its transcript and a house rule page that replaces a PHB passage ([ADR 0006](../../decisions/0006-recordings-transcripts-summaries.md), [ADR 0007](../../decisions/0007-pdf-fragments-and-house-rules.md)).
- **Edit mode ([US-57](../../product/user-stories.md#us-57)).** “Настроить” enters edit mode and “Готово” leaves it. Changes save immediately and stay personal. Move buttons offer a keyboard alternative to dragging. They are disabled at the ends of the list, and a status line announces each move.

### Contrast Evidence

All text pairs were computed with the WCAG 2.1 relative luminance formula.

| Foreground | Background | Use | Ratio |
| --- | --- | --- | --- |
| #1E2430 | #FFFDF8 | Widget body text | 15.30:1 |
| #5A5F6B | #F6F2EA | Secondary text on the ground | 5.73:1 |
| #5A5F6B | #FFFDF8 | Widget type and source lines | 6.29:1 |
| #5A5F6B | #EEF2F8 | “Ширина” in the edit toolbar, menu hints on focus | 5.69:1 |
| #1E2430 | #E4EAF3 | Edit mode bar text | 12.86:1 |
| #0D2C54 | #E4EAF3 | “Запланирована” status, edit mode bar heading | 11.53:1 |
| #A9BCD6 | #0D2C54 | Sidebar group labels and counts | 7.21:1 |
| #E8EEF6 | #0D2C54 | Sidebar items | 11.95:1 |
| #FFFFFF | #1B4275 | Current sidebar item, open avatar button | 10.08:1 |
| #9A2E08 | #FDE1D6 | “Враждебна” select | 6.11:1 |
| #3A5600 | #E7F2CC | “Союзник” select | 7.16:1 |
| #F6511D | #F6F2EA | Crimson Carrot rule and switcher underline, non-text | 3.08:1 |

Disabled move buttons are exempt from the contrast requirement.

### Not Verified

- The render was not checked while the round was built, at the user's request. The user reviews the visuals.
- While building, the `$impeccable` launcher was not run, because its first run downloads its engine. Only the skill's craft floor and the first part of its Operate mode guide were applied. The user later approved the download, and the critique below was run.
- Creating and switching workspaces and the empty home are not drawn yet. They stay in the States column of the [screen map](../screens.md#design-status).

### Round 2 Feedback

The user confirmed style A after reviewing round 2. The decision is recorded in [ADR 0015](../../decisions/0015-confirm-style-a.md). The open design questions were tracked as findings F-07 to F-09 in the [open findings](../../plans/open-findings.md). The user then decided all three:

- **F-07** ([ADR 0017](../../decisions/0017-widget-header.md)). After asking what it referred to (the widget header, not the widget options), the user accepted the title over a type and source line and made the title optional. Without a title, the type is the heading, as in the Recent materials widget.
- **F-08** ([ADR 0016](../../decisions/0016-default-home-and-reset.md)). “Вернуть главную пространства” opens a modal confirmation dialog. It is on the [reset dialog artboard](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round2-Reset). The destructive button uses white on #9A2E08, 7.59:1.
- **F-09** ([ADR 0016](../../decisions/0016-default-home-and-reset.md)). Members with permission see “Установить как главную по умолчанию” to the left of “Вернуть главную пространства” in [edit mode](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round2-Edit).

### Impeccable Critique

`$impeccable critique` reviewed the four round 2 artboards after the user approved the engine download. Both assessments ran in one session rather than in two independent agents, so the run is marked degraded. The artboards were viewed on the published canvas at its 62% zoom, not at full size. There is no PRODUCT.md or DESIGN.md, so the review used the artboards and the repository documents.

- **Score.** 27 of 40, Acceptable. Error recovery scored 1 because no widget has an error, empty, or no-access state. Help scored 2. The other heuristics scored 3.
- **Strengths.** The search heading with the workspace switcher, the call-number column, and the accessibility basics in the markup.
- **Priority issues.** P1: edit mode shows less content than view mode, so it is not a faithful preview. P1: widgets have no empty, error, or no-access states. P2: each widget toolbar has seven icon-only controls, 35 in edit mode. P2: removing a widget has no undo. P2: “главная пространства”, “главная по умолчанию”, and “Основа — главная пространства” name one concept. They are findings F-10 to F-14 in the [open findings](../../plans/open-findings.md).
- **Detector.** `impeccable detect` reported 9 warnings in 4 files. All are false positives or follow the brief: the cream ground confirmed in ADR 0015, the divider of the split “Новая” button, and the offset shadows of the account menu and the reset dialog.

The full report is saved locally in `.impeccable/critique/`, which Git ignores.

### Critique Fixes

The user asked to fix F-10 to F-14 and chose “главная по умолчанию” as the term. The fixes are recorded in [ADR 0020](../../decisions/0020-home-edit-mode-and-widget-states.md).

- **F-10.** [Edit mode](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round2-Edit) is generated from the home artboard, so every widget keeps its home content. The content is inert, and the controls sit in a strip above it.
- **F-11.** The [widget states artboard](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round2-States) shows the empty, no-access, deleted-source, loading, and error states and the empty home. The no-access placeholder does not name the source.
- **F-12.** Each toolbar has three buttons instead of seven: drag handle, actions menu, and remove, with the type and width as text. Width, Move up, Move down, and Widget options moved into the menu. Each toolbar is one tab stop.
- **F-13.** The status line says “Виджет «Хроника кампании» убран.” with a “Вернуть” button. The remaining half-width widget keeps its width.
- **F-14.** The buttons, the reset dialog, and the line above the widgets use the new term. The glossary rejects the old wording on current canvas pages.

New text pairs: #33415A on #EEF2F8 for the toolbar width text at 9.14:1, and #0D2C54 on #D5DEEB for the open actions button at 10.28:1.

## Verdict

Not applicable. Rounds 1 and 2 are user-led style comparisons. Dialogue acceptance starts once the chosen style has an interactive prototype, as described in the [design workflow](../design-workflow.md).
