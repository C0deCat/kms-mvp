# PresetPicker

PresetPicker chooses a preset, such as recap instructions on screen 11 ([ADR 0085](../../../../../docs/decisions/0085-recaps-as-linked-pages.md)). It takes one line at any number of presets: the trigger shows the chosen title and description, and the list opens below it.

Each option has a `title`, a `description` and a `group`. Options without a group are pinned at the top and stay visible while searching, such as «Свои инструкции». Set `module` on options that a module adds, so their group gets the module mark. A search over titles and descriptions appears from eight options.

Pass `onChange` with `value` for a controlled selection. The host fills the instructions and switches to the custom option when they are edited. `open` shows the list on artboards.

On a phone, give the trigger `openHref` or `onOpen` and put the same picker with `layout="sheet"` in a flush `BottomSheet`. The sheet closes and returns focus. Options can carry an `href` on artboards.

Arrow keys move, Enter selects, and Escape closes and returns focus to the trigger.
