# ChatPanel

ChatPanel is the board chat in a side panel (ADR 0049). Everyone who can open the board reads and writes it; `private` and `audience` say who that is. Passing `dice` adds the TTRPG extension and the «Все сообщения» / «Только броски» filter, which is the roll log. Without it the chat is plain. `readOnly` replaces the message field with a note.
