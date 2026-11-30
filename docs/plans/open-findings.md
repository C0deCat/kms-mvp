# Open Findings

One list of findings and gaps that are not closed yet. Iteration records keep the details and evidence. When a finding is closed, change its status and link the record that closes it. The validator checks the IDs, statuses, and links.

| ID | Status | Area | Finding | Evidence needed | Source |
| --- | --- | --- | --- | --- | --- |
| F-01 | Open | Search | Switching the workspace and getting results that follow it is unverified. GOST 4.3.1, 4.4.3, 4.5.2. | Run a scripted search in two workspaces in the prototype. Observe loading feedback. | [Search directions](../design/iterations/2026-11-27-campaign-search-directions.md#open-verification-findings) |
| F-02 | Open | Search | Opening the source passage and returning to the same query and scope is unverified. GOST 4.3.1, 4.5.2, 4.7.3. | Open the passage from a result and return in the prototype. | [Search directions](../design/iterations/2026-11-27-campaign-search-directions.md#open-verification-findings) |
| F-03 | Open | Search | Empty results and the unavailable 5etools state are not designed. GOST 4.4.3, 4.8.1, 4.8.3, 4.8.9. | Design both states and check that valid input carries through recovery. | [Search directions](../design/iterations/2026-11-27-campaign-search-directions.md#open-verification-findings) |
| F-04 | Open | Search | English copy, focus, and keyboard access of the search controls are unverified. GOST 4.5.5, 4.5.8, 4.7.6, 4.9.1. | Check the English copy, focus order, and keyboard use in the prototype. | [Search directions](../design/iterations/2026-11-27-campaign-search-directions.md#open-verification-findings), [Refinement](../design/iterations/2026-11-28-campaign-search-refinement.md#independent-review-and-dialogue-acceptance) |
| F-05 | Dropped | Figma | Moving directions A and B to an archive page in Figma is pending. | None. The whole Figma file is an archive since [ADR 0002](../decisions/0002-claude-design-canvas-workspace.md). | [Refinement](../design/iterations/2026-11-28-campaign-search-refinement.md#open-figma-file-organization) |
| F-06 | Open | Sources | The product design source has no summary in the repository. | Add a summary of the original to the [sources](../sources/README.md). | [Sources](../sources/README.md) |
| F-07 | Open | Home | Widget headers show a member-chosen title with the widget type and source beneath it, for example “Под рукой” over “Закреплённые ссылки”. The convention is unconfirmed. | Confirm the title and type convention with the user before building the widget components. | [Style exploration, round 2](../design/iterations/2026-11-28-claude-design-style-exploration.md#round-2) |
| F-08 | Open | Home | “Вернуть главную пространства” in edit mode replaces the member's layout without a confirmation or undo. GOST 4.8.3. | Design a confirmation or an undo for the reset and check it in the prototype. | [Style exploration, round 2](../design/iterations/2026-11-28-claude-design-style-exploration.md#round-2) |
| F-09 | Open | Home | How editors change the workspace default home is not designed. | Design the entry point and edit mode for the workspace default. | [Style exploration, round 2](../design/iterations/2026-11-28-claude-design-style-exploration.md#round-2) |

Statuses are Open, Closed, and Dropped. A Closed or Dropped finding stays in the table so its ID is not reused.
