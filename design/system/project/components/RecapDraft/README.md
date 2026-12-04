# RecapDraft

RecapDraft is the AI draft of a session recap. The text stays editable until saved. The GM chooses the parent page (the session by default in TTRPG workspaces) and who can read the page; the hint says that the recording and transcript keep their own access. Actions: «Сохранить как страницу», «К транскрипту» (the draft is kept), and «Удалить черновик».

Phone boards may link the save, back, and delete actions to their corresponding artboard states. `saveByParent` maps a destination choice to its saved state and keeps save unavailable until the user selects a mapped destination.

Live drafts can control text, destination and audience, and handle save, back and delete.
