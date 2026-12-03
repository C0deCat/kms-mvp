# Prototype Acceptance Matrix

This table is generated from the [behavior registry](specified-behaviors.md) and the local Playwright JSON report. Run the tests to regenerate traces under test-results/e2e/. The screen records give the dialogue review verdicts.

| ID | GOST | Phase | Result | Playwright evidence |
| --- | --- | --- | --- | --- |
| S13-S1 | 4.4.3, 4.7.6 | 2 | PASS | S13-S1 Google sign-in keeps focus, recovers from closure and failure, and returns to the deep link (passed) — `test-results/e2e/screen-13-S13-S1-Google-si-aa217-nd-returns-to-the-deep-link/trace.zip` |
| S13-S2 | 4.3.4, 4.8.2 | 2 | PASS | S13-S2 invitation verifies the account, is single-use, and opens the workspace home (passed) — `test-results/e2e/screen-13-S13-S2-invitatio-18bca-nd-opens-the-workspace-home/trace.zip`<br>S13-S2 an invitation expires at seven days and declines and cancellations invalidate it (passed) — `test-results/e2e/screen-13-S13-S2-an-invita-4f0d6-cancellations-invalidate-it/trace.zip`<br>S13-S2 an owner cancellation invalidates a previously working invitation (passed) — `test-results/e2e/screen-13-S13-S2-an-owner--c653a-eviously-working-invitation/trace.zip` |
| S13-S3 | 4.3.4, 4.8.2 | 2 | PASS | S13-S3 revocation applies to an open tab on save and removes the workspace from links, search and the switcher (passed) — `test-results/e2e/screen-13-S13-S3-revocatio-c5713-nks-search-and-the-switcher/trace.zip`<br>S13-S3 a revoked member with an unsaved draft sees the warning on the next navigation (passed) — `test-results/e2e/screen-13-S13-S3-a-revoked-187f9-ning-on-the-next-navigation/trace.zip` |
| S13-S4 | 4.3.4 | 2 | PASS | S13-S4 expired links and denied workspaces do not expose private metadata (passed) — `test-results/e2e/screen-13-S13-S4-expired-l-bca65-not-expose-private-metadata/trace.zip` |
| S01-B1 | 4.7.2, 4.7.6 | 2 | PASS | S01-B1 the workspace switcher follows keyboard and outside-click focus and changes the search scope (passed) — `test-results/e2e/screen-01-S01-B1-the-works-efe77-nd-changes-the-search-scope/trace.zip` |
| S01-B2 | 4.7.2, 4.8.3 | 2 | PASS | S01-B2 creation holds the dialog open, preserves the form on failure, and focuses the new heading (passed) — `test-results/e2e/screen-01-S01-B2-creation--dcd75-and-focuses-the-new-heading/trace.zip` |
| S01-B3 | 4.9.1 | 2 | PASS | S01-B3 the confirmation and welcome banners persist dismissal per member and workspace (passed) — `test-results/e2e/screen-01-S01-B3-the-confi-5df54-al-per-member-and-workspace/trace.zip` |
| S07-S1 | 4.7.2, 4.7.6 | 3 | PASS | S07-S1 switches workspace, preserves type, and clears workspace tags (passed) — `test-results/e2e/screen-07-S07-S1-switches--53a25-e-and-clears-workspace-tags/trace.zip` |
| S07-S2 | 4.4.3, 4.5.3 | 3 | PASS | S07-S2 shows the skeleton after 300 ms and announces the replaced list (passed) — `test-results/e2e/screen-07-S07-S2-shows-the-1e33e-announces-the-replaced-list/trace.zip` |
| S07-S3 | 4.5.3, 4.7.3 | 3 | PASS | S07-S3 cancels slow workspace search and appends late references (passed) — `test-results/e2e/screen-07-S07-S3-cancels-s-9be4a-and-appends-late-references/trace.zip` |
| S07-S4 | 4.7.3, 4.8.9 | 3 | PASS | S07-S4 returns to the opened result with filters and expanded text (passed) — `test-results/e2e/screen-07-S07-S4-returns-t-c888f-h-filters-and-expanded-text/trace.zip`<br>S07-S4 restores workspace results and resumes reference lookup after a quick source open (passed) — `test-results/e2e/screen-07-S07-S4-restores--b4b6e-p-after-a-quick-source-open/trace.zip` |
| S07-S5 | 4.8.9 | 3 | PASS | S07-S5 retries the reference service while workspace results stay mounted (passed) — `test-results/e2e/screen-07-S07-S5-retries-t-76cf6-kspace-results-stay-mounted/trace.zip` |
| S07-S6 | 4.8.9 | 3 | PASS | S07-S6 corrects the query and clears the type without losing the query (passed) — `test-results/e2e/screen-07-S07-S6-corrects--3eb91-pe-without-losing-the-query/trace.zip` |
| S07-S7 | 4.7.3, 4.9.1 | 3 | PASS | S07-S7 connects the mock AI key and limits settings actions to editors (passed) — `test-results/e2e/screen-07-S07-S7-connects--02988-settings-actions-to-editors/trace.zip`<br>S07-S7 remembers notice dismissal per member and restores it from workspace settings (passed) — `test-results/e2e/screen-07-S07-S7-remembers-9027f--it-from-workspace-settings/trace.zip` |
| S07-S8 | 4.5.2 | 3 | PASS | S07-S8 marks cross-language matches in both directions (passed) — `test-results/e2e/screen-07-S07-S8-marks-cro-c79d8--matches-in-both-directions/trace.zip` |
| S07-S9 | 4.6.1 | 3 | PASS | S07-S9 gives a spelling tip for empty search without AI (passed) — `test-results/e2e/screen-07-S07-S9-gives-a-s-fee0a-for-empty-search-without-AI/trace.zip` |
| S07-S10 | 4.5.8, 4.7.6, 4.9.7 | 3 | PASS | S07-S10 skips the sidebar and selects the query with the keyboard (passed) — `test-results/e2e/screen-07-S07-S10-skips-th-aa824-the-query-with-the-keyboard/trace.zip` |
| S07-S11 | 4.3.4, 4.8.1 | 3 | PASS | S07-S11 omits restricted sources and ranks house rules first across sorts (passed) — `test-results/e2e/screen-07-S07-S11-omits-re-3b506-se-rules-first-across-sorts/trace.zip`<br>S07-S11 revalidates an open search after access is revoked in another tab (passed) — `test-results/e2e/screen-07-S07-S11-revalida-677fd-s-is-revoked-in-another-tab/trace.zip` |
| S07-S12 | 4.5.2 | 3 | PASS | S07-S12 records the English search copy and layout walkthrough (passed) — `test-results/e2e/screen-07-manual-S07-S12-r-3b21e-copy-and-layout-walkthrough/trace.zip` |
| S06-B1 | 4.4.3, 4.7.6 | 3 | PASS | S06-B1 follows the search hit, focuses the passage, and returns to the search (passed) — `test-results/e2e/screen-06-S06-B1-follows-t-1bf92-e-and-returns-to-the-search/trace.zip` |
| S06-B2 | 4.8.3 | 3 | PASS | S06-B2 S06-B11 rejects invalid page numbers and opens contents destinations (passed) — `test-results/e2e/screen-06-S06-B2-S06-B11-r-bcdac-opens-contents-destinations/trace.zip` |
| S06-B3 | 4.7.6 | 3 | PASS | S06-B3 selects a region with the keyboard and clears it with Escape (passed) — `test-results/e2e/screen-06-S06-B3-selects-a-e0a96-d-and-clears-it-with-Escape/trace.zip` |
| S06-B4 | 4.8.3, 4.3.4 | 3 | PASS | S06-B4 S06-B7 retains selection and draft across retry, then cancels and restores focus (passed) — `test-results/e2e/screen-06-S06-B4-S06-B7-re-622fd--cancels-and-restores-focus/trace.zip`<br>S06-B4 shares group comments only with file readers and keeps private comments with their author (passed) — `test-results/e2e/screen-06-S06-B4-shares-gr-073fb--comments-with-their-author/trace.zip` |
| S06-B5 | 4.4.3 | 4 | PASS | S06-B5 copying a PDF region restores the same rectangle after paste and reopening (passed) — `test-results/e2e/phase-4-follow-up-S06-B5-c-000d7-e-after-paste-and-reopening/trace.zip`<br>S03-S9 S06-B5 PDF copy reports success, pastes an excerpt and sets Replaces explicitly (passed) — `test-results/e2e/screen-03-S03-S9-S06-B5-PD-ba10c-nd-sets-Replaces-explicitly/trace.zip` |
| S06-B6 | 4.3.4 | 3 | PASS | S06-B6 clears selected content after document access is lost (passed) — `test-results/e2e/screen-06-S06-B6-clears-se-4abc8-ter-document-access-is-lost/trace.zip` |
| S06-B7 | 4.7.2, 4.7.6 | 3 | PASS | S06-B4 S06-B7 retains selection and draft across retry, then cancels and restores focus (passed) — `test-results/e2e/screen-06-S06-B4-S06-B7-re-622fd--cancels-and-restores-focus/trace.zip` |
| S06-B8 | 4.7.6 | 3 | PASS | S06-B8 S06-B9 S06-B10 opens the tree, moves focus, and keeps pinning after reload (passed) — `test-results/e2e/screen-06-S06-B8-S06-B9-S0-3572b--keeps-pinning-after-reload/trace.zip` |
| S06-B9 | 4.7.6 | 3 | PASS | S06-B8 S06-B9 S06-B10 opens the tree, moves focus, and keeps pinning after reload (passed) — `test-results/e2e/screen-06-S06-B8-S06-B9-S0-3572b--keeps-pinning-after-reload/trace.zip` |
| S06-B10 | 4.9.1 | 3 | PASS | S06-B8 S06-B9 S06-B10 opens the tree, moves focus, and keeps pinning after reload (passed) — `test-results/e2e/screen-06-S06-B8-S06-B9-S0-3572b--keeps-pinning-after-reload/trace.zip` |
| S06-B11 | 4.8.3 | 3 | PASS | S06-B2 S06-B11 rejects invalid page numbers and opens contents destinations (passed) — `test-results/e2e/screen-06-S06-B2-S06-B11-r-bcdac-opens-contents-destinations/trace.zip` |
| S03-S1 | 4.4.5, 4.7.6 | 4 | PASS | S03-S1 desktop gutter and pointer reordering show a drop position and persist (passed) — `test-results/e2e/phase-4-follow-up-S03-S1-d-2895c-a-drop-position-and-persist/trace.zip`<br>S03-S1 keyboard moves between blocks and restores focus after the menu (passed) — `test-results/e2e/screen-03-S03-S1-keyboard--21305-stores-focus-after-the-menu/trace.zip`<br>S03-S1 Catalog block menu stays anchored and closes outside or from its handle (passed) — `test-results/e2e/screen-03-S03-S1-Catalog-b-508ba--outside-or-from-its-handle/trace.zip` |
| S03-S2 | 4.4.5, 4.7.6 | 4 | PASS | S03-S2 empty block and grouped commands insert lists, a citation, pages and a saved file (passed) — `test-results/e2e/phase-4-follow-up-S03-S2-e-4d439-tion-pages-and-a-saved-file/trace.zip`<br>S03-S2 slash combobox filters, inserts and preserves a cancelled slash (passed) — `test-results/e2e/screen-03-S03-S2-slash-com-0d5c6-preserves-a-cancelled-slash/trace.zip` |
| S03-S3 | 4.4.3, 4.8.3 | 4 | PASS | S03-S3 autosave, undo and ordered offline edits survive a concurrent save (passed) — `test-results/e2e/screen-03-S03-S3-autosave--1cce4-s-survive-a-concurrent-save/trace.zip` |
| S03-S4 | 4.7.3 | 4 | PASS | S03-S4 S03-S6 grant, revoke, and block audience produce different projections for named readers (passed) — `test-results/e2e/phase-4-follow-up-S03-S4-S-5d48b-ojections-for-named-readers/trace.zip`<br>S03-S4 access changes, inheritance, explicit override and moving a child (passed) — `test-results/e2e/screen-03-S03-S4-access-ch-1d563-override-and-moving-a-child/trace.zip` |
| S03-S5 | 4.7.3 | 4 | PASS | S03-S5 reader access panel contains their level and the page owner (passed) — `test-results/e2e/screen-03-S03-S5-reader-ac-6b441-ir-level-and-the-page-owner/trace.zip` |
| S03-S6 | 4.3.4, 4.8.1 | 4 | PASS | S03-S4 S03-S6 grant, revoke, and block audience produce different projections for named readers (passed) — `test-results/e2e/phase-4-follow-up-S03-S4-S-5d48b-ojections-for-named-readers/trace.zip`<br>S03-S6 S03-S8 semantic search, child dates, deleted markers and private backlinks respect visibility (passed) — `test-results/e2e/phase-4-visibility-S03-S6--b625b-acklinks-respect-visibility/trace.zip`<br>S03-S6 restricted blocks leave no trace in page, search, backlinks metadata or export (passed) — `test-results/e2e/screen-03-S03-S6-restricte-4f1db-acklinks-metadata-or-export/trace.zip` |
| S03-S7 | 4.3.4 | 4 | PASS | S03-S7 a house rule preserves the quote and hides inaccessible source details (passed) — `test-results/e2e/screen-03-S03-S7-a-house-r-0f638-inaccessible-source-details/trace.zip` |
| S03-S8 | 4.3.4 | 4 | PASS | S03-S6 S03-S8 semantic search, child dates, deleted markers and private backlinks respect visibility (passed) — `test-results/e2e/phase-4-visibility-S03-S6--b625b-acklinks-respect-visibility/trace.zip`<br>S03-S8 a locked personal note is visible to its author and owner and can be shared (passed) — `test-results/e2e/screen-03-S03-S8-a-locked--83ebb-and-owner-and-can-be-shared/trace.zip` |
| S03-S9 | 4.4.3 | 4 | PASS | S03-S9 S06-B5 PDF copy reports success, pastes an excerpt and sets Replaces explicitly (passed) — `test-results/e2e/screen-03-S03-S9-S06-B5-PD-ba10c-nd-sets-Replaces-explicitly/trace.zip`<br>S03-S9 a reference service entry pastes as a quote without a role (passed) — `test-results/e2e/screen-03-S03-S9-a-referen-e482d-s-as-a-quote-without-a-role/trace.zip` |
| S03-S10 | 4.3.4 | 4 | PASS | S03-S10 duplicate, convert, copy and direct block links preserve the audience (passed) — `test-results/e2e/screen-03-S03-S10-duplicat-5d1bc-links-preserve-the-audience/trace.zip` |
| S03-S11 | 4.8.3 | 4 | PASS | S03-S11 a 50 MiB file survives reload and downloads intact (passed) — `test-results/e2e/phase-4-visibility-S03-S11-60f02-reload-and-downloads-intact/trace.zip`<br>S03-S11 attachment size failure offers retry and file-level access persists (passed) — `test-results/e2e/screen-03-S03-S11-attachme-8cb24--file-level-access-persists/trace.zip` |
| S08-B1 | 4.5.7, 4.7.6 | 4 | PASS | S08-B1 session row opens a peek and template creates an outlined record (passed) — `test-results/e2e/screen-08-S08-B1-session-r-c4af8--creates-an-outlined-record/trace.zip` |
| S08-B2 | 4.7.6 | 4 | PASS | S08-B2 focused slash picker inserts a record by ID and restores focus one level at a time (passed) — `test-results/e2e/screen-08-S08-B2-focused-s-fed5b-s-focus-one-level-at-a-time/trace.zip` |
| S08-B3 | 4.7.2, 4.3.4 | 4 | PASS | S08-B3 linked view retains the plan, filters to the session and projects authorized records (passed) — `test-results/e2e/screen-08-S08-B3-linked-vi-2ec87-projects-authorized-records/trace.zip` |
| S08-B4 | 4.8.1, 4.8.3 | 6 | NOT RUN | — |
| S08-B5 | 4.7.2 | 7 | NOT RUN | — |
| S04-B1 | 4.5.7, 4.7.2 | 5 | NOT RUN | — |
| S04-B2 | 4.7.6, 4.9.1 | 5 | NOT RUN | — |
| S04-B3 | 4.7.2 | 5 | NOT RUN | — |
| S04-B4 | 4.3.4, 4.8.1 | 5 | NOT RUN | — |
| S04-B5 | 4.8.1, 4.8.3 | 5 | NOT RUN | — |
| S04-B6 | 4.7.6, 4.9.1 | 5 | NOT RUN | — |
| S04-B7 | 4.7.6 | 5 | NOT RUN | — |
| S04-B8 | 4.3.4 | 5 | NOT RUN | — |
| S05-S1 | 4.4.3, 4.7.3 | 6 | NOT RUN | — |
| S05-S2 | 4.4.3 | 6 | NOT RUN | — |
| S05-S3 | 4.3.4, 4.8.2 | 6 | NOT RUN | — |
| S05-S4 | 4.4.5, 4.7.6 | 6 | NOT RUN | — |
| S05-S5 | 4.4.5, 4.7.6 | 6 | NOT RUN | — |
| S05-S6 | 4.3.4, 4.8.2 | 6 | NOT RUN | — |
| S10-S1 | 4.4.3, 4.7.6 | 6 | NOT RUN | — |
| S10-S2 | 4.8.1, 4.8.10 | 6 | NOT RUN | — |
| S10-S3 | 4.4.3, 4.7.6 | 6 | NOT RUN | — |
| S10-S4 | 4.4.3 | 6 | NOT RUN | — |
| S10-S5 | 4.8.10 | 6 | NOT RUN | — |
| S10-S6 | 4.3.1 | 6 | NOT RUN | — |
| S10-S7 | 4.8.9 | 6 | NOT RUN | — |
| S10-B1 | 4.8.1, 4.8.3 | 6 | NOT RUN | — |
| S10-B2 | 4.4.3 | 6 | SPECIFIED | — |
| S11-B1 | 4.4.3, 4.7.6 | 6 | NOT RUN | — |
| S11-B2 | 4.8.3, 4.7.6 | 6 | NOT RUN | — |
| S11-B3 | 4.7.3, 4.8.9 | 6 | NOT RUN | — |
| S11-B4 | 4.8.1, 4.8.3 | 6 | NOT RUN | — |
| S11-B5 | 4.3.4 | 6 | NOT RUN | — |
| S11-B6 | 4.8.10, 4.7.6 | 6 | NOT RUN | — |
| S11-B7 | 4.4.3, 4.7.6 | 6 | NOT RUN | — |
| S11-B8 | 4.4.3 | 6 | NOT RUN | — |
| S09-B1 | 4.7.2 | 7 | NOT RUN | — |
| S09-B2 | 4.7.6 | 7 | NOT RUN | — |
| S09-B3 | 4.3.4 | 7 | NOT RUN | — |
| S09-B4 | 4.4.3 | 7 | NOT RUN | — |
| S09-B5 | 4.8.1, 4.8.3 | 7 | NOT RUN | — |
| S09-B6 | 4.3.4 | 7 | NOT RUN | — |
| S09-B7 | 4.7.2, 4.7.6 | 7 | NOT RUN | — |
| S09-B8 | 4.3.4 | 7 | NOT RUN | — |
| S09-B9 | 4.8.3, 4.8.9 | 7 | NOT RUN | — |
| S09-B10 | 4.9.1, 4.9.10 | 7 | NOT RUN | — |
| S09-B11 | 4.3.4 | 7 | SPECIFIED | — |
| S12-B1 | 4.7.6 | 7 | NOT RUN | — |
| S12-B2 | 4.8.1, 4.3.4 | 7 | NOT RUN | — |
| S12-B3 | 4.7.3 | 7 | NOT RUN | — |
| S12-B4 | 4.8.3, 4.3.4 | 7 | NOT RUN | — |
| S12-B5 | 4.8.2 | 7 | NOT RUN | — |
| S12-B6 | 4.8.9 | 7 | NOT RUN | — |
| S12-B7 | 4.8.1, 4.8.3 | 7 | NOT RUN | — |
| S12-B8 | 4.7.2, 4.6.1 | 7 | NOT RUN | — |
| S12-B9 | 4.3.4 | 7 | SPECIFIED | — |
| S02-B1 | 4.7.6 | 8 | NOT RUN | — |
| S02-B2 | 4.7.2, 4.8.3 | 8 | NOT RUN | — |
| S02-B3 | 4.8.3, 4.7.6 | 8 | NOT RUN | — |
| S02-B4 | 4.4.3, 4.8.1 | 8 | NOT RUN | — |
| S02-B5 | 4.3.1 | 8 | NOT RUN | — |
