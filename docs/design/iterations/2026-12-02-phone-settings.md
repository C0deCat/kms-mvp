# Phone Layout: Settings and AI Recovery

## Scenario and Baseline

Phase 7 of the [phone layout plan](../../plans/completed/2026-12-02-phone-layout.md) adapts screen 12 to 390 × 844 under [ADR 0053](../../decisions/0053-phone-layout-scope.md). The accepted desktop scenarios are in [Settings](2026-12-01-settings.md) and [AI connection](2026-12-02-ai-connection-and-peek.md). The comparison snapshot is `61d6132`. The last accepted desktop Settings change is `6bfdcfe`.

Vika opens Settings from Home, manages members and invitations, and checks workspace rules and export. Boris can manage his own account and preferences and read the workspace settings available to him. A member whose task needs AI can visit the account settings and return to its original context.

## Shaping

`$impeccable adapt` split the desktop window into a single-column list and full section pages. It placed account and KMS preferences before the workspace settings, put the dangerous confirmation in a bottom sheet, and stacked fields and model choices. The AI recovery page carries its source throughout validation and uses the same destination for the header Back link and the explicit return action once the required model is available.

## Links and Scope

| Flow | Representative local boards | Coverage |
| --- | --- | --- |
| Entry and roles | [Owner settings](../../../design/canvas-phone/project/DS-Settings-Phone.dc.html), [Member settings](../../../design/canvas-phone/project/DS-Settings-Phone-MemberList.dc.html), [Account](../../../design/canvas-phone/project/DS-Settings-Phone-Account.dc.html), [Helper](../../../design/canvas-phone/project/DS-Settings-Phone-Helper.dc.html) | Home and member drawer entry, full-page sections and return, personal profile and preferences, and computer-only helper. |
| Workspace | [General](../../../design/canvas-phone/project/DS-Settings-Phone-Workspace.dc.html), [Files](../../../design/canvas-phone/project/DS-Settings-Phone-Files.dc.html), [Export](../../../design/canvas-phone/project/DS-Settings-Phone-Export.dc.html), [Rule sources](../../../design/canvas-phone/project/DS-Settings-Phone-ModuleSource.dc.html) | Workspace updates, file rules, export start, progress, ready and retry, and rule sources, version saving and offline references. |
| Members | [List](../../../design/canvas-phone/project/DS-Settings-Phone-Members.dc.html), [Invite validation](../../../design/canvas-phone/project/DS-Settings-Phone-InviteError.dc.html), [Cancel invite](../../../design/canvas-phone/project/DS-Settings-Phone-InviteCancelledAsk.dc.html), [Revoke](../../../design/canvas-phone/project/DS-Settings-Phone-Revoke.dc.html), [Read-only roster](../../../design/canvas-phone/project/DS-Settings-Phone-MemberPeople.dc.html) | Send and cancel invitation, retain a failed address for correction, confirm or cancel revoke, and keep personal notes. |
| AI connection | [Connect](../../../design/canvas-phone/project/DS-Settings-Phone-AI.dc.html), [Key rejected](../../../design/canvas-phone/project/DS-Settings-Phone-KeyInvalid.dc.html), [Address error](../../../design/canvas-phone/project/DS-Settings-Phone-KeyUnreachable.dc.html), [Manual model](../../../design/canvas-phone/project/DS-Settings-Phone-ModelManual.dc.html), [Unsupported task](../../../design/canvas-phone/project/DS-Settings-Phone-ModelUnsupported.dc.html), [Member disconnect](../../../design/canvas-phone/project/DS-Settings-Phone-MemberAIDisconnect.dc.html) | Provider, address, key, checking, connected and disconnect confirmation. Task model selection, manual IDs and unavailable tasks. |
| Return after connecting | [Session audio](../../../design/canvas-phone/project/DS-Settings-Phone-AudioAIConnected.dc.html), [Standalone audio](../../../design/canvas-phone/project/DS-Settings-Phone-FileAI.dc.html), [Recap](../../../design/canvas-phone/project/DS-Settings-Phone-RecapAIConnected.dc.html), [Search](../../../design/canvas-phone/project/DS-Settings-Phone-SearchAI.dc.html) | Cancel to the origin, or return to the selected file, the same corrected transcript or the same search query after setup. |

Screen 12 has 59 new phone Settings artboards on the local canvas, with two additional recovery states on the audio and transcript pages. Publishing to Claude Design is scheduled for Phase 8.

## Decisions

- `SettingsWindow` uses the existing section groups and KMS Catalog controls on the phone. The member list omits owner-only settings, exports, invitation data and workspace write actions. [Settings composition](../../decisions/0042-settings-window-catalog.md) · [Phone layout scope](../../decisions/0053-phone-layout-scope.md)
- Audio and recap recover only when the connection has a model for that task. Search uses the same task-specific return. Phone connection checks use fixture responses. The typed key stays in the masked field through a failed preview check and is cleared after success. The preview makes no requests to providers. [AI connection model](../../decisions/0045-ai-connection-provider-address-models.md)
- Revoke confirmation explains what happens to material access and personal notes. Computer-only helper functions are described in KMS. [Revoked member notes](../../decisions/0033-revoked-member-notes.md) · [Phone layout scope](../../decisions/0053-phone-layout-scope.md)

## Independent Review

The reviewer compared the phone artboards and adjacent entry points against `61d6132` and exercised the main flows in Chromium.

| Review finding | Resolution |
| --- | --- |
| The section links wrapped into columns. | The owner and member lists now use one full-width row per section. |
| Invitations could advance with a malformed address and show success for a different recipient. | The form validates the entered address, retains a rejected value for correction and shows the actual accepted address in the pending row. Cancellation clears it in the preview. |
| The AI success button returned to the restored task while the header Back link returned to its missing-AI state. | Both controls now go to the restored task when a model supports it. Cancellation and unsupported models return to the missing-capability state. |
| The empty source state lacked an add action, and source version fields lacked a save action. | The source picker retains the chosen source and its save action persists the selected version in the current preview tab. |
| The address of the invite being cancelled was only in the inert backdrop. | The confirm sheet shows the actual pending address inside the dialog. |
| A member could connect a personal AI provider but had no disconnect path. The first confirmation returned to the sample provider when cancelled. | Owner and member connections open a sheet with the active provider. Cancel or Escape preserves the provider and selected models and restores focus to the trigger. Confirmation clears the connection and returns focus to the setup form. |

All 36 desktop Settings artboards match the comparison snapshot. The phone checks covered frame size, 44 px targets and horizontal overflow on 63 affected artboards. Chromium covered owner and member routes, invitation validation and cancellation, revocation, masked AI recovery, personal AI disconnect, source versions and role-specific markup.

## Specified Behavior

1. **Navigation and permissions.** From the list, open the section as a page and retain the list's position on return. An owner can edit workspace settings. Other members can view permitted settings and edit their own account and preferences. Check authorization again when saving settings, inviting members, revoking access or exporting.
2. **Members and export.** Keep the entered address through a validation failure. A successful send creates one pending invitation. Cancelling invalidates the unredeemed link. Confirming a revoke removes access and retains the member's personal notes. In the release, focus Cancel on opening a revoke sheet, restore focus to the trigger on cancel and announce the outcome when that trigger disappears. Export runs in the background, preserves IDs and relationships, resumes on reopen and offers the archive only to the authorized owner. Retry without altering workspace data.
3. **AI.** Validate the selected address and key with the provider's service before saving. Keep a failed draft in the masked fields and leave any current connection intact until a replacement passes. The service provides model availability and checks a manually entered model ID. Omit keys from logs, exports and generated artifacts. Settings opens in the context of the current recording, file or search query. Keep the selected file, transcript corrections and query while the member changes Settings. No recovery path starts recognition or recap automatically.
4. **Helper and source settings.** Show the local helper as available on a computer and allow server recognition when a speech model is configured. Persist source changes and workspace preferences through their authorized settings routes. Keep local search usable during an external reference outage.

## Dialogue Acceptance

| Status | GOST subclauses | Observation |
| --- | --- | --- |
| PASS | 4.3.1, 4.3.2, 4.3.4 | Sections, member actions, capabilities and export status appear at the relevant step. |
| PASS | 4.4.1, 4.4.3, 4.4.5, 4.5.2, 4.5.7 | Visible status and retry distinguish failed and connected states. Actions and return destinations are consistent with their current context. Cancel and Escape in either disconnect sheet preserve the provider and task models. |
| PASS | 4.6.4, 4.7.2, 4.7.3 | The member sees why a task or the helper is unavailable. The recovery paths retain the original fixture context. |
| PASS | 4.8.1, 4.8.3, 4.8.9, 4.8.10 | Fields explain and retain rejected inputs. Revocation describes the consequence and offers cancel. |
| SPECIFIED | 4.7.6, 4.8.2, 4.8.8, 4.9.1 | Server-side authorization, live provider validation, real file selection retention, assistive technology and durable persistence remain release checks. |

## Verdict

**Accepted locally** at commit `7365664`. Independent Chromium review and dialogue acceptance covered the owner and member Settings paths, invitations and access changes, export, the computer-only helper, workspace rules and AI task recovery. The reviewed phone states show no regressions against the accepted desktop scenarios. `npm run design:check` reported 508 artboards and 103 components, with zero errors or warnings. Chromium passed 11 focused Settings tests and all 634 tests in the full design suite. All 95 Settings screenshots rendered without issues. The staged documentation harness passed.

## Open Findings

The verified phone return paths close [F-26](../../plans/open-findings.md). Server-side behavior remains part of release verification.
