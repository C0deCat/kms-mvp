# Campaign Search Refinement

## Scenario and Baseline

A game master in an existing campaign needs to recognize the scope of search and find campaign material during play. Direction C from the [comparison](2026-11-27-campaign-search-directions.md) is the working style. The baseline is the C workspace and populated results reviewed in that iteration. The workspace previously displayed the campaign selector in the search controls, with an explanatory line under the heading.

## Decisions and Frames

- The campaign name and its dropdown are part of the search heading. The explanatory line was removed. The search field now shows “Поиск по материалам”. [Workspace C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-897)
- The populated results show the selected campaign and the submitted query in the search controls. [Results C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-1023)
- The database model follows the Notion pattern. A table shows typed properties, filters, and relations. Each row opens as an entity page. Both frames now use a table icon for the database entry. [Screen map](../screens.md)
- Sessions are individual tabletop play meetings within a campaign. The section brings together each meeting's plan and any recording, transcript, and recap added after play. [Screen map](../screens.md)

## Independent Review and Dialogue Acceptance

An independent reviewer checked both current Figma renders against the direction C baseline. The reviewer confirmed the inline selector, the shortened search placeholder, visible campaign scope on both frames, and the table icon. The review found no static navigation regressions.

| Status | GOST subclause | Evidence |
| --- | --- | --- |
| PASS | 4.3.2, 4.4.2, 4.4.5 | The heading and campaign control form one group. The campaign name, chevron, and search field are visible without a second instruction line. [Workspace C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-897) |
| PASS | 4.5.4, 4.5.7 | Both sidebars pair the database label with a table icon. Results continue to identify the campaign and query. [Workspace C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-897) · [Results C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-1023) |
| PASS | 4.9.1 | Contrast was 12.80:1 for the heading (#18322C on #F4F8F6), 6.61:1 for the campaign name (#155B45 on #DCEDE4), and 7.20:1 for the placeholder (#415D54 on #FFFFFF). [Workspace C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-897) |
| NOT_VERIFIED | 4.3.1, 4.5.2, 4.5.8, 4.7.3, 4.7.6 | Campaign switching, focus, search submission, and return with the same scope and query require an interactive prototype. These gaps carry over from the comparison. [Workspace C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-897) · [Results C](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL?node-id=2-1023) |

**Verdict — Verification Needed.** The static refinement passed. Interactive evidence is still required for dialogue acceptance.

## Open Figma File Organization

Moving directions A and B off the working page is pending. The Figma MCP Starter quota blocked the move. The in-app browser opened the file with view-only access, and browser control could not continue in Firefox. Once edit access is available, move both directions and their working components to an archive page and verify that the working page contains direction C. [Figma file](https://www.figma.com/design/CCM0wNoo80ouWf3q28pivL)
