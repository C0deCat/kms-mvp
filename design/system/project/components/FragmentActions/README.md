# FragmentActions

FragmentActions is the side panel for a selected text fragment or scan region: «Изменить границы» (regions only), «Комментировать», and «Копировать ссылку на фрагмент». `copied` confirms the copy only after it succeeded and says what pasting does. `composing` hides the actions while a comment is being written; pass the form as children, with «Отмена» next to «Сохранить комментарий». In region mode a hint names the keyboard path: arrows move the corner, Enter anchors it, Escape cancels. Below, «Комментарии к фрагменту» lists the comments this member can see, each with its audience.

Phone artboards can link to the comment, copied reference, and region adjustment states. regionHint can explain the touch gesture while the default hint describes the keyboard controls.
