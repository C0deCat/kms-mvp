# Notion Databases

A summary of the Notion database behavior used as the model for KMS record databases. The decision and its limits are in [ADR 0004](../decisions/0004-notion-style-record-databases.md), and the KMS model is in [Record Databases](../product/overview.md#record-databases). This page describes Notion as it was studied in November 2026.

## Sources

- [Intro to databases](https://www.notion.com/help/intro-to-databases)
- [Database properties](https://www.notion.com/help/database-properties)
- [Views, filters, sorts, and groups](https://www.notion.com/help/views-filters-and-sorts)
- [Relations and rollups](https://www.notion.com/help/relations-and-rollups)
- [Database templates](https://www.notion.com/help/database-templates)
- [Layouts](https://www.notion.com/help/layouts)
- [Export your content](https://www.notion.com/help/export-your-content)

## Behavior

- **Views.** A database can have many views shown as tabs. Each view has its own layout, filters, sorts, grouping, and visible properties. Notion layouts are table, board, list, gallery, calendar, timeline, chart, feed, map, and form. KMS uses only the table.
- **Toolbar.** Search, filter, sort, view settings, and a New button. The arrow next to New lists templates.
- **Table.** The title property is first and cannot be deleted. Hovering a row shows Open. Column headers show the property type icon and open a menu for rename, type, filter, sort, and hide. A `+` after the last column adds a property, and a row at the bottom adds a record. The footer computes per-column values such as count, sum, and percent checked. Columns resize, text can wrap, rows have a drag handle and a selection checkbox.
- **Filters and sorts.** Simple filters appear as chips under the toolbar. Advanced filters nest AND/OR groups. Several sorts apply in order.
- **Opening a record.** A record opens in a side peek, a center peek, or a full page. KMS uses the side peek with an expand control.
- **Record page.** Icon, optional cover, title, property list, and the page body. Each property is set to always show, hide when empty, or always hide.
- **Relations.** A relation links records in another database or the same one. It can be one-way or show a matching property in the target database. Related records appear as chips.
- **Rollups.** A rollup reads a property of related records and aggregates it, for example by counting, listing, summing, or showing the latest date.
- **Linked views.** A page can embed a view of an existing database with its own filters. Changes edit the source database.
- **Templates.** A database can have record templates that prefill properties and the body. One template can be the default.
- **Export.** Notion exports pages as Markdown and databases as CSV in a ZIP archive. Relations appear as page names or links, which the KMS import has to map back.

## Not Adopted for the First Release

Layouts other than the table, center peek, status, formula, button, unique ID, place, and verification properties, automations, and synced databases.
