# MVP Scope and Key Screens

The game master (GM) of a long-running tabletop role-playing campaign is the primary user. During play, the GM needs to find a rule or campaign detail quickly and verify its source. Players read and edit materials according to their access permissions and keep private notes.

See the [product overview](../product/overview.md) for release scope, the [user story catalog](../product/user-stories.md) for requirements, and the [MVP validation scenarios](../product/mvp-validation.md) for release checks.

## End-to-End Scenario

The GM creates a campaign, imports notes from Notion once, uploads PDFs, and reviews the imported structure. The GM then links records, plans a session, sets up the GM screen, and grants players access. During play, the GM searches for a rule or NPC and opens the relevant passage in the source. Afterward, the GM processes the session recording locally or on the server, edits and saves the transcript and recap, updates the campaign manually, and prepares the next session.

The Sessions section lists individual tabletop play meetings within the campaign. A session brings together its plan and any recording, transcript, and recap added after the game.

## Mockups

| No. | Screen | What to Show | User Stories |
|---|---|---|---|
| 1 | Campaign Workspace | In an existing campaign, show the selected campaign as part of the search heading and place the search field immediately below. Create and switch between campaigns, navigate the page tree, and open databases, boards, the file library, and sessions. In settings, show the 2024 D&D pack, rules sources and versions, and member invitations. | [US-01](../product/user-stories.md#us-01), [US-03](../product/user-stories.md#us-03), [US-10](../product/user-stories.md#us-10), [US-11](../product/user-stories.md#us-11), [US-19](../product/user-stories.md#us-19) |
| 2 | Notion Import Wizard | Upload a Notion export, review field and relation mappings, and show a summary listing unsupported items. | [US-02](../product/user-stories.md#us-02) |
| 3 | Note Page and Editor | Nested pages, links, attachments, linked database views, and page- and block-level permissions. Show the GM, editor, and reader views, a player's private note, and reading on a phone. | [US-03](../product/user-stories.md#us-03), [US-07](../product/user-stories.md#us-07), [US-19](../product/user-stories.md#us-19), [US-20](../product/user-stories.md#us-20), [US-25](../product/user-stories.md#us-25), [US-26](../product/user-stories.md#us-26), [US-43](../product/user-stories.md#us-43), [US-44](../product/user-stories.md#us-44) |
| 4 | Record Database and Entity Card | Follow the [record database model](../product/overview.md#record-databases). Show a table with saved view tabs, the toolbar, typed property columns including relations, rollups, and people, filter chips and an AND/OR filter, and the calculation footer. Link NPCs, locations, and factions. A row opens in a side peek that expands to the entity page with its property list and body. Show how to create a record from a template and edit the template. | [US-04](../product/user-stories.md#us-04), [US-05](../product/user-stories.md#us-05), [US-06](../product/user-stories.md#us-06), [US-15](../product/user-stories.md#us-15), [US-26](../product/user-stories.md#us-26), [US-43](../product/user-stories.md#us-43) |
| 5 | File Library | Upload PDFs and images, link them to pages, manage file permissions, and show OCR states, including errors. | [US-07](../product/user-stories.md#us-07), [US-09](../product/user-stories.md#us-09), [US-19](../product/user-stories.md#us-19) |
| 6 | PDF Viewer | Show the table of contents when available, provide page navigation, and open the source passage from a search result. | [US-08](../product/user-stories.md#us-08), [US-13](../product/user-stories.md#us-13) |
| 7 | Campaign Search | Keep the selected campaign visible. Provide exact-match, semantic, and cross-language search across accessible materials in that campaign. Each result shows an excerpt, its source, and a link to the original. For 5etools, provide title lookup with the book or version, a source link, and a distinct service unavailable state. Show how the GM links a house rule to the original, how the replacement ranks first in that campaign, and how authorized users can still open the original. | [US-11](../product/user-stories.md#us-11), [US-12](../product/user-stories.md#us-12), [US-13](../product/user-stories.md#us-13), [US-14](../product/user-stories.md#us-14), [US-27](../product/user-stories.md#us-27), [US-45](../product/user-stories.md#us-45) |
| 8 | Session Plan | Scenes, NPCs, events, and plot hooks. Show how to add an existing entity card, embed a linked database view filtered to the session, and open the GM screen. | [US-15](../product/user-stories.md#us-15), [US-16](../product/user-stories.md#us-16) |
| 9 | GM Screen and Group Canvas | A basic canvas with notes, images, shapes, arrows, and page previews. Show private editing by the GM, a player's view of the published canvas, and simple dice rolls. | [US-17](../product/user-stories.md#us-17), [US-18](../product/user-stories.md#us-18), [US-21](../product/user-stories.md#us-21) |
| 10 | Session Recording Processing | Upload the recording, choose the local helper or the server, and show processing status, the reason for any failure, and how to retry. | [US-22](../product/user-stories.md#us-22), [US-23](../product/user-stories.md#us-23) |
| 11 | Session Transcript and Recap | View, edit, and save both materials. Open linked pages and entity cards to update the campaign manually or create a draft. | [US-24](../product/user-stories.md#us-24), [US-26](../product/user-stories.md#us-26) |

Source: V. A. Smolkin, *Product Design* (2026), pp. 6–12.
