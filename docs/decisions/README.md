# Decision Records

Architecture decision records (ADRs) explain why the project works the way it does. The process is defined in [ADR 0001](0001-record-decisions-as-adrs.md). Requirement documents describe the current state and link here for the reasons.

## Index

| ADR | Decision | Status |
| --- | --- | --- |
| [0001](0001-record-decisions-as-adrs.md) | Record decisions as numbered ADRs | Accepted |
| [0002](0002-claude-design-canvas-workspace.md) | Use the Claude Design canvas as the primary design workspace | Accepted |
| [0003](0003-single-source-skills.md) | Keep project skills in one source with Claude wrappers | Accepted |
| [0004](0004-notion-style-record-databases.md) | Model record databases on Notion with table views only | Accepted |
| [0005](0005-core-and-modules.md) | Build KMS as a general-purpose core with modules | Accepted |
| [0006](0006-recordings-transcripts-summaries.md) | Recordings own transcripts, and summaries are pages | Accepted |
| [0007](0007-pdf-fragments-and-house-rules.md) | Comment on and reference PDF fragments, and mark house rules with Replaces | Accepted |
| [0008](0008-settings-window.md) | Use one settings window with account, KMS, and workspace levels | Accepted |
| [0009](0009-personal-workspace-home.md) | Give each member a personal workspace home with a default | Accepted |
| [0010](0010-external-reference-lookup.md) | Look up external references instead of importing them | Accepted |
| [0011](0011-triage-architecture-draft-stories.md) | Triage the additional stories from the architecture draft | Accepted |
| [0012](0012-canvas-source-in-repository.md) | Keep the canvas source in the repository | Accepted |
| [0013](0013-style-direction-a.md) | Build round 2 on style direction A | Accepted |
| [0014](0014-harness-map-and-checks.md) | Describe the harness in a checked map | Accepted |
| [0015](0015-confirm-style-a.md) | Confirm style A as the KMS interface style | Accepted |
| [0016](0016-default-home-and-reset.md) | Set the default home from edit mode and confirm the reset | Accepted |
| [0017](0017-widget-header.md) | Give home widgets an optional title over their type and source | Accepted |
| [0018](0018-accessibility-standard.md) | Require WCAG 2.2 AA alongside the GOST dialogue review | Accepted |
| [0019](0019-impeccable-product-context.md) | Give $impeccable a product context file | Accepted |
| [0020](0020-home-edit-mode-and-widget-states.md) | Refine home edit mode and define widget states | Accepted |
| [0021](0021-kms-catalog-design-system.md) | Build the KMS Catalog design system from the round 2 artboards | Accepted |
| [0022](0022-collapsible-sidebar.md) | Make the sidebar collapsible with a fixed header and footer | Accepted |
| [0023](0023-reference-services.md) | Make reference services a core entity with module-defined instances | Accepted |
| [0024](0024-search-results.md) | Show search results as one ranked list with source badges | Accepted |
| [0025](0025-acceptance-on-artboards.md) | Accept dialogue on artboards and specify the behavior they cannot show | Accepted |
| [0026](0026-replaces-link-in-editor.md) | Create Replaces references in the editor and the PDF viewer | Accepted |
| [0027](0027-note-page-editor-and-restricted-blocks.md) | Edit pages in place and show restricted blocks only to their audience | Accepted |
| [0028](0028-workspace-owner-sees-all.md) | The workspace owner can view all content | Accepted |
| [0029](0029-canvas-page-per-screen.md) | One canvas page per screen | Accepted |
| [0030](0030-local-helper-pairing.md) | Pair the local helper with the account once | Accepted |
| [0031](0031-file-access-hierarchy.md) | Give files their own access: workspace, folder, file | Accepted |
| [0032](0032-recognition-routes-and-retries.md) | Recognize locally only on this computer and retry only on request | Accepted |
| [0033](0033-revoked-member-notes.md) | Keep a revoked member's personal notes in the workspace | Accepted |
| [0034](0034-local-design-workbench.md) | Render and check designs locally with our own runtime | Accepted |
| [0035](0035-publish-reviewed-screen-batch.md) | Publish screens 2, 6 and 11 together after local acceptance | Superseded |
| [0036](0036-components-for-import-pdf-transcript.md) | Build screens 2, 6 and 11 from KMS Catalog components | Accepted |
| [0037](0037-local-design-sync-at-milestones.md) | Design locally and sync Claude Design at milestone end | Accepted |
| [0038](0038-recordings-are-files-linked-from-template.md) | Recordings are ordinary files, linked from the session template | Accepted |
| [0039](0039-pdf-toolbar-contents-panel-recap-action.md) | PDF viewer toolbar and contents panel, recap action in the header | Accepted |
| [0040](0040-agent-neutral-design-workflow.md) | Agent-neutral design workflow | Accepted |
| [0041](0041-screens-04-08-12-milestone.md) | Screens 12, 4 and 8 as one sequential milestone | Accepted |
| [0042](0042-settings-window-catalog.md) | Compose the Settings window from Catalog components | Accepted |
| [0043](0043-record-database-catalog.md) | Build the record database dialogue from Catalog components | Accepted |
| [0044](0044-session-plan-catalog.md) | Use the record and editor components for session plans | Accepted |
| [0045](0045-ai-connection-provider-address-models.md) | AI connection: provider, address and a model per task | Accepted |
| [0046](0046-side-peek-half-screen-page.md) | Side peek as a half-screen editable page | Accepted |
| [0047](0047-screens-09-01-milestone.md) | Screen 9, screen 1 and the open findings as one milestone | Accepted |
| [0048](0048-gm-screen-board-per-session.md) | The GM screen is a board per session | Accepted |
| [0049](0049-board-chat-and-module-extensions.md) | Board chat with module extensions, and dice as a TTRPG extension | Accepted |
| [0050](0050-dice-block.md) | Dice block on pages | Accepted |
| [0051](0051-table-column-wrapping.md) | Names in tables stay on one line | Accepted |
| [0052](0052-full-viewport-boards-and-dice-on-demand.md) | Full-viewport boards and dice on demand | Accepted |
| [0053](0053-phone-layout-scope.md) | Phone layout scope | Accepted |
| [0054](0054-interim-sync-at-milestone-pause.md) | Interim sync when a long milestone pauses | Accepted |
| [0055](0055-separate-phone-canvas.md) | Phone boards on a separate canvas | Accepted |
| [0056](0056-prototype-as-application-base.md) | A desktop prototype that becomes the application, with acceptance from its tests | Accepted |
| [0057](0057-prototype-stack.md) | Prototype and application stack | Accepted |
| [0058](0058-kms-catalog-typescript-package.md) | KMS Catalog source in a TypeScript package | Accepted |
| [0059](0059-shared-catalog-density.md) | Compact layouts in shared KMS Catalog components | Accepted |
| [0060](0060-collections-on-page-surface.md) | Collections on the page surface | Accepted |
| [0061](0061-prototype-phase-design-acceptance.md) | Accept prototype phases against approved design and specifications | Accepted |
| [0062](0062-prototype-browser-and-interaction-evidence.md) | Require browser and interaction evidence for prototype acceptance | Accepted |
| [0063](0063-note-editor-continuation.md) | Keep an editable continuation at the end of a note | Accepted |
| [0064](0064-record-selection-actions.md) | Make record selection actions visible | Accepted |
| [0065](0065-page-database-acceptance-follow-up.md) | Record the page and database acceptance follow-up | Accepted |
| [0066](0066-task-acceptance-requirements.md) | Plan a project skill for collecting task acceptance requirements | Accepted |
| [0067](0067-specialist-input-to-task-acceptance.md) | Use specialist skills to inform one task acceptance record | Accepted |
| [0068](0068-validate-acceptance-records.md) | Validate the format of acceptance records in plans | Accepted |
| [0069](0069-phase-7-settings-pointers-preferences-board-images.md) | Point to the Settings window, apply existing preferences, and place board images from Files | Accepted |
| [0070](0070-phase-8-import-files-one-record.md) | Phase 8 as one record, a real Notion archive, and the open Files behavior | Accepted |
| [0071](0071-inline-slash-query-and-board-pointer.md) | Type the slash query in the block and handle board pointer drags | Accepted |
| [0072](0072-figma-html-mirror.md) | Hold an HTML-imported mirror of the canvases in Figma | Accepted |
| [0073](0073-own-batch-import-plugin.md) | Import the Figma mirror with our own batch plugin | Accepted |
| [0074](0074-search-service-mode.md) | Run search against a real service in a separate mode | Accepted |
| [0075](0075-search-service-stack.md) | Build the search service on FastAPI and PostgreSQL with pgvector | Accepted |
| [0076](0076-embedding-model-and-evaluation.md) | Use multilingual-e5-base in a local embedder and evaluate it before release | Accepted |
| [0077](0077-search-service-demo-profiles.md) | Identify search service callers by a demo sign-in cookie | Accepted |
| [0078](0078-semantic-cut-off-gate-and-band.md) | Keep semantic results by a gate, a band and a similarity floor | Accepted |
| [0079](0079-bilingual-search.md) | Evaluate Bilingual Passage Indexing on Unseen Topics | Accepted |
| [0080](0080-feature-prerequisites.md) | Prioritize MVP feature prerequisites | Accepted |
| [0081](0081-shared-choice-picker.md) | Share a configurable choice picker across database properties | Accepted |
| [0082](0082-desktop-mock-scenarios.md) | Prioritize seven desktop scenarios with mock services | Accepted |
| [0083](0083-rollups-and-home-reset.md) | Offer type-specific rollups and save a confirmed home reset immediately | Accepted |
| [0084](0084-category-b-test-backlog.md) | Cover all category B cases and fix only small defects | Accepted |
| [0085](0085-recaps-as-linked-pages.md) | Recaps are created from instructions and linked to the recording | Accepted |

## Writing an ADR

Copy this structure into `NNNN-<topic>.md` with the next free number. The validator checks the numbering, the title, the fields, the sections, and this index.

```markdown
# NNNN. Decision Title

- **Status:** Proposed
- **Date:** YYYY-MM-DD

## Context

## Decision

## Alternatives

## Consequences
```

The status is Proposed, Accepted, Deprecated, or `Superseded by [ADR NNNN](NNNN-topic.md)`. The Alternatives section is optional. The status in the index must match the file.
