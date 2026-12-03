# Attachment

Attachment is a file block: icon, name, and size or pages, with «Открыть». `state='uploading'` shows a progress bar and percentage; `state='error'` names the cause and offers «Повторить» and «Убрать». A failed upload never removes the rest of the page. In the application, connect the retry and remove actions through the optional `onRetry` and `onRemove` callbacks.
