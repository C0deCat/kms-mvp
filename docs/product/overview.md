# Product Overview

KMS is a general-purpose knowledge management system. Its core provides workspaces, nested pages, record databases, boards, a file library, search, and access control. Modules extend the core, as described under [Core and Modules](#core-and-modules). The first release ships with the tabletop role-playing (TTRPG) module, and the MVP is designed and validated for long-running TTRPG campaigns.

With that module, a game master (GM) organizes campaign materials, prepares sessions, looks up information during play, and records what happened. Players read or edit materials they have been granted access to and keep personal notes. Each campaign is a separate workspace, and access is granted for specific materials.

## User Need and Release Hypothesis

During a session, the GM wants to find a relevant rule or campaign detail and verify it at the source so the group can keep playing. The name or location of the information may be unknown. Session preparation and updating campaign knowledge after play make that lookup useful next time.

The initial workflow used Notion for notes, Foundry or Miro for play, Discord for communication, local rulebooks, and NoteKeeper for session recordings. Searching across those tools interrupted play, and campaign notes were updated irregularly. These observations come from the author's experience. Interviews with other GMs and MVP trials are needed to test how common the problem is and whether the product addresses it.

The release hypothesis is that a GM with an existing campaign can import enough material to prepare, find verified information during play, and save the results using KMS for core knowledge work. The group can still use Foundry and Discord for play and communication.

## Campaign Cycle

1. **Migrate the campaign.** Create a workspace, import a Notion export once, verify the structure, and upload PDFs.
2. **Organize knowledge.** Create pages and linked records, configure rule sources, and grant access to selected materials.
3. **Prepare a session.** Create or reuse entity cards, build a session plan, and assemble the GM screen.
4. **Run the game.** Find a rule, NPC, or relevant passage, verify the source, and share selected materials with the group.
5. **Save the results.** Process the recording locally or on the server, review and correct its transcript, then generate a recap page from chosen instructions.
6. **Continue the campaign.** Update pages and records manually and prepare the next session.

## First Release

- The release runs online in a browser, supports Russian and English, and has a phone layout for everything except the Notion import, the local helper and board editing ([ADR 0053](../decisions/0053-phone-layout-scope.md)). Files are stored on the KMS server.
- The TTRPG module provides the campaign workspace template and the first game-system pack, which covers the 2024 D&D rules. The template creates editable databases for characters or NPCs, locations, factions, and sessions, a Rules folder and page section, and the default home layout. The module also adds dice rolls with a roll log and weighted random tables. A basic canvas, called a board, supports text, notes, images, shapes, arrows, and page links or previews. A board fills the viewport and opens its chat as an overlay. Modules can extend the chat. The TTRPG module adds a dice form that members open on demand or pin for the workspace, and a dice block for pages ([ADR 0049](../decisions/0049-board-chat-and-module-extensions.md), [ADR 0050](../decisions/0050-dice-block.md), [ADR 0052](../decisions/0052-full-viewport-boards-and-dice-on-demand.md)).
- Pages support headings, text, lists, links, and movable child page blocks. File links in the page body point to independent workspace files, including recordings. Files that link to a page appear in its backlinks when the viewer can open both the file and the page. [ADR 0065](../decisions/0065-page-database-acceptance-follow-up.md). Record databases follow the Notion pattern and are described under [Record Databases](#record-databases). The GM controls access to pages, files, and individual blocks. Players can edit authorized materials and control access to their personal notes. Page titles and bodies are edited in place, and a restricted block names its audience to those in it; only the member who restricted it and the page owner can change that audience ([ADR 0027](../decisions/0027-note-page-editor-and-restricted-blocks.md)). The workspace owner can view every page, personal note, and block, and members are told so ([ADR 0028](../decisions/0028-workspace-owner-sees-all.md)). Restricted material stays hidden in search, tables, canvases, exports, AI output, and direct links. The GM can rename the workspace, revoke access, and export the workspace with its relations.
- Accessible KMS materials support exact, semantic, and cross-language search, including OCR text from scanned PDFs. Results show the excerpt, source, and a way to open the original passage. [Reference services](#reference-services) such as 5etools add their entries to the same results, with a link to the entry and, when the service provides it, the entry text. Comments on [PDF fragments](#pdf-fragments) and references to them appear with the matching results. A campaign-specific house rule can rank ahead of the original, which remains available to users with access.
- An [audio recording](#audio-recordings-transcripts-and-summaries) is transcribed by the local helper on the user's computer or on the server. An external AI API generates a summary and saves it as a page. The GM reviews the transcript and the page, and updates campaign knowledge manually.

### Core and Modules

The core defines the kinds of content: pages, databases, boards, and files. A module never adds another kind. Instead, it can contribute:

- workspace templates that create pages, folders, databases, and a default home layout;
- database, record, and page templates;
- roles for references to PDF fragments, such as Replaces;
- sections in workspace settings, such as game-system packs and connections to external reference services;
- domain features, such as dice rolls.

Sessions and rules are not core entities. In the TTRPG module, Sessions is a database template. A session record links to NPCs, locations, quests, its audio recording, and its recap page. The Sessions template puts «Аудиозапись: [[{Название} · аудиозапись]]» in the body. Until that file exists, the link is unresolved, and following it offers to create the recording with that name ([ADR 0038](../decisions/0038-recordings-are-files-linked-from-template.md)). A session recording is an ordinary file. Its body holds the plan, linked views, and a link to the GM screen board, «Экран мастера: [[{Название} · экран мастера]]», which creates a private board on first use ([ADR 0048](../decisions/0048-gm-screen-board-per-session.md)). Rules are a folder in the file library and a section in the page tree, both created by the workspace template.

Core actions keep their core names in the first release. A module does not rename them.

### Workspace Home

The home screen places the workspace search at the top and a grid of widgets below it. Each member has a personal home. A new member starts from the workspace default, which the workspace template provides and editors can change. Members customize their home in an edit mode. They can add, remove, and reorder widgets and set each one to full or half width. Edit mode keeps each widget's content and adds a control strip with a drag handle, an actions menu for width and order, and a remove button. A removed widget can be restored with its settings right after removal. Returning to the default home asks for confirmation first. Members with permission to change the default home can set their current layout as the default from edit mode. Template galleries can also offer home layouts.

Each widget has an optional title set in its options, over a line naming the widget type and its source. Without a title, the widget type is the heading. Every widget has empty, loading, and error states. A widget whose source is gone or no longer accessible says so without naming a restricted source, and pinned links the member cannot open are hidden.

Widgets in the first release:

- **Database view.** A linked table view with its own filter, sort, and row limit.
- **First record.** One record from a view, shown as a card with its properties and actions. For example, the next session is the first record of Sessions filtered to upcoming dates and sorted by date.
- **Recent materials.** All recent materials, the member's own, or materials of selected types.
- **Page preview.** An embedded preview of a chosen page.
- **Pinned links.** Shortcuts to pages, databases, boards, and files.

Widgets show only the content that the viewing member can access.

### Audio Recordings, Transcripts, and Summaries

An audio recording is a file library item. Its page is a file page: the file name, file facts, and the pages that link to it, as for any file. The recording owns its transcript, just as a scanned PDF owns its OCR text. The recording page shows a player and the transcript, which lists speakers and timecodes. Selecting a line moves playback to that line. The GM can correct the transcript in place. Search indexes the transcript, and a result opens it at the matching timecode.

With local recognition, the audio stays on the GM's computer and KMS receives only the transcript. The recording then has a transcript and metadata but no player, and its page says where the audio is kept.

The Summarize action on a recording opens a settings page with an instruction preset, editable instructions, a title, a location and an audience. The result is saved as an ordinary page, and a message on whichever page the GM has open links to it ([ADR 0085](../decisions/0085-recaps-as-linked-pages.md)). The page keeps a link to the recording, and the recording lists its summaries in «Связанные страницы». A recording can have several summaries, for example a short one for players and a detailed one for the GM. Transcripts are private to the GM by default because they capture everything said at the table. A summary page gets its own permissions and starts as «Только вы». The location defaults to the page that links to the recording, so a session recording's summary goes under the session. «Краткое содержание» is the page's main action in its header, with its conditions in a hint ([ADR 0039](../decisions/0039-pdf-toolbar-contents-panel-recap-action.md)).

### PDF Fragments

The PDF viewer has a toolbar above the page with page navigation, zoom, and the selection mode. The contents are hidden by default. They open over the page from the «Оглавление» toggle or the right edge, on hover, focus, or click, and can be pinned as a column. They are a tree of chapters, sections, and subsections with the current item marked ([ADR 0039](../decisions/0039-pdf-toolbar-contents-panel-recap-action.md)). Users can select text or a scanned region in a PDF and comment on it. A comment is private or visible to the group. A page can reference a fragment through a quote block that shows the excerpt, the file, and the page, and opens the passage. KMS keeps a copy of the excerpt with the reference.

Search results for a PDF passage show its visible comments and the pages that reference it. Comment text is searchable and leads to the fragment. A reference can carry a role defined by a module. The TTRPG module adds Replaces, which marks a house rule. Search shows a page with a Replaces reference ahead of the original passage within that workspace.

### Reference Services

A reference service is an external source that KMS looks up instead of importing, as decided in [ADR 0023](../decisions/0023-reference-services.md). The core defines the entity and its output. Each module defines its own instances, with an adapter for the service's API and query syntax. The TTRPG module defines 5etools.

For each entry, a service returns the title, the entry kind, the book or version, and a link to the entry in the service. It may also return the entry's text as Markdown. KMS fetches the output with the query and does not store it. Search shows entries in the same ranked list as workspace material, marked with the service's name. Each service has its own state in search: results, nothing found, unavailable, or not connected. A house rule can reference an entry with Replaces.

### Settings

One settings window covers three levels. The avatar menu opens it at the account section, and the Settings item at the bottom of the sidebar opens it at the workspace section.

- **Account.** Profile, Google sign-in, the user's own AI connection, and sign-out. The connection is a provider, an API address and a key, checked before it is saved, with a model for each AI task: speech recognition, texts and recaps, and search by meaning ([ADR 0045](../decisions/0045-ai-connection-provider-address-models.md)).
- **KMS.** Interface language, theme, the local recognition helper on this computer, and other interface preferences.
- **Workspace.** Name and description, members, invitations and access revocation, default permissions, export, and enabled modules. Modules add their own sections. The TTRPG module adds the game-system pack, rules sources and versions, and its [reference services](#reference-services), such as 5etools.

The interface does not use the word “campaign” outside the TTRPG module's templates and content.

### Record Databases

Record databases follow Notion's behavior and layout. KMS applies its own visual style and does not reuse Notion branding or assets.

- **Table view.** The table is the only layout in the first release. A database can hold several saved table views as tabs. Each view keeps its own filters, sorts, grouping, and property visibility. The toolbar provides search, filter, sort, view settings, and a New button whose menu lists record templates.
- **Table anatomy.** The title column comes first and cannot be deleted. Hovering it reveals an Open action. Column headers show the property type icon and open the property menu. Users can add a property after the last column, add a row at the bottom, set a per-column calculation in the footer, resize columns, wrap text, reorder rows with a drag handle, and select rows.
- **Cell editing.** Authorized editors can edit supported property values directly in the table. Select and multi-select offer existing options and add a confirmed new option to the property for use by other records. [ADR 0065](../decisions/0065-page-database-acceptance-follow-up.md). The [shared choice picker](../decisions/0081-shared-choice-picker.md) searches, creates, removes, colors and reorders options. It saves each selection immediately and stays open for multiple choices.
- **Filters and sorts.** Simple filters appear as chips. Advanced filters combine conditions in AND/OR groups. Multiple sorts apply in a user-defined order.
- **Property types.** Text, number, select, multi-select, date, checkbox, URL, files, relation, rollup, person (a campaign member), and created or last edited time.
- **Relations and rollups.** A relation links records in another database or in the same one. It is one-way by default and can show a matching property in the target database. Related records appear as clickable chips, and the GM chooses which of their properties the relation displays. A rollup aggregates a property of related records, for example by counting or listing them.
- **Opening a record.** A row opens in a side peek, a full-height panel on the right half of the window that can be resized, while the table stays usable. The peek is the editable record page and expands to the full entity page ([ADR 0046](../decisions/0046-side-peek-half-screen-page.md)). The page shows an icon and optional cover, the title, a property list where each property is always shown, hidden when empty, or hidden, and the page body below.
- **Linked views.** A page or session plan can embed a view of an existing database with its own filter, for example the NPCs of the current location.
- **Templates.** The New menu creates a record from a template. Templates can prefill properties and the page body, and the GM can edit them.

## Later Work

The [user story catalog](user-stories.md#later-releases) tracks suggestions for page updates and links, real-time collaboration, user-managed cloud storage, PDF library and VTT integrations, dedicated clients, richer media and canvases, external MCP access, additional game-system packs, and an internal assistant. Board, list, gallery, calendar, and timeline database layouts, plus status and formula properties, are planned after the MVP. Creating and saving instruction presets for summaries is also planned after the MVP ([ADR 0085](../decisions/0085-recaps-as-linked-pages.md)). Full-text semantic search across 5etools, full rules automation, advanced formulas, analytic dashboards beyond the workspace home, offline access, and external databases are outside the first release.

Validate Notion import, OCR, and the 5etools connector before estimating implementation. The [MVP validation plan](mvp-validation.md) defines how to check the release.

Source: V. A. Smolkin, *Product Design* (2026), pp. 2–5 and 9–12.
