# KMS MVP Project Instructions

This file is a map. The [harness map](docs/harness.md) lists where everything lives and how it is checked.

- Write and maintain all project documentation in English. Use the [product overview](docs/product/overview.md), [user stories](docs/product/user-stories.md), and [MVP validation scenarios](docs/product/mvp-validation.md) for product requirements and release checks. Their origins are summarized in [sources](docs/sources/README.md).
- Read the [decision records](docs/decisions/README.md) before changing requirements or the workflow. Record every new decision as a numbered ADR, including decisions made in chat.
- Start work from the [active plan](docs/plans/README.md) and keep its progress, current state, and next step up to date. Track unresolved findings in the [open findings](docs/plans/open-findings.md).
- Before changing a design, check the user role, scenario, MVP scope, and design status against the [screen map](docs/design/screens.md). Use the [glossary](docs/design/glossary.md) for interface terms and the [color palette](docs/design-system/colors.md) for components and colors.
- Design locally. Mockups, interactive states, and prototypes live in `design/canvas/`, and components and tokens in `design/system/`, as described in the [canvas reference](docs/references/claude-design-canvas.md). Claude Design is synced only at the end of a milestone ([ADR 0037](docs/decisions/0037-local-design-sync-at-milestones.md)). The Figma file is an archive of earlier directions. Use `$impeccable` during design.
- Follow the [design workflow](docs/design/design-workflow.md) for iteration scope, independent review when required, and final acceptance with [`$iso-9241-dialogue-review`](.agents/skills/iso-9241-dialogue-review/SKILL.md). Record coverage, verdict, and open findings, and repeat acceptance after fixes.
- Inspect, check, and test designs locally with the [design workbench](docs/development/design-workbench.md) (`npm run design`, `design:check`, `test:design`), and use its import and export commands for the milestone sync with Claude Design.
- Follow the [agent workflow](docs/development/agent-workflow.md) for harness checks and automatic local milestone commits. Run [`$doc-gardening`](.agents/skills/doc-gardening/SKILL.md) at milestones and before ending work that spans sessions.
