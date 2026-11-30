# 0009. Give Each Member a Personal Workspace Home with a Default

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

Round 1 placed recent materials, the next session, and a linked database view under the search field as fixed content. The user wants this area to be customizable and to come from templates.

## Decision

The area under the search field is a grid of widgets. Each member has a personal home. New members start from the workspace default, which the workspace template provides and editors can change. Template galleries can also offer home layouts. Widgets in the first release are a database view, the first record of a view, recent materials, a page preview, and pinned links. Widgets show only content the viewer can access. The model is described under [Workspace Home](../product/overview.md#workspace-home).

## Alternatives

- One shared home for the whole workspace. Rejected because players and the GM need different material at hand.

## Consequences

- The next session on the home screen is a First record widget over the Sessions database, not a special entity.
- [US-57](../product/user-stories.md#us-57) and screen 1 cover the home and its edit mode.
