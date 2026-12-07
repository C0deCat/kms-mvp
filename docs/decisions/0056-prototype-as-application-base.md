# 0056. A Desktop Prototype That Becomes the Application, with Acceptance from Its Tests

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

Every MVP screen is Accepted on its artboards ([ADR 0025](0025-acceptance-on-artboards.md)). The behavior the artboards cannot show is recorded as `SPECIFIED`: transitions, focus and keyboard order, timing, persistence, and failure handling. There are 102 such items for the desktop layout and about 30 for the phone. ADR 0025 left them for the working release. In chat, the user asked for the next stage: a prototype to see the design in motion and to finish GOST R ISO 9241-110-2016 acceptance of the specified behavior. The user set four conditions: no backend or database, only mocks; the React ecosystem; the prototype becomes the base of the real application; and only the desktop layout is in scope.

## Decision

- Build a desktop prototype in `apps/web` with mocked data behind a real API boundary. It is not a throwaway: its structure, components, and contracts become the application's frontend, and the mocks are replaced by a backend later. The stack is [ADR 0057](0057-prototype-stack.md), and the component source is [ADR 0058](0058-kms-catalog-typescript-package.md).
- Every desktop `SPECIFIED` item gets an ID in the [specified behavior registry](../prototype/specified-behaviors.md). Each item is verified by an automated Playwright test whose title starts with the ID, by a recorded manual walkthrough, or is left for the release when it depends on a real server.
- Tests come first, then acceptance. `$iso-9241-dialogue-review` reads the test results as its evidence:
  - a passing test, confirmed by a walkthrough of the same scenario, turns `SPECIFIED` into `PASS`;
  - a failing test turns it into `FAIL`, with its origin, and the screen goes to Changes Required until it is fixed;
  - a manual item gets `PASS` or `FAIL` from its recorded walkthrough with a Playwright trace or video;
  - a release item stays `SPECIFIED`.
- The canvas stays the design source. When the prototype reveals a design problem, the fix is a `$design-iteration` on the canvas first, then in the prototype. The prototype adds no visual pattern that is not a KMS Catalog component.
- Work runs in phases, one or two sessions each, in the [prototype plan](../plans/completed/2026-12-02-prototype.md). Each feature phase ends with tests and acceptance for its screens. The last phase runs the desktop parts of the [MVP validation scenarios](../product/mvp-validation.md) end to end.
- Phone `SPECIFIED` items stay as they are until the release.

## Alternatives

- A throwaway prototype in a prototyping tool or on the canvas with `is_interactive` boards. It would show motion, but focus order, timing, persistence and failures need real code, and none of it would carry over to the application.
- Acceptance once, after the whole prototype. Faster to build, but design problems would surface late.

## Consequences

- ADR 0025 still governs design acceptance on artboards. Its statement that no prototype is built no longer holds, and the Prototype column of the [design status](../design/screens.md#design-status) moves to Partial and Ready as phases finish.
- Iteration records gain a «Prototype acceptance» section per screen, linking the [acceptance matrix](../prototype/README.md#acceptance-matrix).
- The harness map covers `apps/`, `packages/`, `tests/e2e/` and `docs/prototype/`. The validator checks the registry.
- The dialogue review skill accepts the prototype and its test report as evidence.
