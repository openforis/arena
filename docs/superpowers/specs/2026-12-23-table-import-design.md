# Table import, template download, and selected-row delete

## Purpose

Arena Web already imports CSV and Excel through Data → Data Import. Each row must carry the keys that identify the destination record and parent entities. For RCA forest traceability, users fill files outside Arena and then import thousands of rows into one open table. Repeating parent keys on every row is error-prone.

This spec adds in-table actions on the record editor: download an empty template for the open table, import into that table, and delete selected rows. The work reuses the existing flat-data import jobs and template export. It does not add a second importer.

Trello: [Import data directly into an Arena table](https://trello.com/c/o2cj94d7/30-import-data-directly-into-an-arena-table).

## Decisions

- Arena Web only. Arena Desktop reuse is out of scope.
- Full feature: template download, import with validation, and selected-row delete.
- Compact **Import / Export** menu beside the existing **+** on the table header.
- Empty template only. No export of current table rows.
- CSV and Excel, matching Data Import.
- Import dry-run first. Matching row keys may add, skip, or update. A match may be an intended update.
- Delete uses row checkboxes and Select all, then a count and confirmation. No separate Clear all control.
- Anyone who can already edit the record may use these actions, including `dataEditor` and `dataCleanser`. View-only users cannot. This replaces the earlier “data analyst and above” working rule.
- Hide all three actions on Enumerate tables.
- Manual **+** entry and the general Data Import screen stay unchanged.

## Scope

In scope:

1. Table header menu on `NodeDefEntityTable` for eligible tables.
2. Template download scoped to the open table, without parent-key columns.
3. Import into the open record, parent node, and table, with a validation report before write.
4. Batch delete of selected rows in the open table.
5. Server enforcement of edit permission, Enumerate, and destination scope.
6. Unit, integration, and e2e tests listed below.
7. User manual updates in English, French, and Spanish when the UI ships, plus `yarn ai:docs:update`.

Out of scope:

- Arena Desktop, mobile, and the general Data Import screen redesign.
- Export of current table rows.
- File attachments inside the import (`includeFiles`).
- Changing Enumerate behavior.
- A new survey role or permission flag.

## UI

`NodeDefEntityTable` currently shows the table label and, when `canAddNode` is true, `ButtonIconAdd`. Add an **Import / Export** menu next to that button.

Show the menu only when all of these are true:

- The record is in edit mode and the user can edit it.
- The table node definition is a multiple entity and `NodeDef.isEnumerate` is false.
- The user can add or delete rows in that table under the existing record-edit rules. If `canAddNode` is false only because the table is at its maximum count, Import data may still update existing rows, and Delete selected rows remains available.

Menu items:

1. **Download template (CSV)**
2. **Download template (Excel)**
3. **Import data**
4. **Delete selected rows** — enabled only when at least one row is selected

The table gains a checkbox column and a header Select all control. Checkboxes appear for users who can edit the table. Data-entry layout otherwise stays the same. Use existing house components (`Button`, `Menu`, `Checkbox`, `Modal` / dialog). Do not import MUI outside wrappers.

Import dialog:

1. User chooses a CSV or Excel file.
2. Client uploads with the existing chunked Data Import upload.
3. Client starts a dry-run job scoped to this record, parent, and table.
4. Dialog shows destination (record path and table name) and the report: add, skip, update, and errors.
5. Confirm stays disabled while the report has blocking errors.
6. On confirm, client starts the real import job and refreshes the record.

Delete dialog: show the selected-row count, then confirm. On success, refresh the table.

Action names follow the card text: download template, import data, delete selected rows. The menu splits template download into CSV and Excel. The earlier mockup used “Export Template”; the shipped labels are **Download template (CSV)** and **Download template (Excel)**.

## Architecture

Reuse:

| Concern | Existing code |
| --- | --- |
| Template export | `DataImportTemplateService.exportDataImportTemplate` |
| Chunked upload | `processChunkedFileForBackgroundMerge` |
| Dry run / import jobs | `DataImportValidationJob`, `DataImportJob`, `startFlatDataImportJob` |
| Job monitor | Existing job serialization and WebSocket job updates |
| Table UI | `webapp/components/survey/SurveyForm/nodeDefs/components/types/NodeDefEntityTable.tsx` |

New destination scope on the existing import path:

- `recordUuid` — open record
- `parentNodeUuid` — parent of the table rows
- `nodeDefUuid` — the table entity

When these are present:

- The file is not required to contain ancestor key columns.
- Every imported row is applied under that parent in that record.
- The job must reject a file whose destination does not match the open record.
- Matching uses the table’s own key attributes among sibling rows under that parent.

When these are absent, Data Import keeps today’s survey-wide key matching.

Template download for the table uses the same `nodeDefUuid` and omits ancestor key columns. Row key columns stay.

Delete is a record update, not `deleteExistingEntities` on the import job. The client sends the selected node UUIDs. The server verifies they belong to the open record and table, checks edit permission, deletes those nodes, and returns the updated record.

API shape (exact route names can follow existing `data-import` and record-update routes):

- `GET` table template: survey, cycle, `nodeDefUuid`, optional `recordUuid` / `parentNodeUuid`, `fileFormat`
- `POST` table import dry-run and import: same destination fields plus file
- `POST` or record-nodes delete: `recordUuid`, `nodeDefUuid`, `nodeUuids[]`

Authorization: reuse `recordEdit` (and the existing record ownership / step rules). Do not add a new auth group check.

## Data flow

Download template:

1. User opens Import / Export → Download template.
2. Server builds the template for the table without parent keys.
3. Browser downloads the chosen CSV or Excel file.

Import:

1. User chooses Import data and a file.
2. Upload, then dry-run with destination scope.
3. Classify each row:
   - **Add** — no sibling with the same table key
   - **Update** — sibling exists with the same table key and at least one imported value differs
   - **Skip** — sibling exists with the same table key and every imported value is unchanged
   - **Error** — bad header, missing required key, duplicate key in the file, type error, or validation failure
4. Duplicate keys inside the file are errors. A missing required key is an error, not a skip.
5. User confirms. Real job writes adds and updates. `abortOnErrors` stays true: any error rolls back.
6. Client reloads the record and shows the table.

Delete:

1. User selects rows or Select all.
2. Delete selected rows → confirmation with count.
3. Server deletes those nodes in the record.
4. Client refreshes the table.

## Error handling

- Wrong headers, missing required keys, duplicate keys in the file, or invalid values: report them; do not write.
- Destination mismatch (file keys pointing at another record, if any key columns are present): reject the import.
- Enumerate table, view-only user, or non-editable record: hide the menu and reject the API.
- Empty delete selection: no-op.
- Import or delete job failure: show the existing job error UI; leave the table unchanged if the transaction aborted.
- Concurrent edit: use the existing record update / conflict behavior. Do not invent a new lock.

## Testing

Unit:

- Template columns omit ancestor keys and keep table keys.
- Dry-run classifies add / update / skip and flags in-file duplicate keys.
- Enumerate tables and view-only users are rejected.
- Batch delete removes only the selected node UUIDs in that table.

Integration:

- Scoped import dry-run and write against a real record with parent entities.
- Import without parent-key columns succeeds for the open record.
- Failed validation writes nothing.

E2E:

- Eligible user sees the menu; view-only user and Enumerate table do not.
- Download template, import with confirm, delete selected rows.

## UI gate note

Use the existing record-edit permission. Do not add a new role check. Hide the menu when the user cannot edit the record.
