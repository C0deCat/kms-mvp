# WidgetActionsMenu

In the desktop prototype, pass `onWidth` and `onMove` for an interactive menu with arrow-key navigation. The options entry stays unavailable until widgets have settings. The current width receives focus when the menu opens.

WidgetActionsMenu holds the width choice, the moves and the widget options of one widget in edit mode.

Widget renders it when `menuOpen` is set. Move up is disabled on the first widget (`first`), Move down on the last (`last`).
