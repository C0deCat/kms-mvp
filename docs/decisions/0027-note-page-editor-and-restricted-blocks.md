# 0027. Edit Pages in Place and Show Restricted Blocks Only to Their Audience

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

Screen 3, Note Page and Editor, needs an editing model, a way for authors to see which blocks are restricted, and a way to give a quote block the Replaces role ([ADR 0026](0026-replaces-link-in-editor.md)). Readers must never learn that a restricted block exists ([US-49](../product/user-stories.md#us-49)). The user chose these options while planning the screen and in the `$impeccable` shape step.

## Decision

- **Editing in place.** Members who may edit a page type directly into it. There is no separate edit mode. A block handle and an add button appear beside a block on hover or keyboard focus, and «/» opens the insert menu. Readers see the same layout without handles, the insert menu, or empty-block placeholders.
- **Reading column.** The page body is one reading column of about 720 px beside the sidebar. Child pages, attachments, and linked views are blocks inside the column. The pages that link to this one are listed at its end. There is no right rail.
- **Restricted blocks.** A block visible to only some members has a quiet warm tint, a full outline, and a label that names who can see it, for example «Только Вы, Аня» or «Только Вы, Аня и ещё 2». The label names members, not a role or a purpose, and opens the block's access popover. A member outside the audience gets no trace of the block: no gap, no placeholder, and no text in the page they receive. The workspace owner is the exception and sees every block ([ADR 0028](0028-workspace-owner-sees-all.md)).
- **Who changes the audience.** Only the member who restricted the block and the page owner can change its audience. For other members in the audience the label is plain text. A block can only be shown to members who can open its page. Edits around a hidden block never remove or move it: it keeps its place after the block it followed. Added after the independent review found that any editor in the audience could reveal the block to others.
- **No trace elsewhere.** The same rule covers a linked view whose source the member cannot open, a link to a page they cannot open (shown as plain text), last-edited dates, and counts: each counts only what the viewer can see.
- **Replaces role on the quote.** A quote block made from a PDF fragment or a [reference entry](0023-reference-services.md) has a role control in its source line, «Роль: нет». Choosing «Заменяет» marks the block and makes the page a house rule. KMS never assigns or suggests the role on paste.

## Alternatives

- An explicit edit mode, like the home's. Rejected because it adds a step for every correction.
- A lock icon in the margin only. Rejected because a secret is easy to miss when the GM shares the screen.
- A right rail with page information. Rejected because it takes width from the text and does not carry to a phone.
- The role in the block menu only, or a suggestion after paste. Rejected as hidden in the first case and as a module behavior leaking into the core editor in the second.

## Consequences

- [ADR 0063](0063-note-editor-continuation.md) specifies the editable continuation at the end of the note.
- The KMS Catalog design system gains page components: breadcrumbs, page header, blocks with a restricted variant, quote block with a role control, attachment, child pages, linked view, block and insert menus, and the page and block access panels.
- The [glossary](../design/glossary.md) adds the terms for access, the reference role, and backlinks.
- The search screen already shows the result of a Replaces reference. The PDF viewer (screen 6) still has to copy the fragment reference.
