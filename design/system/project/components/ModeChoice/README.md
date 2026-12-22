# ModeChoice

ModeChoice picks where a recording is recognized: on this computer by the paired helper (the audio never reaches the server) or on the KMS server (needs AI access, US-53). Each option says what it means for privacy and where the audio stays. An unavailable option stays visible, disabled, with `reason` saying why and how to fix it, so the other route remains a clear choice. `action` holds a fix such as «Подключить помощник».

The same radio cards choose the template of a new workspace (screen 1): pass `legend` and options with their own icons and descriptions.

The recap presets (screen 11) use `layout="grid"` for short options side by side. `module` names the module that adds an option and shows a `ModuleBadge`.

Pass onChange with value for a controlled selection.
