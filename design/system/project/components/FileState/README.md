# FileState

FileState tells whether a file's text can be found by search: recognized text from OCR, a PDF's own text layer, a transcript for audio, or why there is none yet. Every state pairs an icon with words, never color alone. States: `done`, `textLayer`, `progress` (with `progress`), `queued`, `error`, `none`; for audio `transcribed`, `transcribing`, `waiting` (the paired helper is offline), `notStarted`, `audioError`. `text` overrides the words, for example «Транскрипт · аудио на ПК Вики».
