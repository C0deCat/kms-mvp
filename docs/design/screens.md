# MVP Scope and Key Screens

KMS is a general-purpose system extended by modules. The MVP screens show the TTRPG module, whose primary user is the game master (GM) of a long-running campaign. During play, the GM needs to find a rule or campaign detail quickly and verify its source. Players read and edit materials according to their access permissions and keep private notes.

See the [product overview](../product/overview.md) for release scope, the [user story catalog](../product/user-stories.md) for requirements, and the [MVP validation scenarios](../product/mvp-validation.md) for release checks.

## End-to-End Scenario

The GM creates a campaign, imports notes from Notion once, uploads PDFs, and reviews the imported structure. The GM then links records, plans a session, sets up the GM screen, and grants players access. During play, the GM searches for a rule or NPC and opens the relevant passage in the source. Afterward, the GM processes the session recording locally or on the server, corrects its transcript, saves a recap as a page, updates the campaign manually, and prepares the next session.

Sessions is a database created by the TTRPG module's workspace template, so it appears among the databases in the sidebar. A session record links its plan, GM screen, audio recording, and recap page. Rules are a folder and a page section created by the same template, not a separate entity. See [Core and Modules](../product/overview.md#core-and-modules).

## Mockups

| No. | Screen | What to Show | User Stories |
|---|---|---|---|
| 1 | Workspace Home | Show the selected workspace as part of the search heading and place the search field immediately below. Below it, show the member's [personal home](../product/overview.md#workspace-home) with widgets and its edit mode. Create and switch between workspaces, navigate the page tree, and open databases, boards, and the file library. | [US-01](../product/user-stories.md#us-01), [US-03](../product/user-stories.md#us-03), [US-11](../product/user-stories.md#us-11), [US-57](../product/user-stories.md#us-57) |
| 2 | Notion Import Wizard | Upload a Notion export, review field and relation mappings, and show a summary listing unsupported items. | [US-02](../product/user-stories.md#us-02) |
| 3 | Note Page and Editor | Nested pages, links, attachments, linked database views, and page- and block-level permissions. Show the GM, editor, and reader views, a player's private note, and reading on a phone. Restricted blocks stay hidden from readers in every view. Show how the GM gives a quote block the Replaces role to make the page a house rule ([ADR 0026](../decisions/0026-replaces-link-in-editor.md)). | [US-03](../product/user-stories.md#us-03), [US-07](../product/user-stories.md#us-07), [US-19](../product/user-stories.md#us-19), [US-20](../product/user-stories.md#us-20), [US-25](../product/user-stories.md#us-25), [US-26](../product/user-stories.md#us-26), [US-43](../product/user-stories.md#us-43), [US-44](../product/user-stories.md#us-44), [US-49](../product/user-stories.md#us-49) |
| 4 | Record Database and Entity Card | Follow the [record database model](../product/overview.md#record-databases). Show a table with saved view tabs, the toolbar, typed property columns including relations, rollups, and people, filter chips and an AND/OR filter, and the calculation footer. Link NPCs, locations, and factions. A row opens in a side peek that expands to the entity page with its property list and body. Show how to create a record from a template and edit the template. Show the TTRPG random table template with weights, a draw that opens the linked card, and the empty-table message. | [US-04](../product/user-stories.md#us-04), [US-05](../product/user-stories.md#us-05), [US-06](../product/user-stories.md#us-06), [US-15](../product/user-stories.md#us-15), [US-26](../product/user-stories.md#us-26), [US-43](../product/user-stories.md#us-43), [US-48](../product/user-stories.md#us-48) |
| 5 | File Library | Upload PDFs and images, link them to pages, manage file permissions, and show OCR states, including errors. Audio recordings appear in the library with their transcription state. | [US-07](../product/user-stories.md#us-07), [US-09](../product/user-stories.md#us-09), [US-19](../product/user-stories.md#us-19) |
| 6 | PDF Viewer | Show the table of contents when available, provide page navigation, and open the source passage from a search result. Select a fragment, comment on it privately or for the group, and copy a reference to paste into a page, where it can take the Replaces role. | [US-08](../product/user-stories.md#us-08), [US-13](../product/user-stories.md#us-13), [US-56](../product/user-stories.md#us-56) |
| 7 | Workspace Search | Keep the selected workspace visible. Provide exact-match, semantic, and cross-language search across accessible materials in that workspace. Type filters appear here rather than on the home screen. Each result shows an excerpt, its source, and a link to the original, plus visible fragment comments and the pages that reference the passage. For [reference services](../product/overview.md#reference-services), such as 5etools in the TTRPG module, show entries in the same ranked list with the book or version, optional entry text, a link to the service, and a distinct service unavailable state. When AI access is missing or the AI service fails, show that semantic search is unavailable while exact matches remain. Show how a house rule with a Replaces reference ranks first in that workspace, and how authorized users can still open the original. | [US-11](../product/user-stories.md#us-11), [US-12](../product/user-stories.md#us-12), [US-13](../product/user-stories.md#us-13), [US-14](../product/user-stories.md#us-14), [US-27](../product/user-stories.md#us-27), [US-45](../product/user-stories.md#us-45), [US-56](../product/user-stories.md#us-56), [US-49](../product/user-stories.md#us-49), [US-53](../product/user-stories.md#us-53) |
| 8 | Session Plan | A session record from the Sessions database template, with scenes, NPCs, events, and plot hooks in its body. Show how to add an existing entity card, embed a linked database view filtered to the session, and open the GM screen. | [US-15](../product/user-stories.md#us-15), [US-16](../product/user-stories.md#us-16) |
| 9 | GM Screen and Group Canvas | A basic canvas with notes, images, shapes, arrows, and page previews. Show private editing by the GM, a player's view of the published canvas, and simple dice rolls. Show a placeholder for a card the player cannot open, the dice expression with a modifier, an invalid expression, and the roll log. | [US-17](../product/user-stories.md#us-17), [US-18](../product/user-stories.md#us-18), [US-21](../product/user-stories.md#us-21), [US-49](../product/user-stories.md#us-49) |
| 10 | Audio Recording Processing | Upload the recording or start the local helper with a job code, choose the local helper or the server, and show processing status, the reason for any failure, and how to retry. Show the short-lived job code for the local helper, a rejected code, and the state with no AI access. | [US-22](../product/user-stories.md#us-22), [US-23](../product/user-stories.md#us-23), [US-53](../product/user-stories.md#us-53) |
| 11 | Audio Recording, Transcript, and Recap | The recording page with a player and a transcript with speakers and timecodes, or the transcript alone when the audio stayed on the GM's computer. Correct the transcript in place. Run Summarize, review the draft, and save it as a page under the session. Open linked pages and entity cards to update the campaign manually or create a draft. | [US-24](../product/user-stories.md#us-24), [US-26](../product/user-stories.md#us-26) |
| 12 | Settings | One window with Account, KMS, and Workspace sections, including module sections. Show the TTRPG module's 2024 D&D pack, rules sources and versions, and its reference services such as 5etools, plus members and invitations. Open it from the avatar menu and from the sidebar. Show renaming the workspace, revoking a member's access, exporting the workspace, and connecting an AI API key. | [US-01](../product/user-stories.md#us-01), [US-10](../product/user-stories.md#us-10), [US-19](../product/user-stories.md#us-19), [US-46](../product/user-stories.md#us-46), [US-52](../product/user-stories.md#us-52), [US-53](../product/user-stories.md#us-53) |
| 13 | Sign-in and Invitation | Sign in with Google, accept an invitation to a workspace, and show the state after access was revoked. | [US-19](../product/user-stories.md#us-19), [US-46](../product/user-stories.md#us-46) |

## Design Status

The current state of each screen on the [canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri). Update the row when an iteration changes it. The validator checks that every screen above has a row with allowed values.

- **Style.** Not started, Exploring, or Confirmed.
- **States.** Not started, Partial, or Complete, against the states listed above.
- **Prototype.** None, Partial, or Ready.
- **Acceptance.** Not started, Verification Needed, Changes Required, or Accepted. Open items are in the [open findings](../plans/open-findings.md).

| No. | Screen | Style | States | Prototype | Acceptance |
|---|---|---|---|---|---|
| 1 | Workspace Home | Confirmed | Partial | None | Verification Needed |
| 2 | Notion Import Wizard | Not started | Not started | None | Not started |
| 3 | Note Page and Editor | Not started | Not started | None | Not started |
| 4 | Record Database and Entity Card | Not started | Not started | None | Not started |
| 5 | File Library | Not started | Not started | None | Not started |
| 6 | PDF Viewer | Not started | Not started | None | Not started |
| 7 | Workspace Search | Confirmed | Complete | None | Accepted |
| 8 | Session Plan | Not started | Not started | None | Not started |
| 9 | GM Screen and Group Canvas | Not started | Not started | None | Not started |
| 10 | Audio Recording Processing | Not started | Not started | None | Not started |
| 11 | Audio Recording, Transcript, and Recap | Not started | Not started | None | Not started |
| 12 | Settings | Not started | Not started | None | Not started |
| 13 | Sign-in and Invitation | Not started | Not started | None | Not started |

Screen 1's style was confirmed after round 2 ([ADR 0015](../decisions/0015-confirm-style-a.md)), and the home with its edit mode, account menu, reset dialog, and widget states is rebuilt from the [KMS Catalog components](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-kms-catalog). The markup versions stay on the [round 2 page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-round-2). Creating and switching workspaces and the empty home are still missing. Screen 7 is built from the components on the same page, with its results, search by meaning, search without AI access, and its states, recorded in the [workspace search iteration](iterations/2026-12-01-workspace-search.md). It passed dialogue acceptance on its artboards under [ADR 0025](../decisions/0025-acceptance-on-artboards.md), with the behavior the artboards cannot show specified for the release. No prototypes are built at this stage.

Source: V. A. Smolkin, *Product Design* (2026), pp. 6–12.
