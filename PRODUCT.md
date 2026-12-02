# Product

<!-- impeccable:product-schema 1 -->

Product context for `$impeccable`, as decided in [ADR 0019](docs/decisions/0019-impeccable-product-context.md). It condenses the [product overview](docs/product/overview.md), the [user stories](docs/product/user-stories.md), and the [decision records](docs/decisions/README.md). When they disagree, those documents win, and this file is corrected.

## Platform

web

## Users

- **Primary: the game master (GM) of a long-running tabletop role-playing campaign.** The GM prepares sessions, runs the game, and records what happened. The critical moment is during play: the group is waiting, and the GM must find a rule or a campaign detail within seconds and verify it at the source, often without knowing its exact name or location.
- **Secondary: the players.** They read and edit the materials the GM grants them, keep private notes, and read on a phone away from the table.
- Users of the general-purpose core outside TTRPG are not a design target for the first release.

## Product Purpose

KMS is a knowledge management system with a general-purpose core and modules. The first release ships with the TTRPG module. Success means a GM with an existing campaign imports enough material to prepare, finds verified information during play, and saves the results in KMS, while the group keeps using Foundry and Discord for play and communication.

## Positioning

- **A verified answer during play.** One search covers every campaign material the member can access, including OCR text of scanned PDFs and audio transcripts. Each result shows its excerpt and source and opens the original passage. A house rule that replaces a rulebook passage ranks ahead of the original in its workspace.
- **A core with modules.** The core has four kinds of content: pages, record databases, boards, and files. Modules turn it into a tool for a specific job through templates, settings, and domain features, without adding kinds of content. The TTRPG module is the first.

## Operating Context

- The campaign cycle: migrate from a Notion export, organize knowledge, prepare a session, run the game, save the results from the recording, and continue. See the [campaign cycle](docs/product/overview.md#campaign-cycle).
- The GM's current tools are Notion for notes, Foundry or Miro for play, Discord for communication, local PDF rulebooks, and NoteKeeper for recordings. KMS replaces the knowledge work, not play or chat.
- Play happens in the evening, at a table or online, with KMS open next to the game.

## Capabilities and Constraints

- Browser application in Russian and English. Phones get a full layout, except the Notion import, the local helper and board editing ([ADR 0053](docs/decisions/0053-phone-layout-scope.md)).
- The interface uses core terms only. Module content may use domain words such as “кампания”. Terms are fixed in the [glossary](docs/design/glossary.md).
- Access control reaches pages, files, and individual blocks. Restricted material stays hidden in search, tables, canvases, exports, AI output, and direct links.
- External references are reference services defined by modules, such as 5etools in the TTRPG module. They are looked up with the query and linked, never imported or stored.
- Each member has a personal home of widgets, starting from the workspace default.
- Undecided: the payment provider for AI through a subscription, and post-MVP features listed in the [user stories](docs/product/user-stories.md).

## Evidence on Hand

- The problem statement comes from the author's own experience as a GM. Interviews with other GMs and MVP trials have not happened yet. Do not cite user research, usage numbers, or testimonials.
- All campaign content on the canvas, such as “Пепел Вейрмута”, its NPCs, and page numbers, is fictional and illustrative.

## Product Principles

- Speed at the table comes first. The path from a question to a verified source is the one to protect.
- Every answer shows where it comes from.
- The core stays general. A module adds templates and features, never new kinds of content or renamed core actions.
- A member sees only what they may access, everywhere.
- Personal arrangement over a fixed layout, with a sensible workspace default.

## Accessibility & Inclusion

WCAG 2.2 AA for every screen, as decided in [ADR 0018](docs/decisions/0018-accessibility-standard.md). Dialogue acceptance follows GOST R ISO 9241-110-2016 through the [dialogue review](.agents/skills/iso-9241-dialogue-review/SKILL.md).
