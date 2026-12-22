# Toast

Toast reports the result of background work on whichever page the member is on, for example a recap saved while they edit another page ([ADR 0085](../../../../../docs/decisions/0085-recaps-as-linked-pages.md)). Use `StatusLine` for the result of an action on the current page and `Notice` for a condition that lasts.

The text names the object and what happened. `actionLabel` with `actionHref` or `onAction` leads to the result. `tone="warning"` reports a failure.

It is a polite live region in the lower right corner and never takes focus. `duration` in milliseconds closes it through `onClose`, and hovering or focusing it restarts the wait. Use at least 10 000 ms. Leave `duration` out for a failure, so it stays until closed. Show one toast at a time. An application that keeps its own live region on the page before a message appears wraps the toast in it and sets `live={false}`.

In the phone scope it spans the width at the bottom, with the action under the text.
