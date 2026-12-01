# ConfirmDialog

ConfirmDialog asks before an action that cannot be undone, over a scrim.

The title is the question (“Вернуть главную по умолчанию?”), the description says what is lost, the confirm label repeats the verb. Focus starts on “Отмена”. The dialog is centered over the scrim; `placement="top"` opens it 240px from the top, near a trigger at the top of a long page. `tone="danger"` for destructive confirms. Pass `contained` to keep the scrim inside a positioned parent, as on a canvas artboard.

In the product the dialog is modal (`aria-modal="true"`). On a Design canvas artboard pass `modal={false}`: the canvas leaves `[role="dialog"][aria-modal="true"]` overlays out of its renders, so a modal dialog shows as an empty scrim there.
