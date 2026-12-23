# Table Import Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Arena Web table actions to download an empty CSV/Excel template, import into the open table without parent keys, and delete selected rows.

**Architecture:** Reuse `DataImportTemplateService`, `DataImportValidationJob`, and `DataImportJob`. Add optional destination scope (`recordUuid`, `parentNodeUuid`) so a table import applies rows under the open record and parent. Delete selected rows through the existing record node-delete path, in a batch endpoint. UI lives on `NodeDefEntityTable`.

**Tech Stack:** TypeScript, React 19, Express, existing Arena job system, Jest unit/integration tests, Playwright e2e.

**Spec:** `docs/superpowers/specs/2026-12-23-table-import-design.md`

## Global Constraints

- Arena Web only. Arena Desktop reuse is out of scope.
- Full feature: template download, import with validation, and selected-row delete.
- Compact **Import / Export** menu beside the existing **+** on the table header.
- Empty template only. No export of current table rows.
- CSV and Excel, matching Data Import.
- Import dry-run first. Matching row keys may add, skip, or update. A match may be an intended update.
- Delete uses row checkboxes and Select all, then a count and confirmation. No separate Clear all control.
- Anyone who can already edit the record may use these actions, including `dataEditor` and `dataCleanser`. View-only users cannot.
- Hide all three actions on Enumerate tables.
- Manual **+** entry and the general Data Import screen stay unchanged.
- Use house components. Do not import `@mui/*` outside wrapper files.
- TypeScript only. Cognitive complexity of every function at 15 or below.
- User-facing change: update the user manual in English, French, and Spanish, then run `yarn ai:docs:update`.
- New UI strings go in every existing `core/i18n/resources/*/surveyForm.ts`. English, French, and Spanish get real translations. Other locales may use the English text.

## File structure

| File | Responsibility |
| --- | --- |
| `server/modules/dataImport/service/tableImportDestination.ts` | Validate and describe destination scope (`recordUuid`, `parentNodeUuid`, `nodeDefUuid`). |
| `server/modules/dataImport/service/tableImportTemplateColumns.ts` | Drop ancestor-key columns from a table template. |
| `server/modules/dataImport/service/tableImportRowClassifier.ts` | Classify a dry-run row as add, update, skip, or error. |
| `server/modules/dataImport/service/dataImportTemplateService.ts` | Pass `omitAncestorKeys` into template generation. |
| `server/modules/dataImport/service/dataImportService.ts` | Accept destination fields on `startFlatDataImportJob`. |
| `server/modules/dataImport/service/dataImportJob/flatDataImportJob.ts` | Apply destination scope while reading and matching rows. |
| `server/modules/dataImport/service/dataImportJob/recordProvider.ts` | Resolve the open record when destination scope is present. |
| `server/modules/dataImport/api/dataImportApi.ts` | Table template, dry-run, and import routes with `requireRecordEditPermission`. |
| `server/modules/record/api/recordApi.ts` | Batch delete selected table nodes. |
| `server/modules/record/service/recordService.ts` | `deleteNodes` that deletes each selected node in the open record. |
| `webapp/service/api/data/index.ts` | Client calls for table template, import, and batch delete. |
| `webapp/components/survey/SurveyForm/nodeDefs/components/types/NodeDefEntityTable.tsx` | Menu, checkboxes state owner, dialogs. |
| `webapp/components/survey/SurveyForm/nodeDefs/components/types/NodeDefEntityTableRows.tsx` | Checkbox column and Select all. |
| `webapp/components/survey/SurveyForm/nodeDefs/components/types/NodeDefEntityTableRow.tsx` | Per-row checkbox. |
| `webapp/components/survey/SurveyForm/nodeDefs/components/types/TableImportExportMenu.tsx` | Import / Export menu. |
| `webapp/components/survey/SurveyForm/nodeDefs/components/types/TableImportDialog.tsx` | File pick, dry-run report, confirm. |
| `webapp/components/survey/SurveyForm/nodeDefs/components/types/TableDeleteSelectedDialog.tsx` | Count and confirm delete. |
| `webapp/utils/testId/index.ts` | Test ids for menu, checkboxes, dialogs. |
| `core/i18n/resources/*/surveyForm.ts` | UI strings. |
| `test/unit/tests/tableImportTemplateColumns.test.ts` | Template column filter. |
| `test/unit/tests/tableImportRowClassifier.test.ts` | Add / update / skip / error. |
| `test/unit/tests/tableImportDestination.test.ts` | Destination validation. |
| `test/integration/tests/_record/tableImportTest.ts` | Scoped import and rejected Enumerate / view-only. |
| `test/e2e/specs/tableImport.spec.ts` | Menu, download, import, delete. |
| `docs/user-manual/arena-user-manual-en.docx` and fr/es | User-facing docs. |
| `webapp/ai/help/handbook-*.json` | Help assistant copy. |

---

### Task 1: Destination scope helper

**Files:**
- Create: `server/modules/dataImport/service/tableImportDestination.ts`
- Test: `test/unit/tests/tableImportDestination.test.ts`

**Interfaces:**
- Consumes: `recordUuid?: string`, `parentNodeUuid?: string`, `nodeDefUuid: string`
- Produces: `TableImportDestination = { recordUuid: string; parentNodeUuid: string; nodeDefUuid: string }`; `parseTableImportDestination({ recordUuid, parentNodeUuid, nodeDefUuid }): TableImportDestination | null`; `assertTableImportAllowed({ nodeDef }): void`

- [ ] **Step 1: Write the failing test**

```ts
import * as NodeDef from '@core/survey/nodeDef'
import {
  assertTableImportAllowed,
  parseTableImportDestination,
} from '@server/modules/dataImport/service/tableImportDestination'

describe('tableImportDestination', () => {
  test('returns null when destination fields are absent', () => {
    expect(parseTableImportDestination({ nodeDefUuid: 'table-uuid' })).toBeNull()
  })

  test('returns the destination when record, parent, and table are present', () => {
    expect(
      parseTableImportDestination({
        recordUuid: 'record-uuid',
        parentNodeUuid: 'parent-uuid',
        nodeDefUuid: 'table-uuid',
      })
    ).toEqual({
      recordUuid: 'record-uuid',
      parentNodeUuid: 'parent-uuid',
      nodeDefUuid: 'table-uuid',
    })
  })

  test('throws when only one destination field is present', () => {
    expect(() =>
      parseTableImportDestination({ recordUuid: 'record-uuid', nodeDefUuid: 'table-uuid' })
    ).toThrow('Table import requires both recordUuid and parentNodeUuid')
  })

  test('rejects an Enumerate table', () => {
    const nodeDef = { props: { enumerate: true, multiple: true }, type: NodeDef.nodeDefType.entity }
    expect(() => assertTableImportAllowed({ nodeDef })).toThrow('Table import is not allowed on Enumerate tables')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `yarn test:unit --testPathPattern=tableImportDestination`

Expected: FAIL because `tableImportDestination` is not defined.

- [ ] **Step 3: Write minimal implementation**

```ts
import * as NodeDef from '@core/survey/nodeDef'

export type TableImportDestination = {
  recordUuid: string
  parentNodeUuid: string
  nodeDefUuid: string
}

export const parseTableImportDestination = ({
  recordUuid,
  parentNodeUuid,
  nodeDefUuid,
}: {
  recordUuid?: string
  parentNodeUuid?: string
  nodeDefUuid: string
}): TableImportDestination | null => {
  if (!recordUuid && !parentNodeUuid) return null
  if (!recordUuid || !parentNodeUuid) {
    throw new Error('Table import requires both recordUuid and parentNodeUuid')
  }
  return { recordUuid, parentNodeUuid, nodeDefUuid }
}

export const assertTableImportAllowed = ({ nodeDef }: { nodeDef: unknown }) => {
  if (NodeDef.isEnumerate(nodeDef)) {
    throw new Error('Table import is not allowed on Enumerate tables')
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `yarn test:unit --testPathPattern=tableImportDestination`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add server/modules/dataImport/service/tableImportDestination.ts test/unit/tests/tableImportDestination.test.ts
git commit -m "feat(data-import): add table import destination helper"
```

---

### Task 2: Omit ancestor keys from a table template

**Files:**
- Create: `server/modules/dataImport/service/tableImportTemplateColumns.ts`
- Modify: `server/modules/dataImport/service/dataImportTemplateService.ts`
- Test: `test/unit/tests/tableImportTemplateColumns.test.ts`

**Interfaces:**
- Consumes: survey, table `nodeDefUuid`, export model columns `{ header, nodeDef }`
- Produces: `omitAncestorKeyColumns({ survey, nodeDefUuid, columns })` returning columns whose `nodeDef` belongs to the table entity or its attributes

- [ ] **Step 1: Write the failing test**

```ts
import * as Survey from '@core/survey/survey'
import { omitAncestorKeyColumns } from '@server/modules/dataImport/service/tableImportTemplateColumns'
import { buildTestSurvey } from '../../utils/flatDataImportTestUtils'

describe('omitAncestorKeyColumns', () => {
  test('keeps table keys and attributes and drops ancestor keys', async () => {
    const survey = await buildTestSurvey({ uuid: 'user-uuid' })
    const plotDef = Survey.getNodeDefByName('plot')(survey)
    const columns = [
      { header: 'cluster_id', nodeDef: Survey.getNodeDefByName('cluster_id')(survey) },
      { header: 'plot_id', nodeDef: Survey.getNodeDefByName('plot_id')(survey) },
      { header: 'plot_size', nodeDef: Survey.getNodeDefByName('plot_size')(survey) },
    ]
    const kept = omitAncestorKeyColumns({
      survey,
      nodeDefUuid: plotDef.uuid,
      columns,
    })
    expect(kept.map((column) => column.header)).toEqual(['plot_id', 'plot_size'])
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `yarn test:unit --testPathPattern=tableImportTemplateColumns`

Expected: FAIL with module not found.

- [ ] **Step 3: Write minimal implementation**

```ts
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'

export const omitAncestorKeyColumns = ({ survey, nodeDefUuid, columns }) => {
  const tableDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
  const tableUuid = NodeDef.getUuid(tableDef)
  return columns.filter((column) => {
    if (!column.nodeDef) return false
    const defUuid = NodeDef.getUuid(column.nodeDef)
    if (defUuid === tableUuid) return true
    return NodeDef.getParentUuid(column.nodeDef) === tableUuid
  })
}
```

In `extractDataImportTemplate`, add `omitAncestorKeys = false`. After `exportModel.columns`, set `const columns = omitAncestorKeys ? omitAncestorKeyColumns({ survey, nodeDefUuid, columns: exportModel.columns }) : exportModel.columns` and build the template from `columns`. Pass `omitAncestorKeys` through `exportDataImportTemplate`.

- [ ] **Step 4: Run test to verify it passes**

Run: `yarn test:unit --testPathPattern=tableImportTemplateColumns`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add server/modules/dataImport/service/tableImportTemplateColumns.ts server/modules/dataImport/service/dataImportTemplateService.ts test/unit/tests/tableImportTemplateColumns.test.ts
git commit -m "feat(data-import): omit ancestor keys from table templates"
```

---

### Task 3: Classify dry-run rows

**Files:**
- Create: `server/modules/dataImport/service/tableImportRowClassifier.ts`
- Test: `test/unit/tests/tableImportRowClassifier.test.ts`

**Interfaces:**
- Consumes: `{ existingValues: Record<string, unknown> | null; incomingValues: Record<string, unknown>; errors: unknown[] }`
- Produces: `classifyTableImportRow(...): 'add' | 'update' | 'skip' | 'error'`

- [ ] **Step 1: Write the failing test**

```ts
import { classifyTableImportRow } from '@server/modules/dataImport/service/tableImportRowClassifier'

describe('classifyTableImportRow', () => {
  test('returns error when the row has errors', () => {
    expect(classifyTableImportRow({ existingValues: null, incomingValues: { plot_id: 1 }, errors: ['bad'] })).toBe(
      'error'
    )
  })

  test('returns add when no existing row matches', () => {
    expect(classifyTableImportRow({ existingValues: null, incomingValues: { plot_id: 1, plot_size: 10 }, errors: [] })).toBe(
      'add'
    )
  })

  test('returns update when a value differs', () => {
    expect(
      classifyTableImportRow({
        existingValues: { plot_id: 1, plot_size: 10 },
        incomingValues: { plot_id: 1, plot_size: 12 },
        errors: [],
      })
    ).toBe('update')
  })

  test('returns skip when every imported value is unchanged', () => {
    expect(
      classifyTableImportRow({
        existingValues: { plot_id: 1, plot_size: 10 },
        incomingValues: { plot_id: 1, plot_size: 10 },
        errors: [],
      })
    ).toBe('skip')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `yarn test:unit --testPathPattern=tableImportRowClassifier`

Expected: FAIL with module not found.

- [ ] **Step 3: Write minimal implementation**

```ts
export const classifyTableImportRow = ({ existingValues, incomingValues, errors }) => {
  if (errors.length > 0) return 'error'
  if (!existingValues) return 'add'
  const keys = Object.keys(incomingValues)
  const unchanged = keys.every((key) => existingValues[key] === incomingValues[key])
  return unchanged ? 'skip' : 'update'
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `yarn test:unit --testPathPattern=tableImportRowClassifier`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add server/modules/dataImport/service/tableImportRowClassifier.ts test/unit/tests/tableImportRowClassifier.test.ts
git commit -m "feat(data-import): classify table import rows"
```

---

### Task 4: Scope the existing import job to the open record

**Files:**
- Modify: `server/modules/dataImport/service/dataImportService.ts`
- Modify: `server/modules/dataImport/service/dataImportJob/flatDataImportJob.ts`
- Modify: `server/modules/dataImport/service/dataImportJob/recordProvider.ts`
- Modify: `server/modules/dataImport/api/dataImportApi.ts`
- Test: `test/integration/tests/_record/tableImportTest.ts`

**Interfaces:**
- Consumes: `parseTableImportDestination`, `assertTableImportAllowed`
- Produces: `startFlatDataImportJob` accepts optional `recordUuid` and `parentNodeUuid`. When present, the job loads that record, finds sibling rows under `parentNodeUuid`, and matches on the table key only.

- [ ] **Step 1: Write the failing integration test**

Create `test/integration/tests/_record/tableImportTest.ts` using the cluster/plot survey from `dataImportTest.ts`. After inserting cluster 1 with plot 1 size 10:

```ts
const jobDryRun = new DataImportValidationJob({
  user,
  surveyId: Survey.getId(survey),
  filePath: await _writeTempFile({
    fileFormat: 'csv',
    rows: [
      ['plot_id', 'plot_size'],
      [1, 99],
      [2, 10],
    ],
  }),
  fileFormat: 'csv',
  abortOnErrors: true,
  cycle: Survey.cycleOneKey,
  nodeDefUuid: NodeDef.getUuid(Survey.getNodeDefByName('plot')(survey)),
  recordUuid,
  parentNodeUuid: clusterNodeUuid,
  insertMissingNodes: true,
})
await jobDryRun.start()
expect(jobDryRun.result.entitiesCreated).toBe(1)
```

Copy `_writeTempFile` from `dataImportTest.ts`. After dry-run, fetch the record with `RecordManager.fetchRecordAndNodesByUuid` and expect plot count still 1. Then run `DataImportJob` with the same params and expect plots `{ 1: { size: 99 }, 2: { size: 10 } }` using the same summary helper as `dataImportTest.ts`.

- [ ] **Step 2: Run test to verify it fails**

Run: `yarn test:integration`

Expected: FAIL on the new table import case.

- [ ] **Step 3: Write minimal implementation**

Add `recordUuid` and `parentNodeUuid` to `startFlatDataImportJob` params and `jobParams`. In `FlatDataImportJob` constructor/onStart, call `parseTableImportDestination`. If a destination exists, fetch the survey node def, call `assertTableImportAllowed`, fetch the record by uuid, and store `this.tableImportDestination`.

In `recordProvider`, if `context.tableImportDestination` is set, return that record and do not require root keys in the row.

When matching entities, if destination is set, look up sibling nodes of `nodeDefUuid` under `parentNodeUuid` by the table key attribute only.

Keep `insertNewRecords` false and `insertMissingNodes` true for table import so missing child rows can be created under the existing parent. Do not create a new root record.

API: add optional body/query fields `recordUuid` and `parentNodeUuid` to `POST /survey/:surveyId/data-import/flat-data`. When they are present, use `requireRecordEditPermission` instead of only `requireRecordCreatePermission`. Keep the existing route behavior when they are absent.

- [ ] **Step 4: Run test to verify it passes**

Run: `yarn test:integration`

Expected: PASS for the table import case. Existing data import tests still pass.

- [ ] **Step 5: Commit**

```bash
git add server/modules/dataImport test/integration/tests/_record/tableImportTest.ts
git commit -m "feat(data-import): scope table import to the open record"
```

---

### Task 5: Table template endpoint

**Files:**
- Modify: `server/modules/dataImport/api/dataImportApi.ts`
- Modify: `webapp/service/api/data/index.ts`
- Modify: `webapp/service/api/index.ts`

**Interfaces:**
- Consumes: `exportDataImportTemplate({ ..., omitAncestorKeys: true })`
- Produces: `GET /api/survey/:surveyId/data-import/flat-data/table-template?cycle&nodeDefUuid&fileFormat&recordUuid&parentNodeUuid` and `API.getTableImportTemplateUrl(...)`

- [ ] **Step 1: Write the failing test**

Add to `tableImportTest.ts` a case that calls `exportDataImportTemplate` with `omitAncestorKeys: true` for `plot` and asserts the written header row equals `['plot_id', 'plot_size', ...plot attributes except read-only]`, with no `cluster_id`.

- [ ] **Step 2: Run test to verify it fails**

Run: `yarn test:integration`

Expected: FAIL until `omitAncestorKeys` is wired.

- [ ] **Step 3: Write minimal implementation**

Register:

```ts
app.get(`${uriPrefix}/flat-data/table-template`, requireRecordEditPermission, async (req, res) => {
  const { surveyId, nodeDefUuid, cycle, fileFormat, recordUuid, parentNodeUuid } = Request.getParams(req)
  parseTableImportDestination({ recordUuid, parentNodeUuid, nodeDefUuid })
  await DataImportTemplateService.exportDataImportTemplate({
    surveyId,
    cycle,
    nodeDefUuid,
    includeFiles: false,
    fileFormat,
    omitAncestorKeys: true,
    res,
  })
})
```

Client:

```ts
export const getTableImportTemplateUrl = ({ surveyId, cycle, nodeDefUuid, fileFormat, recordUuid, parentNodeUuid }) =>
  `/api/survey/${surveyId}/data-import/flat-data/table-template?cycle=${cycle}&nodeDefUuid=${nodeDefUuid}&fileFormat=${fileFormat}&recordUuid=${recordUuid}&parentNodeUuid=${parentNodeUuid}`
```

Export it from `webapp/service/api/index.ts`.

- [ ] **Step 4: Run test to verify it passes**

Run: `yarn test:integration`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add server/modules/dataImport/api/dataImportApi.ts webapp/service/api/data/index.ts webapp/service/api/index.ts test/integration/tests/_record/tableImportTest.ts
git commit -m "feat(data-import): add table template download endpoint"
```

---

### Task 6: Batch delete selected table rows

**Files:**
- Modify: `server/modules/record/service/recordService.ts`
- Modify: `server/modules/record/api/recordApi.ts`
- Modify: `webapp/service/api/record/index.ts` or the existing record API module that already wraps node delete
- Test: `test/integration/tests/_record/tableImportTest.ts`

**Interfaces:**
- Consumes: existing `RecordService.deleteNode`
- Produces: `RecordService.deleteNodes({ ..., nodeUuids: string[] })` and `DELETE /survey/:surveyId/record/:recordUuid/nodes` with body `{ nodeUuids, cycle, draft }`

- [ ] **Step 1: Write the failing test**

In `tableImportTest.ts`, create a cluster with plots 1 and 2. Call `RecordService.deleteNodes` with plot 1 uuid. Expect plot 1 gone and plot 2 still present. Call with a node uuid from another record and expect rejection.

- [ ] **Step 2: Run test to verify it fails**

Run: `yarn test:integration`

Expected: FAIL because `deleteNodes` is not defined.

- [ ] **Step 3: Write minimal implementation**

```ts
export const deleteNodes = async ({ nodeUuids, ...deleteNodeParams }) => {
  for (const nodeUuid of nodeUuids) {
    await deleteNode({ ...deleteNodeParams, nodeUuid })
  }
}
```

Route uses `requireRecordEditPermission` and `requireRecordMatchesUserGroupQualifiers`. Before delete, load the record and reject any uuid that is not a child of the requested table in that record.

- [ ] **Step 4: Run test to verify it passes**

Run: `yarn test:integration`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add server/modules/record/service/recordService.ts server/modules/record/api/recordApi.ts webapp/service/api test/integration/tests/_record/tableImportTest.ts
git commit -m "feat(record): delete selected table nodes in one request"
```

---

### Task 7: Table menu, selection, import dialog, delete dialog

**Files:**
- Create: `webapp/components/survey/SurveyForm/nodeDefs/components/types/TableImportExportMenu.tsx`
- Create: `webapp/components/survey/SurveyForm/nodeDefs/components/types/TableImportDialog.tsx`
- Create: `webapp/components/survey/SurveyForm/nodeDefs/components/types/TableDeleteSelectedDialog.tsx`
- Modify: `webapp/components/survey/SurveyForm/nodeDefs/components/types/NodeDefEntityTable.tsx`
- Modify: `webapp/components/survey/SurveyForm/nodeDefs/components/types/NodeDefEntityTableRows.tsx`
- Modify: `webapp/components/survey/SurveyForm/nodeDefs/components/types/NodeDefEntityTableRow.tsx`
- Modify: `webapp/utils/testId/index.ts`
- Modify: `core/i18n/resources/*/surveyForm.ts`

**Interfaces:**
- Consumes: `canAddNode`, `canDeleteNode`, `canEditRecord`, `NodeDef.isEnumerate`, record uuid, parent node uuid, table nodeDef
- Produces: visible menu when `canEditRecord && !NodeDef.isEnumerate(nodeDef)`; `API.getTableImportTemplateUrl`; `API.startDataImportFromCsvJob` with destination fields; batch delete client

- [ ] **Step 1: Write the failing e2e test**

```ts
import { expect, test } from '../fixtures'
import { sampleRecords } from '../fixtures/seed/sampleSurveyModel'
import { openRecord } from '../helpers/records'
import { TestId } from '@webapp/utils/testId'

test.use({ sampleSurveyOptions: { withExpressions: false, records: sampleRecords } })

test('shows Import / Export on an editable plot table', async ({ page, sampleSurvey: _ }) => {
  await openRecord(page, sampleRecords[0].cluster_id, { unlock: true })
  await page.getByTestId(TestId.surveyForm.tableImportExportBtn('plot')).click()
  await expect(page.getByRole('menuitem', { name: 'Download template (CSV)' })).toBeVisible()
})
```

If the sample survey table node name is not `plot`, use the multiple-entity name from `sampleSurveyModel`. The test fails until the menu and test id exist.

- [ ] **Step 2: Run test to verify it fails**

Run: `yarn test:e2e specs/tableImport.spec.ts`

Expected: FAIL, menu test id not found. Requires a running server as in `test/e2e/README.md`.

- [ ] **Step 3: Write minimal implementation**

`NodeDefEntityTable` shows `TableImportExportMenu` when `canEditRecord && !NodeDef.isEnumerate(nodeDef)`. Pass `recordUuid` from the record store and `parentNodeUuid` from `parentNode`.

Menu items use existing i18n keys `dataImportView:downloadTemplate_csv` and `dataImportView:downloadTemplate_xlsx`, plus new `surveyForm:tableImportData` and `surveyForm:tableDeleteSelectedRows`.

`TableImportDialog` uses the existing Dropzone pattern from Data Import, starts the job with `dryRun: true`, `recordUuid`, `parentNodeUuid`, `nodeDefUuid`, shows add/update/skip/error counts from the job result, and enables Confirm only when error count is 0. Confirm starts the same job with `dryRun: false`, then reloads the record.

Selection state lives in `NodeDefEntityTable`: `selectedNodeUuids`. Header checkbox toggles all current row uuids. Delete opens `TableDeleteSelectedDialog` with the count.

Add test ids: `tableImportExportBtn`, `tableRowCheckbox(name, idx)`, `tableSelectAll(name)`, `tableImportConfirmBtn`, `tableDeleteConfirmBtn`.

- [ ] **Step 4: Run test to verify it passes**

Run: `yarn test:e2e specs/tableImport.spec.ts`

Expected: download assertion passes. Import and delete cases can land in Task 8 if this task only ships the menu and download; otherwise complete them here if the dialogs are already wired.

- [ ] **Step 5: Commit**

```bash
git add webapp/components/survey/SurveyForm/nodeDefs/components/types webapp/utils/testId/index.ts core/i18n/resources
git commit -m "feat(record): add table import and delete menu"
```

---

### Task 8: Finish e2e coverage and user manual

**Files:**
- Modify: `test/e2e/specs/tableImport.spec.ts`
- Modify: `docs/user-manual/arena-user-manual-en.docx`
- Modify: `docs/user-manual/arena-user-manual-fr.docx`
- Modify: `docs/user-manual/arena-user-manual-es.docx`
- Modify: `webapp/ai/help/handbook-en.json`, `handbook-fr.json`, `handbook-es.json`

**Interfaces:**
- Consumes: Task 7 UI and Task 4-6 APIs
- Produces: e2e proof of import confirm and selected-row delete; updated manuals

- [ ] **Step 1: Write the failing e2e tests**

```ts
test('imports rows into the open table without parent keys', async ({ page }) => {
  // open sample record, Import data, upload plot_id/plot_size rows, confirm, expect new row
})

test('deletes selected rows after confirmation', async ({ page }) => {
  // select one row, Delete selected rows, confirm count, expect the row gone
})

test('hides the menu for a view-only session and for an Enumerate table', async ({ page }) => {
  // expect tableImportExportBtn to have count 0
})
```

- [ ] **Step 2: Run test to verify current gaps fail**

Run: `yarn test:e2e specs/tableImport.spec.ts`

Expected: FAIL on any unfinished flow.

- [ ] **Step 3: Fix remaining UI or API gaps found by the tests**

Wire any missing confirm, refresh, or hide behavior. Do not add new product behavior.

- [ ] **Step 4: Update the manuals and handbook**

In each of the three manuals, add a short section at the end of the record-entry chapter: open a table, use **Import / Export**, download the template, import, delete selected rows. Use the UI labels from `core/i18n`. Add bookmarks. Then:

```bash
yarn ai:docs:update
```

- [ ] **Step 5: Run unit, integration, and the new e2e spec**

```bash
yarn test:unit
yarn test:integration
yarn test:e2e specs/tableImport.spec.ts
yarn typecheck
```

Expected: all PASS

- [ ] **Step 6: Commit**

```bash
git add test/e2e/specs/tableImport.spec.ts docs/user-manual webapp/ai/help
git commit -m "test(record): cover table import and update the user manual"
```

---

## Spec coverage

| Spec requirement | Task |
| --- | --- |
| Menu on eligible tables | 7 |
| Hide on Enumerate | 1, 4, 7, 8 |
| Anyone who can edit the record | 4, 5, 6, 7 |
| Empty CSV/Excel template without parent keys | 2, 5, 7 |
| Dry-run report add/skip/update | 3, 4, 7 |
| Confirm before write, abort on errors | 4, 7 |
| Selected-row delete with count | 6, 7, 8 |
| Reuse existing import jobs | 4, 5 |
| Tests | 1-8 |
| User manual | 8 |
