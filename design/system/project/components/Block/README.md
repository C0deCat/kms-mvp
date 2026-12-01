# Block

Block is one unit of page content: `p`, `h2`, `h3`, `ul`, `ol`, or `custom` with children. Text takes inline parts: strings, `{strong}`, `{page, href}` for a link to a KMS page, `{deleted}` for a link to a removed page, `{link, href}`, and `{lang, text}`.

Pages are edited in place (ADR 0027). With `editable`, a gutter with «Добавить блок ниже» and the block handle appears on hover or focus; `active` shows it on an artboard. Readers never get `editable`.

`restricted={{names:['Вы','Аня'], more:2}}` draws the warm tint, the full outline, and the audience label «Только Вы, Аня и ещё 2», which opens `BlockAccessPopover`. Only the member who restricted the block and the page owner may change its audience; for anyone else in the audience pass `canChange: false` and the label is plain text. The label names members, never a purpose. A member outside the audience must receive no trace of the block, so never render a placeholder for it.

Inline content takes `{ page, missing: true }` for an unresolved link, a link whose target does not exist yet ([ADR 0038](../../../../../docs/decisions/0038-recordings-are-files-linked-from-template.md)). It is dashed and muted, marked «(ещё не создана)», and its accessible name ends with «ещё не создана, создать». Following it offers to create the target with the link's name. Pass `icon` for the target kind, for example `audio`.
