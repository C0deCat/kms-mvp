# MVP Validation

Run these scenarios against a working release. The [design acceptance workflow](../design/design-workflow.md) covers design iterations. It records the behavior checked on the artboards and specifies the rest, which these scenarios verify in the release.

| No. | Scenario | Expected result |
|---|---|---|
| 1 | Notion import | Review field and relation mappings before importing. After import, open pages, nested pages, files, internal links, and the supported [database property types](overview.md#record-databases). The import report lists unsupported items, such as status, formula, and button properties and layouts other than tables. |
| 2 | Session preparation | Create an NPC from a template, link it to a faction or location, and filter records in a saved table view. Open the record in a side peek and expand it to the full page. Add the NPC to a session plan and show it there in a linked view. |
| 3 | Search and source verification | Find a note by name, a rule by a known term, and potentially applicable rules from a situation description. Open the relevant passage in its source. |
| 4 | Scans and languages | Find information in scanned Russian and English PDFs without a text layer, including queries in the other language. Check names, numbers, reading order, and navigation to the source page. |
| 5 | 5etools | Find an entry by title, show its book or version, and open the correct source. An unavailable external service produces a distinct availability state. Title lookup and source navigation define the integration's acceptance scope. |
| 6 | Permissions | Verify that a player cannot retrieve a restricted block through direct access, search, previews, or AI output. The player can edit an authorized entity card and save a personal note. Run the leakage checks separately from the normal authorized flow. |
| 7 | Canvas | Open the full-viewport GM board from a session and return with «К плану». Open and close navigation, access and chat. The canvas position and zoom stay put. Verify that a player cannot open the private GM screen and can see the published board after refreshing. |
| 8 | Session audio | Complete both the server and local routes and see processing progress. Correct the transcript on the recording, then generate a recap from the GM preset and another from the player preset, each as a page under the session. Check that a player cannot open the transcript by default and that entity changes still require manual action. |
| 9 | Phone use | On a phone, read and edit an accessible note, restrict a block, open a record from a table and edit a property, upload a file and link it to a page, select a PDF fragment and copy its reference, and correct a transcript. Open a board, pan, open a card, and roll dice in its chat. Check that board items cannot be edited, that the local helper route explains why it is unavailable, and that no page scrolls sideways. |
| 10 | Repeat use | After a real session, return to the saved materials and use them to prepare another session. |
| 11 | House rules | Link a replacement page to a published entry or passage with a Replaces reference. Find the local version first in that campaign and open the original when authorized. Check that another campaign does not automatically use the replacement. |
| 12 | Random tables | Draw from a weighted table and open the linked card. An empty table produces no draw and an explanation. |
| 13 | Access revocation and export | Revoke a member, then verify they cannot open the workspace's materials by link or search. Export the workspace and check that record IDs and relations survive. |
| 14 | AI access | Connect an AI API key and run a summary. Without AI access, recognition and summaries explain how to enable it, and exact search still works. |
| 15 | Board chat and dice | Open chat on a private and a shared board. Verify each audience, the hidden form, both menu actions, `/roll`, and a direct roll with a modifier. Check keyboard focus, the roll filter, and that an invalid expression remains editable with no published message. Pin the form, reload, and open another board. Verify the pin for the same member and space, its isolation across members and spaces, and unpinning. A workspace with the module off has plain chat. |

## Measures

- Time to reach and verify a source passage.
- Share of search tasks completed successfully.
- Number of switches between tools.
- Completeness of the import.
- Access errors, including any disclosure of restricted material.
- Time spent correcting the recap.
- Whether the GM returns to the product for the next session.

Compare search time and tool switches with equivalent tasks in the GM's current workflow. Record observations and measurements from MVP trials. The product brief does not define numeric acceptance thresholds.

Source: V. A. Smolkin, *Product Design* (2026), pp. 11–12.
