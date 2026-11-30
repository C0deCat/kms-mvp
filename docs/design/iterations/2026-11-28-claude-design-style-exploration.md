# Claude Design Style Exploration

## Scenario and Baseline

A game master in an existing campaign opens the campaign workspace to search for a rule or NPC during play, check the next session, and reach recent material. The screen is the Campaign Workspace from the [screen map](../screens.md). Work moved from Figma to the [KMS MVP canvas](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri). By the user's decision, round 1 starts from three new directions and does not build on the Figma directions A, B, or C. The earlier [direction C refinement](2026-11-28-campaign-search-refinement.md) remains in the Figma archive for reference. No design system is installed yet. One will be created from the chosen style.

Each direction uses the same Russian copy, fictional campaign, navigation, recent materials, session plan, and linked database view. Campaign content, names, and page numbers are illustrative. The linked view “NPC сессии 14” applies the [record database model](../../product/overview.md#record-databases): a saved filter chip, a sort, the split New button with templates, typed property headers, relation chips, a select, a person, an edited time, and a count footer.

## Round 1

[Round 1 page](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#page-round-1)

| Direction | Idea | Organization | Signature move |
| --- | --- | --- | --- |
| [A. Catalog](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Main) | A library card catalog on warm card stock with an Oxford Navy shell. Source Serif 4 headings, IBM Plex Sans UI, IBM Plex Mono references. | Navy sidebar with the page tree, databases, boards, and materials. Search heading, recent materials beside the next session, and the linked view below. | Each material carries a call number such as “PHB 2024 с. 361” or “NPC 017”, separated by a Crimson Carrot rule like a catalog card. |
| [B. Reference](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round1-B) | An encyclopedic dictionary on white with black ink and rubricated red. Onest as a single family. | Black top bar with section tabs and a light contents column. A ruled search band, then dense two-column entries. | Recent material reads as dictionary entries: a bold headword, a small-caps type label, a short gloss, and a “см.” cross-reference. Relations in the table use the same arrow references. |
| [C. Run-through](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-Round1-C) | A stage manager's cue book in a dark theme for evening play. Commissioner as a single family, with Amber Flame as the cue light. | Labeled icon rail with a page and database panel. Search, then the running session, then the linked view beside recent material. | Session scenes form a cue rail. The current scene is lit amber, and the materials attached to it sit one click away. |

C shows Session 14 in progress, while A and B show it before the game. The difference is intentional: C demonstrates the play scene its dark theme is designed for.

Every direction uses real buttons, links, inputs, and labels. The campaign switcher is part of the search heading. The search field has a label and a Ctrl K hint. Table headers show property type icons. Tested text pairs reach at least 4.5:1, for example #5A5F6B on #F6F2EA at 5.73:1 in A, #C2400C on #FFFFFF at 5.21:1 in B, and #9FB2C8 on #10223A at 7.38:1 in C. The C search field border, #5A7DA6 on #10223A, reaches 3.75:1.

The `$impeccable` launcher was not run because its first run downloads a binary. The directions follow the skill's manual derivation and the Operate mode rules: the world contributes type, palette, density, and one signature move, while layout and controls stay standard.

## Feedback and Decisions

The user prefers direction A stylistically. Review of A raised product questions that changed the model before round 2:

- KMS is a general-purpose core extended by modules, and the TTRPG module ships with the first release. Sessions become a database template from that module, and rules become a folder and page section created by its workspace template. See [Core and Modules](../../product/overview.md#core-and-modules).
- An audio recording owns its transcript. A recap is generated as a draft summary and saved as a separate page. Summary instructions are deferred to [US-58](../../product/user-stories.md#us-58). See [Audio Recordings, Transcripts, and Summaries](../../product/overview.md#audio-recordings-transcripts-and-summaries).
- Settings form one window with Account, KMS, and Workspace sections, and modules add their own sections. The word “campaign” leaves the core interface. See [Settings](../../product/overview.md#settings).
- Users can comment on PDF fragments and reference them from pages, and both surface in search. A house rule is a page with a Replaces reference. See [PDF Fragments](../../product/overview.md#pdf-fragments) and [US-56](../../product/user-stories.md#us-56).
- The area under search is a personal, customizable home with widgets, and new members start from the workspace default. See [Workspace Home](../../product/overview.md#workspace-home) and [US-57](../../product/user-stories.md#us-57).
- The scope chips under the home search field go away. Type filters belong on the search results screen.

Round 2 will apply these decisions in style A after the additional MVP requirements from the architecture draft are reviewed.

## Verdict

Not applicable. This round is a user-led style comparison. Dialogue acceptance starts once the chosen style has an interactive prototype, as described in the [design workflow](../design-workflow.md).
