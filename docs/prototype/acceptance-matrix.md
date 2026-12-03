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
| S07-S1 | 4.7.2, 4.7.6 | 3 | NOT RUN | — |
| S07-S2 | 4.4.3, 4.5.3 | 3 | NOT RUN | — |
| S07-S3 | 4.5.3, 4.7.3 | 3 | NOT RUN | — |
| S07-S4 | 4.7.3, 4.8.9 | 3 | NOT RUN | — |
| S07-S5 | 4.8.9 | 3 | NOT RUN | — |
| S07-S6 | 4.8.9 | 3 | NOT RUN | — |
| S07-S7 | 4.7.3, 4.9.1 | 3 | NOT RUN | — |
| S07-S8 | 4.5.2 | 3 | NOT RUN | — |
| S07-S9 | 4.6.1 | 3 | NOT RUN | — |
| S07-S10 | 4.5.8, 4.7.6, 4.9.7 | 3 | NOT RUN | — |
| S07-S11 | 4.3.4, 4.8.1 | 3 | NOT RUN | — |
| S07-S12 | 4.5.2 | 3 | NOT RUN | — |
| S06-B1 | 4.4.3, 4.7.6 | 3 | NOT RUN | — |
| S06-B2 | 4.8.3 | 3 | NOT RUN | — |
| S06-B3 | 4.7.6 | 3 | NOT RUN | — |
| S06-B4 | 4.8.3, 4.3.4 | 3 | NOT RUN | — |
| S06-B5 | 4.4.3 | 4 | NOT RUN | — |
| S06-B6 | 4.3.4 | 3 | NOT RUN | — |
| S06-B7 | 4.7.2, 4.7.6 | 3 | NOT RUN | — |
| S06-B8 | 4.7.6 | 3 | NOT RUN | — |
| S06-B9 | 4.7.6 | 3 | NOT RUN | — |
| S06-B10 | 4.9.1 | 3 | NOT RUN | — |
| S06-B11 | 4.8.3 | 3 | NOT RUN | — |
| S03-S1 | 4.4.5, 4.7.6 | 4 | NOT RUN | — |
| S03-S2 | 4.4.5, 4.7.6 | 4 | NOT RUN | — |
| S03-S3 | 4.4.3, 4.8.3 | 4 | NOT RUN | — |
| S03-S4 | 4.7.3 | 4 | NOT RUN | — |
| S03-S5 | 4.7.3 | 4 | NOT RUN | — |
| S03-S6 | 4.3.4, 4.8.1 | 4 | NOT RUN | — |
| S03-S7 | 4.3.4 | 4 | NOT RUN | — |
| S03-S8 | 4.3.4 | 4 | NOT RUN | — |
| S03-S9 | 4.4.3 | 4 | NOT RUN | — |
| S03-S10 | 4.3.4 | 4 | NOT RUN | — |
| S03-S11 | 4.8.3 | 4 | NOT RUN | — |
| S08-B1 | 4.5.7, 4.7.6 | 4 | NOT RUN | — |
| S08-B2 | 4.7.6 | 4 | NOT RUN | — |
| S08-B3 | 4.7.2, 4.3.4 | 4 | NOT RUN | — |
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
