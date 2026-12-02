# 0053. Phone layout scope

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

Every MVP screen was accepted for the desktop. The first release only promised reading notes on a phone ([US-25](../product/user-stories.md#us-25)), shown on one artboard, `DS-Page-Phone`. The user decided in chat that the phone layout must carry the full work on pages and files, keep boards to viewing, and leave out what needs the computer.

## Decision

- **Width.** One phone layout, designed at 390 × 844. Below 768 px the release uses the phone layout. Tablets keep the desktop layout with the collapsed sidebar ([ADR 0022](0022-collapsible-sidebar.md)).
- **Full functionality on a phone.** Workspace home with its edit mode (1), note pages and their editing and access (3), record databases and record pages (4), files (5), the PDF viewer (6), server recognition (10), the recording, transcript and recap (11), the session plan (8), search (7), settings (12), and sign-in and invitations (13).
- **Excluded on a phone.** Pairing the local helper and recognition on this computer ([ADR 0030](0030-local-helper-pairing.md)). The phone shows that route as unavailable with the reason. A transcript made by the helper can still be read and corrected. The Notion import (2) is a desktop task. The phone offers no entry to it.
- **Boards are view-only on a phone.** Members pan, zoom, open cards in a peek, use the board chat, and open, roll and pin dice ([ADR 0052](0052-full-viewport-boards-and-dice-on-demand.md)). They cannot add, move, edit or delete board items. A notice says that boards are edited on a computer.
- **Shared phone patterns.** The sidebar opens as a drawer from `MobileBar`. A nested screen has a top bar with a back button and its title. Menus, pickers, access panels, filters and short dialogs open as a bottom sheet. The side peek and the file peek open as a full-screen page. Tables become record lists. Settings becomes a list of sections that opens each section on its own screen. Page editing uses a bar above the keyboard and a long-press block menu instead of hover handles. Touch targets are at least 44 by 44 px.
- **Components carry the phone layout.** Each affected KMS Catalog component takes a `layout="phone"` prop, so artboards render the phone layout without depending on the window width. Phone artboards live on each screen's page and are named `DS-<Screen>-Phone-<State>`.

## Alternatives

- Reading only, as first planned. Rejected because players and the GM use phones at the table and away from the computer.
- A separate tablet layout. Rejected for this release; it would double the artboards for little gain.
- Container queries in components. Rejected because artboards must show a fixed layout regardless of the frame they are viewed in.

## Consequences

US-25 widens to working on a phone, and validation scenario 9 checks it. The screen map gains a Phone column. US-36, a dedicated mobile app, stays a later release. The phone milestone is planned in [the phone layout plan](../plans/completed/2026-12-02-phone-layout.md).
