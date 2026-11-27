# Campaign Search Design Directions

## Scenario and Baseline

A game master in an existing campaign needs to find a rule during play and identify the original passage. The workspace opens with campaign-scoped search. This is the first Figma iteration. The [screen map](../screens.md) and [MVP validation scenarios](../../product/mvp-validation.md) define the agreed behavioral baseline.

This round covers the Campaign Workspace and Campaign Search comparison. Every direction uses the same Russian interface copy, fictional campaign, query, result order, and navigation. The results show a PDF passage, a page, and a board note. The [reference palette](../../design-system/colors.md) informs all three directions. The user will select or combine directions before the interactive prototype and component system are developed.

## Figma

[KMS MVP design file](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL)

| Direction | Workspace | Search results |
| --- | --- | --- |
| A. Spacious light layout with PT Serif headings and a horizontal recent-materials list | [Workspace A](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-95) | [Results A](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-220) |
| B. Oxford Navy and Amber Flame with a vertical recent-materials list | [Workspace B](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-496) | [Results B](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-622) |
| C. Compact light layout with color-coded material types and divided result rows | [Workspace C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-897) | [Results C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-1023) |

All six frames are editable and measure 1440 × 900. The comparison includes each workspace and its populated results state.

## Independent Navigation Review

The reviewer inspected the current renders of all six frames. The navigation and campaign controls passed the static review. The sidebar shows the page tree, databases, boards, files, and sessions. Active navigation follows the view. The selected campaign is explicit on both views. Each result shows its material type and source with a labeled action to open it. Campaign switching, source opening, return, and keyboard behavior require an interactive prototype.

## Dialogue Acceptance

**Verdict — Verification Needed.** The static comparison passed its visual checks. The interactive search and source-verification dialogue requires a prototype of the selected direction.

| Status | GOST subclause | Step and observation |
| --- | --- | --- |
| PASS | 4.3.2, 4.4.2, 4.4.5, 4.6.7 | Start a search. The heading, explanatory copy, campaign name, and labeled search action identify the task and its scope. |
| PASS | 4.4.1, 4.5.4, 4.5.7, 4.7.2 | Inspect results. The result view shows the query, campaign, result count, content filters, excerpts, source paths, and a direct source action. Page hierarchy and navigation labels stay consistent. |
| PASS | 4.9.1 | Read the Russian comparison frames. Types have text labels and distinct icons. The minimum contrast among the tested text pairs was 4.88:1 in A, 6.69:1 in B, and 5.87:1 in C. Search field borders have at least 3.03:1 against the surrounding canvas. |
| N/A | 4.8.10 | Compare search and source navigation, which are read-only actions in this scenario. |

The lowest tested text pair was the sidebar section label in A, using #62685C on #F1ECE1. In B it was the source path, using #ACC2DB on #14365E. In C it was the sidebar section label, using #43635A on #EBF3EF. The first render showed a long PDF excerpt crowding the source action in B. A shared excerpt revision and a repeat render cleared the crowding. Source actions use a forward chevron for internal navigation.

### Open Verification Findings

| Frame and step | GOST subclause | Status and origin | Evidence needed |
| --- | --- | --- | --- |
| [Workspace frames](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=0-1) to results, including switching campaign | 4.3.1, 4.4.3, 4.5.2 | NOT_VERIFIED. Initial baseline. Static frames show the scope and a matching result set. | Run a scripted search in two campaigns. Observe loading feedback and verify the results follow the selected campaign. |
| [Results frames](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=0-1) to source and back | 4.3.1, 4.5.2, 4.7.3 | NOT_VERIFIED. Initial baseline. The source action is visible. | Open the matching passage, then return to the same query and campaign context. |
| [Results frames](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=0-1) with no matches or unavailable 5etools | 4.4.3, 4.8.1, 4.8.3, 4.8.9 | NOT_VERIFIED. Initial baseline. Static comparison shows a populated result set. | Review distinct recovery states, then verify that valid input carries through recovery. |
| [Search controls](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=0-1) across both views | 4.5.5, 4.5.8, 4.7.6, 4.9.1 | NOT_VERIFIED. Initial baseline. Russian labels and visible controls are available. | Inspect the English copy after selection. Check focus, keyboard access, and user input in an artifact that supports them. |
