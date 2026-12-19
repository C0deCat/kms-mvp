# 0081. Share a configurable choice picker across database properties

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

The first F-48 editor used radio buttons and checkboxes, followed by separate add and save actions. The user supplied Notion references and confirmed the replacement behavior on 2026-12-19.

## Decision

Use one configurable KMS Catalog picker for single and multiple choices. Show individually colored, removable values alongside the search input. Enter confirms an option or creates one. Save each change immediately. Close on single selection and keep the list available for multiple selections. Provide an option color menu and reordering. Use the KMS palette.

## Consequences

Color and ordering belong to the property across rows. Keep record permissions and visibility filtering from [ADR 0065](0065-page-database-acceptance-follow-up.md). Escape dismisses the active menu or picker without undoing confirmed changes. Date editing keeps its explicit save action.
