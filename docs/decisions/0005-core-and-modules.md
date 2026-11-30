# 0005. Build KMS as a General-Purpose Core with Modules

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The repository described KMS as a system for tabletop role-playing campaigns. The product design defines KMS as purpose-agnostic, with modules that add domain features and a TTRPG module that ships with it. Round 1 mockups treated sessions and rules as special entities, which does not fit that model.

## Decision

The core defines workspaces and four kinds of content: pages, databases, boards, and files. It also provides search and access control. A module never adds another kind of content. It can contribute workspace templates, database and page templates, reference roles, settings sections, and domain features. The TTRPG module ships with the first release and is the target of the MVP.

- Sessions are a database template from the TTRPG module.
- Rules are a folder in the file library and a section in the page tree, both created by the workspace template.
- Core actions keep their core names. Modules do not rename them in the first release.
- The core interface says “workspace” (“пространство”), not “campaign”.

The model is described under [Core and Modules](../product/overview.md#core-and-modules).

## Consequences

- The sidebar shows only core sections. Sessions appear among databases.
- Settings gain module sections, as decided in [ADR 0008](0008-settings-window.md).
- Round 2 mockups replace the campaign wording in the interface shell.
