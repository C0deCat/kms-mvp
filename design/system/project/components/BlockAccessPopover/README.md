# BlockAccessPopover

BlockAccessPopover sets who sees one block: everyone who sees the page, or only chosen members. The author always stays in the audience. The note says that others get no trace of the block. Members without access to the page are listed but disabled, with «Нет доступа к странице»: a block can never be shown to someone who cannot open its page. The workspace owner sees every block whatever its audience (ADR 0028), and the default note says so.

On a phone ([ADR 0053](../../../../../docs/decisions/0053-phone-layout-scope.md)) pass `layout="phone"` inside a `BottomSheet` titled «Кто видит этот блок». It opens from the block's audience label or from `KeyboardBar`. Changes apply as they are made, as on desktop.
