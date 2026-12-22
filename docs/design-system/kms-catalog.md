# KMS Catalog Design System

KMS Catalog is the design system for the KMS interface in style A, as decided in [ADR 0021](../decisions/0021-kms-catalog-design-system.md). Components and styles live in `packages/ui/src/`. The [KMS Catalog artifact](https://claude.ai/artifact/9AEpfJdN1f33r4953XmyTJ) is built from `design/system/project/`, which contains tokens, previews, documentation, and the generated canvas files. The two canvases install copies in `design/canvas/project/ds/kms/` and `design/canvas-phone/project/ds/kms/`. [ADR 0058](../decisions/0058-kms-catalog-typescript-package.md) describes the two build outputs.

The [ChoicePicker component](../../design/system/project/components/ChoicePicker/README.md) supports single and multiple values, search, creation, removal, color choices and ordering. The host controls persistence and permissions. [ADR 0081](../decisions/0081-shared-choice-picker.md) describes the desktop interaction.

## Contents

- **Tokens.** `tokens.json` holds 47 colors in one light theme, including three board note fills,, 13 text styles in three families, 14 spacing steps, 7 radii, and 3 shadows. Every color token has a usage note with its tested contrast pairs. `tokens.css` is generated from it.
- **Components.** `components/bundle.js` defines `window.Kms` with 106 components: foundations (`Root`, `Icon`), actions (`Button`, `SplitButton`), search (`WorkspaceHeading`, `SearchField`, `SearchSummary`, `SearchFilters`, `SearchResult`, `SearchResults`, `Notice`), navigation (`Sidebar` with collapse and a fixed header and footer, `SidebarFooter`, `NavGroup`, `NavItem`, `AccountMenu`, `WorkspaceMenu`), the home (`HomeIntro`, `Widget`, `WidgetActionsMenu`, `CallNumberList`, `PinnedLinks`, `PagePreview`, `EditBar`, `StatusLine`, `Toast`, `AddWidgetPanel`), data (`RecordCard`, `DataTable`, `RelationChip`, `Select`, `ChoicePicker`, `PresetPicker`, `Avatar`, `Person`, `Chip`), states (`EmptyState`, `Skeleton`, `ConfirmDialog`), and pages (`Breadcrumbs`, `PageHeader`, `Block`, `QuoteBlock`, `RoleMenu`, `Attachment`, `ChildPages`, `LinkedView`, `Backlinks`, `BlockMenu`, `InsertMenu`, `AccessPanel`, `BlockAccessPopover`, `MobileBar`), phone (`MobileDrawer`, `BottomSheet`, `SheetActions`, `SheetMenu`, `KeyboardBar`), sign-in (`GoogleButton`, `AuthCard`, `WorkspaceList`), files (`FileState`, `FileAccess`, `FileTable`, `FilePeek`, `Dropzone`, `UploadQueue`, `PagePicker`), processing (`Dialog`, `DeviceStatus`, `ModeChoice`, `PairingCode`, `HelperWindow`, `CodeField`, `DeviceList`, `JobProgress`), record databases (`FilterBuilder`, `PropertyMenu`, `RecordPeek`, `PropertyList`, `TemplateMenu`), settings (`SettingsWindow`, `SettingRow`, `MemberList`, `AiConnection`, `SourceVersionList`), boards and dice (`BoardCanvas`, `BoardToolbar`, `BoardItem`, `ChatPanel`, `ChatMessage`, `ModuleBadge`, `DiceComposer`, `RollResult`, `DiceBlock`), and import, PDF and transcripts (`Field`, `AudienceChoice`, `Stepper`, `FieldMapping`, `ImportReport`, `TaskProgress`, `PdfViewer`, `FragmentActions`, `AudioPlayer`, `TranscriptTable`, `RecapDraft`). Each has `README.md` guidelines and a live `preview.html`. Props are typed in `components/index.d.ts`.
- **Brand book.** `README.md` gives content, visual, and iconography rules that name the tokens.

The local Catalog includes the Settings, record database and Session Plan updates. The [milestone plan](../plans/completed/2026-12-01-screens-04-08-12.md) records the pending Claude Design sync and the previously published versions.

The shared `DataTable` selection bar shows the selected count, bulk actions and clear control in both desktop and phone layouts. The desktop application also supplies the controlled filter and record peek callbacks. [ADR 0064](../decisions/0064-record-selection-actions.md)

Phone boards ([ADR 0053](../decisions/0053-phone-layout-scope.md)) put the class `kms-phone` on their root, which `phoneBoard()` in `tools/design/lib/artboard.js` does. Inside it, buttons, chips, fields, relation chips and standalone links get 44 px touch targets; links inside a sentence keep their size. Components with a different phone structure take `layout="phone"`. Menus, pickers and panels that open in a `BottomSheet` drop their own frame, heading and close button in that layout, since the sheet supplies them. In the phone `FilterBuilder`, each condition keeps the property, the operator and the remove button on one row and gives the value a full-width row. The root group has no extra frame. A leading rule marks an inset group.

The phone file library uses `FileTable` as a list of full-row links and `FilePeek` as a full page. The desktop file access editor can expand within `FilePeek`. `PdfViewer` wraps its toolbar, pins the selected-fragment action above the safe area, and supplies the outline content for a sheet. `TranscriptTable` uses divided rows, with the correction editor directly below its line. See the [phone files and recordings iteration](../design/iterations/2026-12-02-phone-files.md).

On phone boards, `BoardCanvas` preserves item positions and applies pan and zoom to the whole scene. `BoardToolbar` offers directional controls and Fit. `ChatPanel` fills a sheet and keeps the message row in view when the dice form opens. `DiceBlock` stacks its fields and retains the five latest rolls with their own block. See the [phone boards iteration](../design/iterations/2026-12-02-phone-boards.md).

On a phone, `SettingsWindow` renders linked section rows or one section. `AiConnection` stacks provider and model fields and offers the task's return link once the required model is available. See the [phone Settings iteration](../design/iterations/2026-12-02-phone-settings.md).

Screen 9 uses the viewport `BoardCanvas` with the board layout of `PageHeader`. Its overlay `ChatPanel` can show a hidden, temporary or pinned dice form. [ADR 0052](../decisions/0052-full-viewport-boards-and-dice-on-demand.md)

## Using It on the Canvas

An artboard links `ds/kms/tokens.css`, `ds/kms/components/bundle.css`, and `ds/kms/components/bundle.js` after the `support.js` line, wraps its content in `Kms.Root`, and mounts components with `x-import component-from-global-scope="Kms.<Name>"`. Arrays and objects go through `{{holes}}` from `renderVals()`. The [home on components](https://claude.ai/artifact/5P2RGfyZESU7QEJTtK6Nri#artboard-DS-Home) is the reference artboard.

## Updating It

Follow [`$design-system-component`](../../.agents/skills/design-system-component/SKILL.md) to add or change a component. In short:

1. Edit components and styles in `packages/ui/src/` and keep the previews in `design/system/project/components/` current. Run `npm run ui:build`, then `npm run design:install-ds` without a version to try the change locally. Check the result in the [design workbench](../development/design-workbench.md) with `npm run design:check` and `npm run test:design`.
2. At the milestone sync ([ADR 0037](../decisions/0037-local-design-sync-at-milestones.md)), publish the changed files to the design system artifact with `design/system` as the root. Send `design-system.json` last, with a new `lastChange`.
3. Reinstall on the canvas with `npm run design:install-ds -- --version <published version id>`. It copies `tokens.json`, `tokens.css`, `components/bundle.css`, and `components/bundle.js` into `ds/kms/` of both canvases and updates the `designSystems` record in each `canvas.json`. Publish the canvas copies as described in the [canvas reference](../references/claude-design-canvas.md).

At the start of the sync, compare the published files of both artifacts with the repository and read back anything that changed on claude.ai.

See [ADR 0059](../decisions/0059-shared-catalog-density.md) for the shared desktop and phone density changes.

[ADR 0060](../decisions/0060-collections-on-page-surface.md) sets file lists, database tables, and linked views on the page surface. Collection widgets use the inline appearance with a dashed reorder boundary in edit mode.
