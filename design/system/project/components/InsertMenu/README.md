# InsertMenu

InsertMenu opens on «/» in an empty line or after a space. Typing filters it; arrows choose; Enter inserts; Esc closes and leaves the «/» as text. When nothing matches, it says so instead of closing.

Pass recordCards to offer an existing database record as a card in a session plan.

`moduleBlocks` adds the TTRPG module's «Бросок кубиков» in a last group named «Модуль НРИ», so module blocks never mix with the core ones.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"` inside a full `BottomSheet`: no fixed width and no keyboard hint, and `focused={-1}` since nothing has keyboard focus. It opens from «Вставить блок» on `KeyboardBar` or by typing «/».

Use diceHref with moduleBlocks to link the dice result in a phone insert sheet to the corresponding artboard.
