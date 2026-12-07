# 0058. KMS Catalog Source in a TypeScript Package

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

KMS Catalog lives in `design/system/project/components/`:
- a hand-written `bundle.js` of about 230 KB with 103 React components on `window.Kms`;
- `bundle.css`;
- an `index.d.ts` whose types are not checked.

The canvas and the published design system artifact load that bundle. Most components are presentational, with few callbacks. The application ([ADR 0056](0056-prototype-as-application-base.md)) needs typed modules and controlled, interactive components. A second copy of the components for the application would drift from the canvas.

## Decision

- The catalog source moves to `packages/ui/src/<Component>/`: TSX and its CSS, with the same `kms-*` class names. Tokens are generated from `design/system/project/tokens.json`.
- One build produces two outputs:
  - an ES module with types for `apps/web`;
  - an IIFE `bundle.js` and `bundle.css` that put `window.Kms` on the page with React as an external global.

  The IIFE output is written to `design/system/project/components/`, so the canvas, `design:install-ds`, and the published artifact work as before.
- `bundle.js`, `bundle.css` and `index.d.ts` in `design/system/project/components/` become build outputs. `design:check` fails when they differ from a fresh build.
- The port must not change any render. Playwright screenshots of every component preview and every desktop artboard before and after the port must match.
- Interactivity is added to the components as controlled props with backward-compatible defaults, such as `value` and `onChange`, `open` and `onOpenChange`, `onSelect`, and forwarded refs. A static artboard renders the same as before.
- The canvas runtime serves the React version of [ADR 0057](0057-prototype-stack.md) as a global bundle built in the workspace, because React 19 has no UMD build.
- `$design-system-component` changes components in `packages/ui`, builds them, and installs them on the canvas. The component `README.md` and `preview.html` files stay in `design/system/project/components/<Name>/`.

## Alternatives

- Load the existing `bundle.js` into the application through a global shim. Fast, but it keeps untyped, unmodular code at the base of the application.
- Port the catalog into the application and leave the canvas on the old bundle. Two sources that would drift.

## Consequences

- Phase 1 of the [prototype plan](../plans/completed/2026-12-02-prototype.md) is the port, with screenshot parity as its acceptance.
- The [canvas reference](../references/claude-design-canvas.md) and the [design workbench](../development/design-workbench.md) describe the new source and the build step once the port lands.
