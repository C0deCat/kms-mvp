---
name: design-system-component
description: Add or change a KMS Catalog component (bundle.js, bundle.css, types, README, preview) and install it on the local canvas. Use when an artboard needs a control, pattern, state or prop the catalog lacks, instead of drawing it in artboard markup.
---

# KMS Catalog Component

Artboards are built from KMS Catalog components ([ADR 0040](../../../docs/decisions/0040-agent-neutral-design-workflow.md)). When a screen needs something the catalog lacks, add it here first. The system lives in `design/system/project/`. Its overview is [kms-catalog.md](../../../docs/design-system/kms-catalog.md), and its colours are in [colors.md](../../../docs/design-system/colors.md).

## Before Writing

- Look for an existing component that a new prop or state would cover. Prefer extending it to adding a near-duplicate.
- Read two similar components as models: their function in `components/bundle.js`, their CSS block in `components/bundle.css`, their types in `components/index.d.ts`, and their `README.md` and `preview.html`.
- If you are adding a component rather than extending one, record the decision in an ADR, or in the ADR of the iteration that needs it.

## Steps

1. **Function.** In `components/bundle.js`:
   - Write `function <Name>(props)` with the `h(...)` helpers and `cx(...)`, and only the existing icons from `Icon` (add an icon path next to the others if you need one).
   - Use real elements: `button`, `a`, `input` with a `label`. Give icon-only buttons `ariaLabel`. Tie hints and errors with `aria-describedby`. Give ids from `React.useId`.
   - Write interface text in Russian and follow the glossary.
2. **Registration.** Add `{"name":"<Name>"}` to the `@ds-bundle` header comment on line 1, and add `<Name>` to the `window.Kms = { … }` export at the end of the file.
3. **Styles.** In `components/bundle.css`, add a `.kms-<name>` block:
   - Use only tokens from `tokens.css`: `var(--…)` for colours, spacing, radii and fonts.
   - Use no raw colours, except shadows that already follow the existing pattern.
   - Meet the contrast in WCAG 2.2 AA. Make hit targets at least 24 px, and 40 px for primary controls.
4. **Types.** In `components/index.d.ts`, add `export interface <Name>Props { … }` and `export declare function <Name>(…)`.
5. **Docs and preview.**
   - Write `components/<Name>/README.md`: one paragraph on what it is for, then its props and states in prose.
   - Write `components/<Name>/preview.html`, modelled on an existing preview. Keep the `@dsCard` group and height comment. Show the states screens use.
6. **Records.**
   - In `design-system.json`, set `lastChange`: `at` to now, and `note` to what changed and the ADR.
   - In [kms-catalog.md](../../../docs/design-system/kms-catalog.md), update the component count and list.
7. **Install locally.** Run `npm run design:install-ds` with no `--version`. That copies the system into `ds/kms/` of both canvases, `design/canvas/project/` and `design/canvas-phone/project/`, for local boards. The version is recorded at the milestone sync.
8. **Check.**
   - Run `npm run design:check`, then `npm run test:design` (component previews render without errors).
   - Run `npm run design:shots -- --component <Name>` and look at the screenshot.
   - When you changed an existing component, also shoot the screens that use it.

## After

Go back to the iteration (`$design-iteration`, step 4). The design system is published together with the canvas at the milestone sync (`$claude-design-sync`).
