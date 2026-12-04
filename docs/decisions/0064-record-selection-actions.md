# 0064. Make record selection actions visible

- **Status:** Accepted
- **Date:** 2026-12-04

## Context

The selected state of the desktop and phone database shows a count below the table. The existing selection specification calls for visible actions and a way to leave selection. [F-24](../plans/open-findings.md)

## Decision

- Show the selected count and «Отменить выбор» in a shared database selection bar. On desktop it sits above the rows. On the phone it stays at the bottom edge of the list viewport.
- Offer «Изменить свойство» and «Дублировать» for editable selections. Property changes are staged until Apply, and duplicates have new IDs. After a successful bulk action, clear selection and announce the result.
- Scope selection to the visible authorized rows. Readers have no selection or bulk editing controls.

## Consequences

The two selected artboards use the same KMS Catalog table pattern, and the desktop prototype exercises it under S04-B2. Phone interaction stays in the phone release scope.
