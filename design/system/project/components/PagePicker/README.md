# PagePicker

PagePicker links a file to a page from the file panel. Typing filters pages by title; the list shows each page's place in the tree. Pages the member cannot edit stay in the list, disabled, with the reason, so the member is not left guessing why a page is missing. The foot says what linking does: the page shows the file only to members who can open both the page and the file (ADR 0031). It follows the combobox pattern: `aria-activedescendant` names the highlighted option.

When picking a database record, pass a label and resultsLabel that name records, and supply authorized results.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"` inside a full `BottomSheet`: no frame, and no keyboard focus on the first result until the user moves to the list.

Phone results may supply href for a selectable destination on the canvas. Disabled results retain their reason and ignore href.

The live picker can receive inputRef and controlled query, focus and selection callbacks. Enter selects an enabled option, and arrows move the active option.
