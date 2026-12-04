# 0065. Record the page and database acceptance follow-up

- **Status:** Accepted
- **Date:** 2026-12-04

## Context

During desktop prototype acceptance, the user compared the live editor, record database, and Session Plan with the approved artboards. The review confirmed several prototype discrepancies and clarified the MVP behavior of table properties and file references. The acceptance baseline was implementation commit `b08cf8e` and acceptance record `ef755df`.

## Decision

- Recheck the editor, entity cards, and Session Plan in the prototype. Typing «/» shows the character in the active block while the menu is open. Deleting it closes the menu and keeps focus in the block. Edit the visible page title directly, including the full record page and side peek. Each child page is one movable block in the parent body, with its parent relationship preserved. Match the backlink heading, count, spacing, and empty state to the Catalog layout.
- For the MVP, allow authorized editors to change a supported property in its database cell without opening the record. Select and multi-select use the options of that property. Confirming a new value creates an option available to other records in the same database. These behaviors are outside the Phase 5 prototype follow-up.
- Files are independent workspace entities with their own access under [ADR 0031](0031-file-access-hierarchy.md). A page uses a file-link block for an outgoing reference to a document or recording. Recheck the standalone «Прикрепить файл» controls during prototype acceptance. In Phase 6, verify the library's link-to-page action and the Session recording link under [ADR 0038](0038-recordings-are-files-linked-from-template.md).
- Add files as backlink sources for the MVP. If a file links to a page, show it in «Ссылаются на эту страницу» for people who can open both. A link from the page to a file does not create an incoming link on that page.

## Consequences

The [open findings](../plans/open-findings.md) record F-45 through F-53 with their scope and recheck criteria. The accepted registry evidence describes the earlier cases. Record the new walkthroughs and update the affected artboards when the prototype remediation is implemented.
