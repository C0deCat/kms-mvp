# 0031. Give Files Their Own Access: Workspace, Folder, File

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

Screen 3 specified that an attachment follows the access of the page it is on, and that the file library can only narrow it (S-11 of the [note page](../design/iterations/2026-12-01-note-page.md#specified-behavior)). The independent review of screen 5 found this rule incomplete. It said nothing about a file attached to no page, a file attached to pages with different audiences, or the folder access that the file library artboards had started to show. While reviewing, the user decided that files are separate entities with their own access, as pages are.

## Decision

- A file's access does not depend on the pages it is attached to. Access is resolved in three levels, each overriding the one above it:
  1. The workspace default for files, set in workspace settings.
  2. The folder default, set in the folder's access settings. It applies to every file in the folder that has no setting of its own.
  3. The file's own setting, set in the file's access panel. It overrides the folder default in either direction, wider or narrower.
- The workspace owner can open every file ([ADR 0028](0028-workspace-owner-sees-all.md)).
- A page shows an attachment only to members who can open both the page and the file. For other members the attachment leaves no trace, as a restricted block does ([ADR 0027](0027-note-page-editor-and-restricted-blocks.md)). Members who see the attachment and can edit the page see a note naming who cannot see it, as for a linked view.
- Workspace access settings decide whether a member sees a folder in which they can open no files. The setting depends on whether the member may create folders: members with that right can be shown all folders, so they do not create duplicates, and members without it see only folders with files they can open. A hidden folder leaves no trace in the tree, counts, or search.

## Consequences

- S-11 of screen 3 is replaced: an attachment no longer inherits the page's access.
- The file library shows the effective access of each file, with «Как у папки» for files without a setting of their own. Folders get an access panel. The upload area names the access new files get from the folder.
- Settings › Workspace gains the default access for files and the folder visibility rule (screen 12).
