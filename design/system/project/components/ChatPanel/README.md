# ChatPanel

The board chat identifies its audience and can be mounted as a right overlay. Set `private`, `audience`, `closeHref` and `messages` for the invoking board. `readOnly` replaces the composer with a note.

Passing `dice` enables the TTRPG extension and the roll filter. The form starts hidden. Preview fixtures can seed `dice.view` as `temporary` or `pinned`, or set `dice.menuOpen` to show the chat menu. The menu and `/roll` open the form. `/roll <expression>` and the form share roll validation. The pinned form stays open and the temporary form can be dismissed.

The interactive workbench uses seeded messages plus local preview rolls. A `conversationKey` keeps the messages the member posts in this browser tab when returning to the chat. A `preferenceKey` shared by the member's board fixtures demonstrates the workspace pin in browser storage. In the release, rolls and the chat audience are validated on the server and the pin is stored per workspace member.

With layout="phone", mount the chat in a full, flush BottomSheet. Its own close link returns to the originating board. The feed and composer scroll independently when needed. When conversationKey is supplied, the phone preview retains the typed draft and posted messages across a card visit.
