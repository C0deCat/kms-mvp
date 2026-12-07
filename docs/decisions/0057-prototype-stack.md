# 0057. Prototype and Application Stack

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

The desktop prototype becomes the application's frontend ([ADR 0056](0056-prototype-as-application-base.md)). The user asked for the React ecosystem and no backend for now. The specified behavior needs URL state, cancellable and retried requests, timing, offline queues, a block editor, a PDF text layer, and keyboard-heavy dialogs. The design workbench already uses Node, npm and Playwright.

## Decision

- **Repository.** npm workspaces in the root `package.json`: `apps/web` (the application), `packages/ui` (KMS Catalog, [ADR 0058](0058-kms-catalog-typescript-package.md)), and `packages/contracts` (API schemas). The design workbench scripts stay in the root.
- **Build and language.** Vite and TypeScript in strict mode.
- **React 19.** If the canvas runtime cannot render the catalog on React 19 with screenshot parity, both stay on React 18.3 and this ADR records it.
- **Routing.** TanStack Router, for typed search parameters such as the search screen's `?ws&q&type` and for restoring state when returning from a source.
- **Server state.** TanStack Query for loading, errors, retries, cancellation and caching, the same over mocks and a real API.
- **Client state.** Zustand, only for per-person preferences such as the peek width, the dice pin, the pinned PDF contents and dismissed banners.
- **Forms.** React Hook Form with zod schemas from `packages/contracts`.
- **Mocks.** MSW 2 intercepts `fetch` and serves an in-memory database seeded from the canvas data, stored in IndexedDB with a reset. A development-only scenario panel and the `?scenario=` URL parameter set the role, latency and failures: no AI key, AI failure, reference service down, helper offline, offline, and save conflict. Realtime board chat between tabs uses `BroadcastChannel`.
- **Editor.** Tiptap (ProseMirror) with node views built from KMS Catalog blocks.
- **PDF.** pdfjs-dist with a CC-BY sample document.
- **Board.** The catalog's `BoardCanvas`.
- **Copy.** react-i18next. Russian is the default. English follows the search screen's copy table.
- **Tests.**
  - Vitest and Testing Library for units.
  - Playwright for end-to-end tests in `tests/e2e/`, with `@axe-core/playwright` for WCAG 2.2 AA and `page.clock` for timing.
  - A matrix script turns the Playwright JSON report into the acceptance matrix.
- **Quality.** ESLint with typescript-eslint and jsx-a11y, Prettier, and `tsc --noEmit`. The pre-commit hook runs them when Node is installed.

## Alternatives

- Next.js or Remix. Server rendering is not needed without a backend and would tie the frontend to a server choice made too early.
- React Router. It works, but its search parameters are untyped strings.
- Redux Toolkit. Heavier than the little client state the prototype keeps.
- Lexical or BlockNote for the editor. Lexical has a thinner ecosystem for block views; BlockNote brings its own visual design that conflicts with the catalog.
- Hand-written fake data in components. It would hide the loading and failure paths the acceptance must exercise.

## Consequences

- Phase 1 of the [prototype plan](../plans/completed/2026-12-02-prototype.md) moves the workspaces and the catalog. Phase 2 sets up the application and the test harness.
- Replacing the mocks with a backend means turning MSW off and implementing the same contracts.
