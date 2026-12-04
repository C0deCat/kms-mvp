# UploadQueue

UploadQueue is the panel of current uploads, anchored at the bottom right of the file library. Each row announces its state politely; a failed row names the cause and the recovery and keeps «Убрать». The panel stays until the user hides it, so a failure is not missed.

closeHref can return a phone upload queue to its underlying library when the user hides the queue.

Live queues can handle dismissal and per-item recovery with onClose and onItemAction.
