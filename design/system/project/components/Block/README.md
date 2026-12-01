# Block

Block is one unit of page content: `p`, `h2`, `h3`, `ul`, `ol`, or `custom` with children. Text takes inline parts: strings, `{strong}`, `{page, href}` for a link to a KMS page, `{deleted}` for a link to a removed page, `{link, href}`, and `{lang, text}`.

Pages are edited in place (ADR 0027). With `editable`, a gutter with «Добавить блок ниже» and the block handle appears on hover or focus; `active` shows it on an artboard. Readers never get `editable`.

`restricted={{names:['Вы','Аня'], more:2}}` draws the warm tint, the full outline, and the audience label «Только Вы, Аня и ещё 2», which opens `BlockAccessPopover`. The label names members, never a purpose. A member outside the audience must receive no trace of the block, so never render a placeholder for it.
