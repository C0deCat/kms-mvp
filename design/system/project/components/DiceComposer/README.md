# DiceComposer

DiceComposer is the TTRPG extension of the board chat's composer: an expression field (NdM±K), quick dice that add a die to the expression, and «Бросить». An invalid expression keeps what was typed, explains the format, and makes «Бросить» unavailable.

The form exposes `onRoll` for the shared roll operation, `onEdit` to clear a reported error, and `onClose` for the temporary form. A quick die sets a one-die expression. Increment `focusRequest` to focus the expression from the chat menu or from `/roll`.
