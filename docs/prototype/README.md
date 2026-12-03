# Desktop Prototype

A desktop prototype of the MVP with mocked data. It becomes the base of the application ([ADR 0056](../decisions/0056-prototype-as-application-base.md)). It is used to see the design in motion and to finish dialogue acceptance of the behavior the artboards could only specify. The stack is [ADR 0057](../decisions/0057-prototype-stack.md), and KMS Catalog moves into a TypeScript package under [ADR 0058](../decisions/0058-kms-catalog-typescript-package.md). The work runs in the phases of the [prototype plan](../plans/active/2026-12-02-prototype.md).

## Layout

| Path | Holds |
| --- | --- |
| `apps/web/` | The application: router, shell, features per domain, accessibility helpers, and the MSW mocks with their seeded database and failure scenarios. |
| `packages/ui/` | KMS Catalog in TypeScript. It builds the ES module for the application and the `window.Kms` bundle for the canvas. |
| `packages/contracts/` | zod schemas and types of the API. |
| `tests/e2e/` | Playwright tests, one file per screen, titled with registry IDs. |

The folders appear as the phases build them.

The catalog workspace exports `@kms/ui` and `@kms/ui/styles.css`. Run `npm run ui:build` to build the application package and the canvas files from the same source. Run `npm run design:install-ds` to install the new canvas files locally.

## Specified Behavior and Tests

The [specified behavior registry](specified-behaviors.md) lists every desktop `SPECIFIED` item with an ID, its GOST subclauses, how it is checked, and its phase. A test title starts with the ID. One item can have several tests. A `manual` item is walked through in the prototype and recorded with a Playwright trace or video. A `release` item stays `SPECIFIED`.

## Acceptance Matrix

`npm run e2e:matrix` turns the Playwright JSON report into `docs/prototype/acceptance-matrix.md`: each registry ID with its tests, results and trace. Acceptance with `$iso-9241-dialogue-review` reads the matrix:

- a passing test, confirmed by a walkthrough, turns the item into `PASS`;
- a failing test turns it into `FAIL` with its origin;
- a manual item takes its status from the recorded walkthrough;
- a release item stays `SPECIFIED`.

Each screen's iteration record gets a «Prototype acceptance» section with the statuses, the verdict, and the commit of the matrix it used.
