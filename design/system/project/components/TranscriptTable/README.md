# TranscriptTable

TranscriptTable lists transcript lines with time, speaker and text. With `seek` the time is a button that plays from that line; without audio it is plain text. «Исправить» opens the line in place (`editing`); a failed save keeps the text in the field, shows the error as an alert, and offers «Повторить сохранение» and «Отменить». `found` marks the line a search opened; `current` marks the line at the player's position. While a line is open for correction, the other lines' «Исправить» is disabled, so only one correction is pending at a time.

With layout="phone", each line puts its speaker, timecode, and optional seek and correction actions above the text. The correction field and its actions use the full line width. Individual rows can link to phone seek and edit states.

Desktop transcripts can supply seek, edit, change, save and cancel callbacks. The editing state can disable actions while a save is in flight.
