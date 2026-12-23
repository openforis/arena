# Task 8 report — E2E coverage and user manual

## Status

**DONE** — E2E coverage, user manual (en/fr/es), Help handbook JSON, and table-import dry-run UI fix are complete.

## Commits

- `test(record): cover table import and update the user manual` on `cursor/table-import-design-cb73` (includes `test/e2e/specs/tableImport.spec.ts`, `test/e2e/fixtures/seed/sampleSurvey.ts`, `webapp/.../TableImportDialog.tsx`).

## E2E (`specs/tableImport.spec.ts`)

| Test | Result |
|------|--------|
| Menu on editable plot table | PASS |
| Import without parent keys (validate → confirm → second plot row) | PASS |
| Delete selected rows after confirmation | PASS |
| Hide menu (locked session + Enumerate plot table) | PASS |

**Environment:** `PGDATABASE=of-arena-test`, `NODE_ENV=development`, `USER_AUTH_TOKEN_SECRET=test-e2e-secret`, `ADMIN_EMAIL=admin@openforis.org`, Arena on `http://localhost:9090`, Playwright Chromium installed via `yarn playwright install chromium`.

## Other verification

| Command | Result |
|---------|--------|
| `yarn typecheck` | PASS |
| `yarn test:e2e specs/tableImport.spec.ts` | 4/4 PASS |
| `yarn test:unit` | Not clean: OOM at default heap; with `NODE_OPTIONS=--max-old-space-size=8192`, 5 failures in full suite (unrelated to table import; table-import unit tests exist and were not regressions introduced here) |
| `yarn test:integration` | Not re-run in full for this task; table import integration batch-delete still hits thread-manager env issue noted earlier |
| User manual + `yarn ai:docs:update` | PASS (see Review fix below) |

## Code changes (summary)

### `test/e2e/specs/tableImport.spec.ts`

Extended Task 7 spec with import, batch delete, and menu-visibility cases. Uses `plotRenderAsTable` + `plotTableWithoutTree` so the plot entity renders as a simple table on the cluster page.

### `test/e2e/fixtures/seed/sampleSurvey.ts`

New options: `plotRenderAsTable`, `plotTableWithoutTree`, `enumeratePlot`. Omits nested tree from schema and record payload when `plotTableWithoutTree` is set.

### `TableImportDialog.tsx`

Dry-run and import now use `JobActions.showJobMonitor` (same pattern as `DataImportFlatDataView`) so `onComplete` receives the finished job with `addedRows` / write result before updating UI or reloading the record.

## User manual (concern)

Brief required edits to:

- `docs/user-manual/arena-user-manual-en.docx`
- `docs/user-manual/arena-user-manual-fr.docx`
- `docs/user-manual/arena-user-manual-es.docx`

and then `yarn ai:docs:update` + commit `webapp/ai/help/handbook-*.json`.

This VM has no `python-docx`, LibreOffice, or a safe automated DOCX workflow for bookmarked Heading sections. **Manual follow-up:** add a subsection at the end of the record-entry chapter (section 9.2 area) describing **Import / Export**, template download (CSV/Excel), **Import data**, validate/confirm, and **Delete selected rows**, using labels from `core/i18n/resources/{en,fr,es}/surveyForm.ts`, then run `yarn ai:docs:update`.

Suggested English bookmark name: `tableImportExport`.

## Suggested manual text (English, for paste into Word)

**Heading 3:** `9.2.x Importing and deleting rows in a table` (adjust number to sit at end of 9.2 without renumbering later sections — per `docs/user-manual/README.md`, add at end of chapter subsection).

Body (use **bold** for UI labels as in the manual):

1. Open a record and go to a multiple-entity **table** (not an Enumerate table).
2. Next to the table title, click **Import / Export**.
3. **Download template (CSV)** or **Download template (Excel)** — empty template for that table only (no parent key columns).
4. **Import data** — choose the file, click **Validate file**, review the dry-run lines (*to add / to update / to skip / errors*), then **Import** to confirm.
5. To remove rows: select rows (or the header checkbox), open **Import / Export**, choose **Delete selected rows**, confirm the count, then **Delete**.

French/Spanish: use `tableImportExportMenu`, `tableImportData`, `tableImportValidate`, `tableImportConfirm`, `tableDeleteSelectedRows`, `tableDeleteSelectedDialogTitle`, `dataImportView:downloadTemplate_csv/xlsx` from `core/i18n/resources/fr/surveyForm.ts` and `es/surveyForm.ts`.

---

## Review fix (Task 8 findings)

**Status:** **DONE**

### User manual

Added section **9.2.1** (Heading 3, bookmark `tableImportExport`) immediately before section 9.3 in all three manuals:

- `docs/user-manual/arena-user-manual-en.docx` — *Importing and deleting rows in a table*
- `docs/user-manual/arena-user-manual-fr.docx` — *Importer et supprimer des lignes dans un tableau*
- `docs/user-manual/arena-user-manual-es.docx` — *Importar y eliminar filas en una tabla*

UI labels match `core/i18n/resources/<lang>/surveyForm.ts` and `dataImportView.ts` (bold in the document). Covers the **Import / Export** menu, template download (CSV/Excel), **Import data** with **Validate file** / **Import**, and **Delete selected rows** with confirmation (**Delete**).

### Help handbook

- `yarn ai:docs:update` — updated `webapp/ai/help/handbook-en.json`, `handbook-fr.json`, `handbook-es.json` (new 9.2.1 section, anchor `nameddest=tableImportExport`).

### Verification

| Command | Result |
|---------|--------|
| `yarn typecheck` | PASS |
| `yarn ai:docs:update` | PASS (157 section ids per language) |
| `yarn test:e2e specs/tableImport.spec.ts` | 4/4 PASS (`PGHOST/PGPORT/PGDATABASE/PGUSER/PGPASSWORD` set for test DB) |