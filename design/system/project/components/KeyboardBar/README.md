# KeyboardBar

KeyboardBar is the page editing bar above the phone keyboard ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)). On a phone, blocks have no hover handles: the member taps into a block to edit it, and this bar offers insert, turn into, link, block access and the block actions, which open as a `BottomSheet`. «Готово» ends editing and hides the keyboard. A long press on a block opens the same actions without the keyboard. The drawn keyboard is decorative and hidden from assistive technology; artboards use it to show how much of the screen remains.

Props: `label`, `items` (`{ icon, label, pressed, popup }`, default insert, turn into, link, access and actions), `doneLabel`, `keyboard` (false shows the bar alone), and `contained` (default true: pinned to the bottom of the nearest positioned box).
