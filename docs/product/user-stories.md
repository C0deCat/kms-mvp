# User Stories

The release groups retain the IDs and horizons from the product brief. The [screen map](../design/screens.md) maps first-release stories to design surfaces. US-46 to US-54 come from the architecture draft (practical work 2). [ADR 0011](../decisions/0011-triage-architecture-draft-stories.md) records which were accepted, deferred, or rejected. US-50 and US-51 were rejected and their IDs stay unused. US-55 to US-59 were added during design.

## First Release

### US-01

**Campaign workspace.** As a GM, I want to create a separate campaign workspace and enable the appropriate game-system pack so its materials and settings stay separate from other campaigns.

**Scope.** A campaign is a workspace created from the TTRPG module's workspace template. See [Core and Modules](overview.md#core-and-modules).

### US-02

**Notion migration.** As a GM with an existing campaign, I want to import Notion pages, files, database fields, and relations once and verify the mappings so I can migrate without rebuilding the structure manually.

### US-03

**Nested pages.** As a GM, I want to create and edit nested pages so I can organize information about the world and the game.

### US-04

**Record fields.** As a GM, I want to define database fields so I can describe NPCs, locations, factions, and other entities consistently.

**Scope.** Properties use the [record database types](overview.md#record-databases): text, number, select, multi-select, date, checkbox, URL, files, relation, rollup, person, and created or last edited time.

### US-05

**Record relations.** As a GM, I want to link records across databases and follow those links so I can understand how characters, factions, and locations are connected.

**Scope.** Relations are one-way by default and can be shown in the target database. Related records appear as chips that open the record. Rollups aggregate properties of related records.

### US-06

**Record filters.** As a GM, I want to filter records by their fields so I can find material for a particular scene or session.

**Scope.** Saved table views keep their own filters, sorts, grouping, and visible properties. Advanced filters combine conditions in AND/OR groups. A linked view shows a filtered database on a page or session plan.

### US-07

**Files and notes.** As a GM, I want to store files alongside notes and link files to pages so campaign materials have a common point of access.

### US-08

**PDF reader.** As a GM, I want to view PDFs, navigate to pages, and use the table of contents where available so I can read rules in KMS.

### US-09

**OCR for scanned books.** As a GM, I want to make scanned books searchable with OCR so I can find information in books that lack a text layer.

### US-10

**Rules sources and versions.** As a GM, I want to select rules sources and versions for a campaign so I can find information that matches our game.

### US-11

**Exact search.** As a GM during play, I want to search by names, titles, and words so I can quickly find a known entity or rule.

**Scope.** Every participant can search the materials they can access. Results can be filtered by material type and tags on the results screen.

### US-12

**Semantic search.** As a GM, I want to describe a situation without knowing the exact term so I can find potentially relevant passages.

### US-13

**Source verification.** As a GM, I want each result to show the excerpt, where it came from, and a link to the original location so I can check the context before deciding.

### US-14

**5etools lookup.** As a GM, I want to find 5etools entries by title and open their specific sources so I can look up references from KMS.

### US-15

**Editable entity templates.** As a GM, I want to use and edit entity templates so I can create records quickly and accommodate house rules.

### US-16

**Session plan.** As a GM, I want to plan a session with scenes, NPCs, events, and hooks so I can prepare materials for play.

### US-17

**Basic canvas.** As a GM, I want to arrange text, notes, images, shapes, arrows, and page links or previews on a canvas so I can keep session materials in view.

### US-18

**Private and group canvases.** As a GM, I want private and group-accessible canvases so I can share selected materials while keeping my GM screen private.

**Scope.** Access to a canvas and access to the materials on it are checked separately. A participant sees a placeholder instead of the preview of a card they cannot open.

### US-19

**Invitations and material permissions.** As a GM, I want to invite participants and restrict access to pages and files so each person sees the materials they are allowed to access.

### US-20

**Block permissions.** As a GM, I want to restrict access to individual blocks on a page so I can keep shared information and secrets together while protecting the secrets.

### US-21

**Simple dice rolls.** As a participant, I want to make simple dice rolls so I can resolve game situations within KMS.

**Scope.** Expressions take the form NdM with an optional integer modifier. A roll log records the author, time, expression, and result. An invalid expression stays editable beside an explanation. In chat, `/roll` or the chat menu opens the hidden form, and `/roll 2d20+5` rolls directly. A member can pin the form for all board chats in the current workspace ([ADR 0052](../decisions/0052-full-viewport-boards-and-dice-on-demand.md)). Rolls are a TTRPG extension of the board chat ([US-59](#us-59), [ADR 0049](../decisions/0049-board-chat-and-module-extensions.md)) and a dice block on pages ([ADR 0050](../decisions/0050-dice-block.md)).

### US-22

**Local or server recognition.** As a GM, I want to choose local or server recognition for a recording so I can obtain a transcript using the resources available to me.

### US-23

**Processing status and retry.** As a GM, I want to see processing status and the cause of any error so I know what happened and can retry if needed.

### US-24

**Transcript and recap.** As a GM, I want to obtain, review, and save the transcript and recap as session materials so I can recall what happened and prepare the next session.

**Scope.** The transcript belongs to the audio recording and is corrected there. The recap is generated from chosen instructions and saved directly as a separate page with its own permissions, private to its author unless they choose otherwise ([ADR 0085](../decisions/0085-recaps-as-linked-pages.md)). See [Audio Recordings, Transcripts, and Summaries](overview.md#audio-recordings-transcripts-and-summaries).

### US-25

**Working on a phone.** As a GM or player, I want to read and edit accessible pages, records and files on a phone so I can use them at the table and away from a computer.

**Scope.** Everything except the Notion import and the local helper works on a phone. Boards can be viewed, and their chat and dice used, but not edited. See [ADR 0053](../decisions/0053-phone-layout-scope.md).

### US-26

**Manual campaign updates.** As a GM, I want to update linked pages and create drafts manually after play so I can keep the campaign current.

### US-27

**Cross-language search.** As a GM, I want to search English KMS materials in Russian and Russian materials in English so I can find information regardless of the source language.

### US-43

**Player edits.** As a player, I want to edit pages and cards I have permission to change so I can maintain character and other shared information independently.

### US-44

**Personal notes.** As a player, I want to keep personal notes with configurable access so I can save my observations and plans.

### US-45

**House rule precedence.** As a GM, I want to link a house rule to the passage it replaces and see it first with a link to the original so I can apply local agreements and verify the source.

**Scope.** A house rule is a page that references the original [PDF fragment](overview.md#pdf-fragments) or entry with the Replaces role from the TTRPG module.

### US-46

**Workspace management.** As a GM, I want to change the workspace name and description and revoke members' access so I can manage the current group.

**Scope.** After access is revoked, the former member can no longer open the workspace's materials.

### US-48

**Weighted random tables.** As a GM, I want weighted random tables whose rows link to cards so I can draw prepared options during play.

**Scope.** The TTRPG module provides a database template with a Weight property and a Roll action. A draw opens the linked card. An empty table produces no draw and explains why.

### US-49

**Visibility everywhere.** As a GM, I want restricted materials to stay hidden in search, tables, canvases, exports, AI output, and direct links so secrets never leak through a side route.

### US-52

**Workspace export.** As a GM, I want to export pages, records, and relations in a portable format so I can keep a copy or move the workspace.

**Scope.** The export keeps record IDs and relations. A filtered export for the group is deferred.

### US-53

**Own AI API key.** As a KMS user, I want to connect my own AI API key so I can pay for processing with a supported provider of my choice.

**Scope.** The connection is an account setting: a provider, an API address, a key and a model for each AI task ([ADR 0045](../decisions/0045-ai-connection-provider-address-models.md)). When no AI access is available, recognition, summaries, and semantic search explain why and how to enable it, and exact search keeps working.

### US-56

**PDF fragment comments and references.** As a participant, I want to comment on a PDF fragment and reference it from a page so my notes and links appear next to the passage in search results.

**Scope.** Comments are private or visible to the group. See [PDF Fragments](overview.md#pdf-fragments).

### US-57

**Personal workspace home.** As a member, I want to arrange my workspace home from database views, recent materials, page previews, and links so the material I need is one step from search.

**Scope.** New members start from the workspace default. Members with permission set the default from their own layout, and returning to the default asks for confirmation. See [Workspace Home](overview.md#workspace-home).

### US-59

**Board chat.** As a participant, I want a chat beside a board so the people looking at it can talk and roll dice in one place.

**Scope.** Everyone who can open the board shares its chat. It starts closed and opens alongside the board without moving its contents. Module controls and messages identify their module. The TTRPG dice form opens on demand and can be pinned for that workspace member. See [ADR 0049](../decisions/0049-board-chat-and-module-extensions.md) and [ADR 0052](../decisions/0052-full-viewport-boards-and-dice-on-demand.md).

### US-58

**Summary instructions.** As a GM, I want to add instructions or choose an instruction template when I generate a summary so the recap fits my group.

**Scope.** The settings page offers instruction presets and «Свои инструкции». The core has one neutral preset, and the TTRPG module adds one for the GM and one for players. An edit applies to one run. Creating and saving presets is after the MVP. See [ADR 0085](../decisions/0085-recaps-as-linked-pages.md).

## Later Releases

### US-28

**Suggested page updates.** As a GM, I want to review and edit suggested page updates from a recording and apply only the selected ones so I can control changes to campaign knowledge.

**Horizon.** After MVP.

### US-29

**Suggested links.** As a GM, I want to receive suggestions for links between pages so I can connect knowledge with less manual work.

**Horizon.** After MVP.

### US-30

**Collaborative page editing.** As a participant, I want to edit a page alongside others so we can maintain shared materials simultaneously.

**Horizon.** After MVP.

### US-31

**Real-time shared canvas.** As a participant, I want to interact with a shared canvas in real time so we can use it as a shared game table.

**Horizon.** After MVP.

### US-32

**User-managed cloud storage.** As a workspace owner, I want to connect my own cloud storage for KMS data so I can use storage I already pay for.

**Horizon.** After MVP.

### US-33

**Purchased PDF library import.** As a GM, I want to import PDFs I have access to from a library of purchased materials so I can avoid transferring each file manually.

**Horizon.** Future integrations.

### US-34

**VTT synchronization.** As a GM, I want to sync selected materials with a virtual tabletop so I can avoid updating them in two places.

**Horizon.** Future integrations.

### US-35

**Desktop client.** As a GM, I want a full desktop client so I can use KMS and local resources from one application.

**Horizon.** Long term.

### US-36

**Mobile app.** As a participant, I want a dedicated mobile app so I can carry out tasks in an interface adapted to my phone.

**Horizon.** Long term.

### US-37

**Basic image editing.** As a GM, I want to make basic image transformations so I can prepare visuals within KMS.

**Horizon.** After MVP.

### US-38

**Video.** As a GM, I want to store and view video alongside other materials so I can use it in preparation or play.

**Horizon.** After MVP.

### US-39

**External MCP access.** As a user of an external assistant, I want to access authorized KMS knowledge through MCP so I can work with it from a familiar tool.

**Horizon.** Long term.

### US-40

**Additional game-system packs.** As a GM of another system, I want to enable its template and source pack so I can adapt KMS without building everything myself.

**Horizon.** After the first game-system pack.

### US-41

**Drawing and frames.** As a GM, I want to draw on the canvas and group materials in frames so I can organize visual preparation more freely.

**Horizon.** Canvas expansion, release unspecified.

### US-42

**Internal assistant.** As a KMS user, I want to delegate navigation and routine actions on accessible materials to an internal assistant so I can spend less time maintaining the knowledge base.

**Horizon.** After MVP, actions to be defined.

### US-47

**Relation graph.** As a participant with edit rights, I want to see records as a graph of named relations and move between nodes I can access so I can trace connections in the workspace.

**Horizon.** After MVP. Named relations are covered in the first release by relation properties.

### US-54

**AI through a subscription.** As a KMS user, I want to use AI features through a KMS subscription so I can use them without configuring my own key.

**Horizon.** After a payment provider is chosen.

### US-55

**Additional database layouts.** As a GM, I want board, list, gallery, calendar, and timeline views of a database, with status and formula properties, so I can track quests, portraits, and in-world chronology in the form that suits them.

**Horizon.** After MVP.

Source: V. A. Smolkin, *Product Design* (2026), pp. 6–8.
