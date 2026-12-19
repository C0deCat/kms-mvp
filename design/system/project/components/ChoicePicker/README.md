# ChoicePicker

A controlled searchable picker for single or multiple values. Supply unique labels and tones in display order, a value array and onChange. Set multiple to retain the list after a choice. Pass onDismiss to close after a single selection or Escape. The host provides the popover, placement and return focus.

Set canCreate to false to restrict the list. Use validate to explain invalid new labels. Optional onConfigure receives the full reordered or recolored list. Omit it to hide management controls. Resolve callbacks after persistence and reject failed writes to retain the editor.

Arrow keys navigate matches. Enter selects or creates. Backspace removes the last value from an empty query. Drag a grip or focus it and use Up or Down. The option menu also offers moves and named colors.
