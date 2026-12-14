# Harness Map

The structure of the project's context harness: where each kind of knowledge lives and which rule keeps it correct. [AGENTS.md](../AGENTS.md) is the entry point. This map is the full layout. The reasons are in [ADR 0014](decisions/0014-harness-map-and-checks.md).

`python scripts/check-docs.py` enforces the map on every commit through the pre-commit hook. Every tracked file must match a row, and every row must match at least one tracked file. When you add a new kind of file, add a row here and, where it helps, a check in the validator.

## Layout

| Path | Purpose | Checks |
| --- | --- | --- |
| `AGENTS.md` | Entry point for every agent. A short map, not an encyclopedia. | At most 40 lines. Every document under `docs/` is reachable from it through links. |
| `CLAUDE.md` | Maps the instructions to Claude Code. | Imports `AGENTS.md`. |
| `README.md` | Overview for people. | Local links. |
| `PRODUCT.md` | Condensed product context for `$impeccable`, see [ADR 0019](decisions/0019-impeccable-product-context.md). | Local links. Doc gardening compares it with `docs/product/`. |
| `.gitattributes` | Line endings for hooks. | None. |
| `.githooks/*` | The pre-commit hook for the harness, catalog, and application checks. | None. |
| `.gitignore` | Keeps dependencies, test output, and screenshots out of Git. | None. |
| `.claude/launch.json` | The `design` and `web` server entries for the Claude desktop app's browser pane. | None. |
| `package.json`, `package-lock.json` | Node dependencies and scripts of the [design workbench](development/design-workbench.md). | None. |
| `eslint.config.mjs` | Lint rules for the catalog, prototype, and browser tests. | `npm run lint`. |
| `tsconfig.prototype.json` | TypeScript configuration for the prototype, contracts, and browser tests. | `npm run typecheck`. |
| `apps/web/*` | The desktop prototype, its routes, and its browser mock service. | Vite build, type checking, and Playwright. |
| `packages/corpus/*` | The PW4 search corpus: the PDF books, the shared PDF generator and the fragments exported from the prototype seed, see [ADR 0075](decisions/0075-search-service-stack.md). | `npm run corpus:check`, pytest `test_corpus.py`, and Vitest `apps/web/test/books.test.ts`. |
| `packages/contracts/*` | Mock API schemas and their inferred types. | Type checking and Vitest. |
| `packages/ui/*` | TypeScript, styles, tests, and build scripts for the [KMS Catalog](design-system/kms-catalog.md). | TypeScript, lint, Vitest, and the workbench check of generated files. |
| `services/search/*` | The PW4 search service: FastAPI API, embedder, indexer, evaluation sets and tests, see [ADR 0075](decisions/0075-search-service-stack.md). | pytest in `services/search/tests`. |
| `scripts/*` | The harness validator and Playwright acceptance matrix generator. | Validate the staged snapshot and match test names to registry IDs. |
| `tools/design/*` | The design workbench: local DC runtime, server, viewer, and CLI, see [ADR 0034](decisions/0034-local-design-workbench.md). | `npm run design:check` on every commit when Node is installed. |
| `tools/figma-import/*` | The Figma plugin that imports the exported boards by folder, see [ADR 0073](decisions/0073-own-batch-import-plugin.md). | `npm run figma:build` compiles `code.ts`. `npm run test:design` covers the plugin window. |
| `tests/design/*` | Playwright render tests for every artboard and component preview, and tests of the Figma export and plugin window. | `npm run test:design`. |
| `tests/e2e/*` | Desktop prototype behavior, accessibility, and interaction tests. | `npm run test:e2e`. |
| `.agents/skills/*` | Project skills, the single source for every runtime. | Each skill has a Claude wrapper with the same name and description. |
| `.claude/skills/*` | Thin Claude Code wrappers for project skills. | No orphan wrappers. |
| `docs/harness.md` | This map. | Coverage in both directions. |
| `docs/product/*` | Product overview, user stories, and validation scenarios. | Unique story IDs under release headings. Local links and anchors. |
| `docs/sources/*` | Summaries of the documents the requirements come from. | Listed in the sources index. |
| `docs/decisions/*` | Numbered ADRs and their index. | Sequential numbers, title, status, date, required sections, and a matching index row. |
| `docs/design/*` | Screen map, design workflow, glossary, and iteration records. | Every first-release story maps to a screen. Every screen has a design status row. Iteration records have a scenario and a verdict, and from 2026-12-02 a Shaping section. |
| `docs/design-system/*` | Design system documentation, currently the color palette. | Local links. |
| `docs/references/*` | Summaries of external tools and formats the work depends on. | Local links. |
| `docs/prototype/*` | The desktop prototype overview and the specified behavior registry, see [ADR 0056](decisions/0056-prototype-as-application-base.md). | Registry IDs are unique and well formed, and every row has GOST subclauses, a check of `auto`, `manual` or `release`, and a phase from 1 to 8. |
| `docs/plans/*` | Execution plans, the open findings list, and pilot records of workflow changes. | Active plans have the required sections and a commit that exists. Acceptance record tables in plans dated from 2026-12-05, and `ID \| Criterion` tables in any active plan, have ID, Criterion, Source and Verification in every row and unique IDs ([ADR 0068](decisions/0068-validate-acceptance-records.md)). Finding IDs are unique with allowed statuses. |
| `docs/development/*` | Agent workflow, checks, and commit rules. | Local links. |
| `docs/reports/*` | Factual report materials for study work, such as the PW4 LLM journal, evaluation and test map. | Local links. |
| `design/system/project/*` | Catalog tokens, previews, documentation, and generated canvas files, see [ADR 0058](decisions/0058-kms-catalog-typescript-package.md). | `design:check` verifies generated files. Doc gardening compares the published system and canvas copy with the repository. |
| `design/sync.json` | The last published version and commit of the canvas and the design system, kept by `design:export --mark` at each milestone sync ([ADR 0037](decisions/0037-local-design-sync-at-milestones.md)). | None. |
| `design/canvas/src/*` | Screen sources that generate artboards with the shared shell in `tools/design/lib/artboard.js`, see [ADR 0040](decisions/0040-agent-neutral-design-workflow.md). | `design:check` fails when a generated board differs from its source. |
| `design/canvas/project/*` | Source of the desktop Claude Design canvas, including the installed design system copy in `ds/kms/`. | `canvas.json` is valid. Boards and files match. Current pages avoid the glossary's forbidden phrases. `design:check` validates templates and the `ds/kms/` copy, and `test:design` renders every board. |
| `design/canvas-phone/project/*` | Source of the phone Claude Design canvas: boards whose name has a `-Phone` segment, with its own `canvas.json` and `ds/kms/` copy ([ADR 0055](decisions/0055-separate-phone-canvas.md)). | The same checks as the desktop canvas. `design:check` also fails when a board sits in the wrong canvas. |

## What the Validator Cannot Check

Whether a document still matches the published canvas or the user's latest decisions, whether external links still work, and whether the writing is clear. The [doc gardening skill](../.agents/skills/doc-gardening/SKILL.md) covers these at milestones.
