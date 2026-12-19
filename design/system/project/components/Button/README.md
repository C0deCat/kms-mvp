# Button

Button is the one control for actions: primary, secondary, danger, text and ghost (icon-only) variants.

One primary per area (“Найти”, “Открыть сессию”, “Готово”). Secondary for the other actions in the same row. Danger only inside a confirmation dialog. Text for an inline action in a status line (“Вернуть”). Ghost for icon-only toolbar buttons, always with `ariaLabel`; `tone="danger"` turns its hover red for remove buttons. Pass `href` to render a link that looks like a button. `target="_blank"` opens it in a new tab with an isolated opener. Include the new-tab behavior in the action label. Labels are verbs in Russian sentence case.

`hint` adds a short explanation that shows below the button on hover and focus and is linked with `aria-describedby`. It stays while the pointer is on it, and Escape hides it (WCAG 1.4.13). Use it for conditions and consequences instead of a caption next to the button. `unavailable` keeps the button focusable with `aria-disabled`, so its hint can say why the action is unavailable. `hintOpen` shows the hint on artboards.

The button accepts a React ref for focus restoration. Escape dismisses its tooltip until the next pointer entry or focus.

`pressed` renders `aria-pressed` for a toggle, such as the widget grip move mode.
