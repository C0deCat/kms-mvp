# Product Overview

KMS is a knowledge management system for long-running tabletop role-playing campaigns. A game master (GM) organizes campaign materials, prepares sessions, looks up information during play, and records what happened. Players read or edit materials they have been granted access to and keep personal notes. Campaigns have separate workspaces, and access is granted for specific materials.

## User Need and Release Hypothesis

During a session, the GM wants to find a relevant rule or campaign detail and verify it at the source so the group can keep playing. The name or location of the information may be unknown. Session preparation and updating campaign knowledge after play make that lookup useful next time.

The initial workflow used Notion for notes, Foundry or Miro for play, Discord for communication, local rulebooks, and NoteKeeper for session recordings. Searching across those tools interrupted play, and campaign notes were updated irregularly. These observations come from the author's experience. Interviews with other GMs and MVP trials are needed to test how common the problem is and whether the product addresses it.

The release hypothesis is that a GM with an existing campaign can import enough material to prepare, find verified information during play, and save the results using KMS for core knowledge work. The group can still use Foundry and Discord for play and communication.

## Campaign Cycle

1. **Migrate the campaign.** Create a workspace, import a Notion export once, verify the structure, and upload PDFs.
2. **Organize knowledge.** Create pages and linked records, configure rule sources, and grant access to selected materials.
3. **Prepare a session.** Create or reuse entity cards, build a session plan, and assemble the GM screen.
4. **Run the game.** Find a rule, NPC, or relevant passage, verify the source, and share selected materials with the group.
5. **Save the results.** Process the recording locally or on the server, then review, correct, and save the transcript and recap.
6. **Continue the campaign.** Update pages and records manually and prepare the next session.

## First Release

- The release runs online in a browser, supports Russian and English, and adapts note reading to phones. Files are stored on the KMS server.
- The first game-system pack covers the 2024 D&D rules. It includes editable character or NPC, location, faction, and session plan templates, plus simple dice rolls. A basic canvas supports text, notes, images, shapes, arrows, and page links or previews.
- Pages support headings, text, lists, links, and attachments. Record databases follow the Notion pattern and are described under [Record Databases](#record-databases). The GM controls access to pages, files, and individual blocks. Players can edit authorized materials and control access to their personal notes.
- Accessible KMS materials support exact, semantic, and cross-language search, including OCR text from scanned PDFs. Results show the excerpt, source, and a way to open the original passage. The 5etools integration provides title lookup and a link to the entry. A campaign-specific house rule can rank ahead of the original, which remains available to users with access.
- The local helper performs audio recognition on the user's computer. An external AI API generates the recap. Server-side processing is also available. The GM reviews and saves the resulting transcript and recap and updates campaign knowledge manually.

### Record Databases

Record databases follow Notion's behavior and layout. KMS applies its own visual style and does not reuse Notion branding or assets.

- **Table view.** The table is the only layout in the first release. A database can hold several saved table views as tabs. Each view keeps its own filters, sorts, grouping, and property visibility. The toolbar provides search, filter, sort, view settings, and a New button whose menu lists record templates.
- **Table anatomy.** The title column comes first and cannot be deleted. Hovering it reveals an Open action. Column headers show the property type icon and open the property menu. Users can add a property after the last column, add a row at the bottom, set a per-column calculation in the footer, resize columns, wrap text, reorder rows with a drag handle, and select rows.
- **Filters and sorts.** Simple filters appear as chips. Advanced filters combine conditions in AND/OR groups. Multiple sorts apply in a user-defined order.
- **Property types.** Text, number, select, multi-select, date, checkbox, URL, files, relation, rollup, person (a campaign member), and created or last edited time.
- **Relations and rollups.** A relation links records in another database or in the same one. It is one-way by default and can show a matching property in the target database. Related records appear as clickable chips, and the GM chooses which of their properties the relation displays. A rollup aggregates a property of related records, for example by counting or listing them.
- **Opening a record.** A row opens in a side peek on the right while the table stays usable. The peek expands to the full entity page. The page shows an icon and optional cover, the title, a property list where each property is always shown, hidden when empty, or hidden, and the page body below.
- **Linked views.** A page or session plan can embed a view of an existing database with its own filter, for example the NPCs of the current location.
- **Templates.** The New menu creates a record from a template. Templates can prefill properties and the page body, and the GM can edit them.

## Later Work

The [user story catalog](user-stories.md#later-releases) tracks suggestions for page updates and links, real-time collaboration, user-managed cloud storage, PDF library and VTT integrations, dedicated clients, richer media and canvases, external MCP access, additional game-system packs, and an internal assistant. Board, list, gallery, calendar, and timeline database layouts, plus status and formula properties, are planned after the MVP. Full-text semantic search across 5etools, full rules automation, advanced formulas and dashboards, offline access, and external databases are outside the first release.

Validate Notion import, OCR, and the 5etools connector before estimating implementation. The [MVP validation plan](mvp-validation.md) defines how to check the release.

Source: V. A. Smolkin, *Product Design* (2026), pp. 2–5 and 9–12.
