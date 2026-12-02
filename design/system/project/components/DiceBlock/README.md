# DiceBlock

DiceBlock is the TTRPG page block for repeated rolls (ADR 0050): a label, an expression, «Бросить», the last result and the block's own history of five rolls. In `editing` the label and expression are fields; an invalid expression is explained and «Бросить» is unavailable.

Use layout="phone" for stacked fields, a last-result announcement and an optional edit link. A phone editor with saveHref and cancelHref validates changes in place. blockKey retains the configuration and the five latest preview rolls for this block in the current tab. onlyIfConfigured hides a new block until the editor saves it.
