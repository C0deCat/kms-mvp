---
name: design-system-component
description: Add or change a TypeScript component in KMS Catalog, update its documentation and preview, and build and install the catalog on the local canvases. Use when an artboard needs a control, pattern, state or prop the catalog lacks.
---

# KMS Catalog Component

Artboards use KMS Catalog components ([ADR 0040](../../../docs/decisions/0040-agent-neutral-design-workflow.md)). The TypeScript source lives in packages/ui/src/. The tokens, documentation, previews, and generated canvas files live in design/system/project/. See the [catalog overview](../../../docs/design-system/kms-catalog.md), [colors](../../../docs/design-system/colors.md), and [ADR 0058](../../../docs/decisions/0058-kms-catalog-typescript-package.md).

## Before Writing

- Look for an existing component or prop. Read two comparable TSX components, their styles and types, and their README and preview.
- Record the decision to add a component in an ADR or in the ADR for the design iteration.

## Steps

1. **Component.** Put the implementation in packages/ui/src/<Name>/index.tsx. Use semantic HTML, existing catalog icons, and React useId for relationships between controls, labels, and messages. Follow the glossary for Russian interface copy.
2. **Types and export.** Add the component props to packages/ui/src/types.ts and export the component in packages/ui/src/index.ts. Preserve the static defaults when adding controlled props or callbacks. The build creates the window.Kms entry, canvas manifest, and declaration files.
3. **Styles.** Add the kms-* rules to the nearest catalog stylesheet. If a component needs its own stylesheet, add it to packages/ui/src/catalog.css in cascade order. Use tokens from design/system/project/tokens.json. Maintain WCAG 2.2 AA contrast and a minimum 24 px target, or 40 px for primary controls.
4. **Documentation and preview.** Update design/system/project/components/<Name>/README.md and preview.html. Keep the @dsCard group and height comment. Show the states used by artboards and update the catalog overview and design-system.json when relevant.
5. **Build and install.** Run npm run ui:build, then npm run design:install-ds without a version. These commands build the ESM package and the canvas files, then install the built global bundle on both local canvases.
6. **Check.** Run npm run ui:typecheck, npm run lint, npm run test:ui, npm run design:check, and npm run test:design. Render the preview with npm run design:shots -- --component <Name> and inspect it. For existing components, render the affected boards too.

Return to the design iteration after the local checks pass. Publish the catalog with the canvas at the milestone sync.
