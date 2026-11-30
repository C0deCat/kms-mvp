# 0020. Refine Home Edit Mode and Define Widget States

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The `$impeccable` critique of round 2 found five problems on the home, tracked as F-10 to F-14 in the [open findings](../plans/open-findings.md). Edit mode showed less content than the home, widgets had no states beyond the happy path, each widget toolbar had seven icon-only controls, removal had no undo, and one concept had three names. The user asked to fix all five and chose “главная по умолчанию” as the term.

## Decision

- **Term.** The layout that new members start from is “главная по умолчанию”. The edit mode buttons are “Установить как главную по умолчанию” and “Вернуть главную по умолчанию”. The line above the widgets says only that the home is personal: “Ваша главная: её видите только вы.” This renames the reset button from [ADR 0016](0016-default-home-and-reset.md).
- **Faithful edit mode.** Widgets keep the content they show on the home. Edit mode adds a control strip above each widget and makes the content inert.
- **Compact widget toolbar.** The strip shows a drag handle, the widget type with its current width, an actions menu, and a remove button. The menu holds the width choice, Move up, Move down, and Widget options. Each toolbar is one tab stop with arrow keys moving between its buttons. The drag handle also works from the keyboard with Space and the arrow keys.
- **Undo after removal.** Removing a widget announces the removal in the status line with a “Вернуть” button that restores the widget with its title and settings.
- **Widget states.** Every widget type has empty, loading, and error states. A widget whose source was deleted offers to choose another source or remove the widget. A widget whose source the member can no longer access shows a placeholder that does not name the source. Pinned links the member cannot open are hidden, with a line that says how many are hidden. An empty home offers to add a widget or to return to the default home.

## Consequences

- The round 2 edit mode and reset dialog artboards follow this decision, and a widget states artboard shows the states. F-10 to F-14 are closed.
- The [glossary](../design/glossary.md) lists the default home term, and the validator rejects the old wording on current canvas pages.
- The [Workspace Home](../product/overview.md#workspace-home) section describes edit mode, undo, and the states.
