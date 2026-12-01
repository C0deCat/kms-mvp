# TranscriptTable

TranscriptTable lists transcript lines with time, speaker and text. With `seek` the time is a button that plays from that line; without audio it is plain text. «Исправить» opens the line in place (`editing`); a failed save keeps the text in the field, shows the error as an alert, and offers «Повторить сохранение» and «Отменить». `found` marks the line a search opened; `current` marks the line at the player's position. While a line is open for correction, the other lines' «Исправить» is disabled, so only one correction is pending at a time.
