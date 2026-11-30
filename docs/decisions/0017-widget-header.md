# 0017. Give Home Widgets an Optional Title over Their Type and Source

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

Round 2 showed each home widget with a title and a gray line naming the widget type and source, for example “Под рукой” over “Закреплённые ссылки”. The convention was open finding F-07 and had to be settled before the widget components go into the design system.

## Decision

A widget header has an optional title and a secondary line.

- **Title.** The member sets it in the widget options. It uses the heading face.
- **Secondary line.** It names the widget type and its source or settings, for example “Первая запись · База «Сессии» · предстоящие, по дате”.
- **Without a title.** The widget type becomes the heading, and the secondary line keeps only the source or settings. The Recent materials widget in round 2 shows this case: “Недавние материалы” over “Все участники · все типы”.

## Consequences

- The design system's widget component has an optional title property.
- The [Workspace Home](../product/overview.md#workspace-home) section describes the header. F-07 is closed.
