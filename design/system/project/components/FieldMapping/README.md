# FieldMapping

FieldMapping shows how each Notion database becomes a KMS database: the Notion field, its type, and the KMS property. A row with `options` can be changed; a row without them is fixed, for example the title. Relations name the target database, which must be in the same import or already in the workspace. `skipped` lists what will not be imported and why, before anything is written.

Pass `onChange(databaseIndex, rowIndex, value)` to keep the selects in step with the application's state. Without it, the selects keep their initial values, as on the artboards.
