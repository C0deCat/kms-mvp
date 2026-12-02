# Root

Root wraps an artboard or page so components get the KMS fonts, ink color, link color, selection and focus ring.

Put it once around everything that uses Kms components. Layout, spacing and the page background stay in your own markup: set `background: var(--ground)` on the page.

Set inert for an artboard backdrop covered by a modal sheet. The subtree stays visible and is removed from interaction and the accessibility tree.
