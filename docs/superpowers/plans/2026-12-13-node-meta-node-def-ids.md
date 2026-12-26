# Node def ids instead of uuids in the node table: implementation plan

The `node` table refers to node defs by uuid in two places: the meta dictionaries (part 1) and the `node_def_uuid`
column (part 2). Both can use the node def id instead (`node_def.id`, `bigint`, unique per survey schema, never
reused), to save space. In both parts the ids are only a **storage format** of the `node` table: nodes keep
`nodeDefUuid` and the uuid-keyed dictionaries in memory, in the APIs, in the survey backups and in Arena Mobile, so
nothing changes for arena-core, the web app, Arena Mobile (any version) and the backups (old or new).

| Part                                                              | Saving (production, December 2026)       | Size of the change                                          |
| ----------------------------------------------------------------- | ---------------------------------------- | ----------------------------------------------------------- |
| 1. Meta dictionaries keyed by node def id, under short keys       | ~0.85 GB                                 | node repository, ~4M rows updated                           |
| 2. `node.node_def_uuid` (uuid) replaced by `node_def_id` (bigint) | ~1-1.5 GB (8 bytes per node, see part 2) | every SQL query on `node`, full table rebuild, two releases |

Part 2 reuses the node def id/uuid lookup of part 1 (step 1.1): part 1 comes first.

## Part 1: meta dictionaries

**Goal:** store the node meta dictionaries keyed by node def **id** (`"123": false`) instead of node def **uuid**
(`"0f3c…-36 chars": false`) in the `node` table, under new short meta keys (`cA`, `cE`, ...), to save space, with no
change for arena-core, the web app, Arena Mobile (any version) and survey backups (old or new).

**Approach:** the new keys and the ids are only a **storage format** of the `node` table. Nodes keep the current
format in memory, in the APIs, in the backups and in Arena Mobile (`childApplicability: { <uuid>: false }`): the node
repository converts to the stored format when writing and back when reading. Nothing outside the node repository
reads or writes these dictionaries in SQL (the RDB data tables, the data views and the validation report don't use
`meta`), so the conversion has a single home.

### Expected gain

Measured on production (2% sample, December 2026): the dictionaries take about 1.06 GB, almost all in
`childApplicability` (24M `false` entries, 1.03 GB). A jsonb object entry with a boolean value takes the key bytes
plus 8 bytes: 44 bytes with a uuid key, about 13 with an id key (5 digits). The shorter meta keys save about 16 more
bytes per entity (`childApplicability` → `cA`). **Saving: about 0.75 GB**, roughly 3.5% of the `node` table (21 GB
rows), returned to the OS only after `VACUUM FULL` (as in the 3.1.2 step).

The `defaultValueApplied` flag (8M nodes, 215 MB) stored as `dV` saves about 17 more bytes per node: **about
0.14 GB**. `qualifierValueApplied` (`qV`) is almost never set: shortened in the same step for consistency, at no cost.

### Dictionaries concerned

| Key in memory / APIs / backups (uuid keys) | Stored key (id keys) | Values                               |
| ------------------------------------------ | -------------------- | ------------------------------------ |
| `childApplicability`                       | `cA`                 | `false` only (applicable by default) |
| `cEdit`                                    | `cE`                 | `false` only                         |
| `cVis`                                     | `cV`                 | `false` only                         |
| `cReq`                                     | `cR`                 | `true` only                          |
| `childrenMinCount`                         | `cMin`               | numbers                              |
| `childrenMaxCount`                         | `cMax`               | numbers                              |

Flags, stored only when `true` (a missing flag is read as `false`):

| Key in memory / APIs / backups | Stored key |
| ------------------------------ | ---------- |
| `defaultValueApplied`          | `dV`       |
| `qualifierValueApplied`        | `qV`       |

The in-memory keys are defined in `core/record/_node/nodeMeta.ts` (`metaKeys`) and in arena-core: they don't change.
Not concerned: `hCode` (node uuids, 9 MB in total).

### Compatibility

The stored key says the format: under a legacy key (`childApplicability`, `cEdit`, ...) the keys are always node def
uuids, under a new key (`cA`, `cE`, ...) always node def ids. No guessing from the key content.

| Who                                                        | Format it sees     | Change                                                                               |
| ---------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------ |
| arena-core, web app, record update threads                 | legacy keys, uuids | none                                                                                 |
| Arena Mobile, any version (download and upload of records) | legacy keys, uuids | none: the API reads/writes through the repository                                    |
| Survey backups, export                                     | legacy keys, uuids | none: `RecordsExportJob` reads through `RecordService` / repository                  |
| Survey backups, import (old and new) and survey clone      | legacy keys, uuids | converted on write with the ids of the **target** survey (new node defs get new ids) |
| Collect import                                             | legacy keys, uuids | converted on write                                                                   |
| Rows not migrated yet                                      | legacy keys, uuids | read as they are; converted on their next write                                      |
| Older Arena server after the migration (downgrade)         | new keys, ids      | ignores them: see "Downgrade" below                                                  |

Reading a row (`fromStoredMeta`):

- a legacy key is used as it is;
- a new key is converted to its legacy key, ids to uuids; an id whose node def no longer exists (deleted and
  published) is dropped, as its entry is ignored today;
- when a row has both the legacy and the new key of the same dictionary, the **legacy key wins**: the new code removes
  the legacy keys every time it writes the new ones, so both can be there only if an older server wrote the legacy key
  after the migration (downgrade, then upgrade again), and then it is the most recent one.

Writing a row (`toStoredMetaWithIds`): only new keys, and the legacy keys are added to the keys to delete
(`getStoredMetaKeysToDelete`), so `updateNode` (which merges the stored meta) never leaves a stale legacy dictionary.

#### Downgrade

An older Arena server ignores the new keys: every child would look applicable, editable and visible, with the default
children counts. To go back to an older version, run the down script (step 1.6) before starting it: the rows are then
in the legacy format only, and upgrading again later needs nothing special (the migration step converts them again).

Without the down script, the older server writes legacy dictionaries containing only the entries it recomputes while
editing a record; the "legacy key wins" rule then keeps what that server last saw, not the entries stored under the
new key before the downgrade. This is why the down script is required, not optional.

### Steps

#### 1.1 Node def id/uuid lookup (server)

- [x] `server/modules/nodeDef/repository/nodeDefRepository.ts`: `fetchNodeDefIdsAndUuids({ surveyId })` (`SELECT id, uuid FROM node_def`, draft and published rows alike: they share the id).
- [x] `server/modules/record/repository/nodeDefIdsCache.ts`: per survey `{ idByUuid, uuidById }`, loaded lazily. Node def ids never change and are never reused, so a cache entry is never wrong, only incomplete: on a uuid or id not found, reload the survey entry once; if still not found, keep the entry under the legacy key on write (uuid) and drop it on read. This works across server processes and threads without invalidation messages. Drop the survey entry when the survey is deleted.

#### 1.2 Conversion functions (core, pure)

- [x] `core/record/_node/nodeMeta.ts`: `storedMetaKeyByMetaKey` (the table above), `toStoredMetaWithIds(meta, idByUuid)` (applies `toStoredMeta`, then moves every dictionary to its stored key with id keys) and `fromStoredMeta(meta, uuidById)` (the reverse, with the rules above). Return the same object when there is no dictionary, to keep reading all the nodes of a big record cheap.
- [x] `getStoredMetaKeysToDelete`: add the legacy dictionary keys, and the new keys of the dictionaries left empty.
- [x] Unit tests: conversion both ways, rows with legacy keys only, new keys only, both (legacy wins), unknown id, uuid not in the map, meta without dictionaries returned as is.

#### 1.3 Node repository writes

All writes already go through `Node.toStoredMeta`: replace it with `toStoredMetaWithIds` in
`server/modules/record/repository/nodeRepository.ts`:

- [x] `insertNode`, `insertNodesInBatch`, `updateNode` (merge `(meta - keysToDelete) || meta`), `updateNodes` (replaces the meta as a whole).
- [x] `insertNodesFromValues`: the values are built in `nodeCreationManager.insertNodesInBulk` with `Node.toStoredMeta`; move the meta conversion into the repository (it receives the nodes' meta, not the stored one).
- [x] Check with a grep that `toStoredMeta` is no longer called outside the repository.

#### 1.4 Node repository reads

- [x] `dbTransformCallback` / `createDbTransformCallbackCompacting`: take the survey's `uuidById` and convert `meta` with `fromStoredMeta`. Every fetch function already has `surveyId`: load the cache entry before running the query.
- [x] `RETURNING n.*` of the delete functions: same transform.
- [x] Raw selects that don't use `meta` (RDB `getNodeSelectQuery`, data views, validation report): no change; check that none reads the dictionaries.

#### 1.5 Data migration step (arena, survey data migration)

- [x] `server/modules/survey/service/dataMigration/surveyDataMigrationSteps.ts`: new step (next release version), `migrate` converting the stored dictionaries with one SQL `UPDATE` per survey, `migrateAfterCommit` running `NodeRepository.vacuumFullNodeTable` (as in 3.1.2). Sketch, for every legacy key / stored key pair:

  ```sql
  UPDATE node n
  SET meta = (n.meta - 'childApplicability') || jsonb_build_object('cA', (
    SELECT coalesce(jsonb_object_agg(nd.id::text, e.value), '{}'::jsonb)
    FROM jsonb_each(n.meta -> 'childApplicability') e
    JOIN node_def nd ON nd.uuid::text = e.key -- entries of deleted node defs are dropped
  ))
  WHERE n.meta ? 'childApplicability'
  ```

  (one statement converting the 6 dictionaries at once in the implementation), then remove the stored dictionaries
  left empty. About 4M rows on production (the entities with at least one dictionary), far fewer than the `h` removal.

- [x] Only rows with legacy keys are touched: the step can run again after a failure, and it converts the legacy keys written by an older server after a downgrade.
- [x] Update the migration steps unit tests (`039surveyDataMigrationSteps`, `040surveyDataMigrationJob`).

The step must ship in the **same release** as steps 1.1-1.4.

#### 1.6 Down script (downgrade only)

- [x] `docs/node-meta-node-def-ids-down.sql`, linked from the release notes: the reverse `UPDATE` (stored keys back to legacy keys, ids to uuids joining `node_def` on `id`), to run on every survey schema before starting an older Arena version. Not run automatically.

#### 1.7 Tests

- [x] Integration: create a record with non-applicable / non-editable / non-visible / required children and children counts; check the raw `meta` in the db has only the new keys with ids, and the fetched nodes have the legacy keys with uuids.
- [x] Integration: rows with legacy keys (as before the migration) are read correctly, and converted (legacy keys removed) on the next update.
- [x] Integration: a row with both keys of a dictionary reads the legacy one.
- [x] Integration: the migration step converts the legacy keys, drops the entries of deleted node defs and removes the empty dictionaries; running it twice changes nothing.
- [ ] Integration: survey backup export then import into a new survey (different node def ids): the imported records have the same applicability.
- [ ] Integration: Arena Mobile records import (legacy keys) is stored with the new keys.
- [x] Integration: the down script restores the legacy format.
- [ ] Manual: download a record to Arena Mobile, edit it there, upload it back; check relevance and the "required if" state in the web form.

#### 1.8 Docs

- [x] `docs/record-editing.md` (or `architecture.md`): the stored meta format (new keys, node def ids), converted by the node repository.

### Implementation notes (part 1)

Differences from the steps above, decided while implementing:

- The conversion functions are in `core/record/_node/nodeMetaStorage.ts` (`toStoredMeta`, `toStoredMetaUpdate`
  returning the stored meta and the keys to delete, `fromStoredMeta`), re-exported by `core/record/node.ts`.
- On write, an entry whose node def uuid is still unknown after reloading the cache is dropped, not kept under the
  legacy key: its node def is not in the survey any more, so the entry is ignored anyway. Uuids and ids still
  unknown after a reload are remembered, so they don't cause a reload on every write.
- On write, the entries having the default value (`true` for applicability, editability and visibility, `false` for
  "required") are dropped too; the migration step drops them as well.
- The conversion on read runs after the query (not inside the row transform), so that the cache can be reloaded
  when an id is missing.
- The migration step uses version 3.1.3, like the `hCode` repair step of PR #4931: whichever is merged second keeps
  both steps under 3.1.3 if they ship in the same release.
- The down script also stamps the converted surveys with version 3.1.2, so that upgrading again runs the step again.
- Not covered by a dedicated integration test: survey backup export/import and Arena Mobile records import. Both
  write through the same repository functions as the tested paths.

### Out of scope

- Arena Mobile's own SQLite storage: it keeps the current format (it never sees the server storage format).
- Changing the in-memory / API key names or keying them by id: that would change the record format read and written
  by the Arena Mobile versions in use, and the backups.

### Risks

- **Downgrade:** see "Downgrade" above; mentioned in the release notes.
- **A write path that bypasses the repository** would store legacy keys: harmless (read correctly, and the legacy key
  wins), only less compact; the next migration run or write converts it.
- **Read cost:** one map lookup per dictionary entry, on the ~4% of the nodes that have one; the survey lookup is
  cached.

## Part 2: `node_def_id` column instead of `node_def_uuid`

**Goal:** replace the `node.node_def_uuid` column (`uuid`, 16 bytes) with `node_def_id` (`bigint`, 8 bytes, the type
of `node_def.id`, needed by the foreign key), keeping `nodeDefUuid` everywhere outside the `node` table.

### Expected gain

8 bytes per node in the table rows: with `node_def_id` placed right after `id` (both `bigint`, 8-byte aligned) there is
no padding, and every row gets exactly 8 bytes shorter. The `node_node_def_uuid_idx` index gains little: it has few
distinct values, so PostgreSQL deduplicates it (one key per posting list, then 6 bytes per row) and the key size
barely matters.

To get the exact figure on production (the saving in the table rows is `est_rows` × 8 bytes):

```sql
SELECT sum(reltuples)::bigint AS est_rows FROM pg_class WHERE relname = 'node' AND relkind = 'r';
SELECT pg_size_pretty(sum(pg_relation_size(oid))) FROM pg_class WHERE relname = 'node_node_def_uuid_idx';
```

With 100-130M nodes (estimated from the 21 GB of rows): **about 0.8-1 GB** in the rows, plus 10-20% of the index.

### Compatibility

| Who                                                                                                                                                       | Sees                   | Change                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| arena-core, web app, Arena Mobile (any version), survey backups (old and new), Collect / ODK import                                                       | `nodeDefUuid`          | none: the node repository converts ids to uuids when reading and uuids to ids when writing (lookup of step 1.1) |
| Survey backup import and survey clone into a new survey                                                                                                   | `nodeDefUuid`          | converted with the node def ids of the **target** survey                                                        |
| RDB views exposing a `node_def_uuid` column (`NodeKeysView`, `NodeKeysHierarchyView`, `NodeHierarchyDisaggregatedView`) and the activity log reading them | `node_def_uuid`        | none: the views join `node_def` and keep the same columns                                                       |
| R analysis results written into `node` (`massiveUpdateNodes`)                                                                                             | node def uuid          | converted in the repository                                                                                     |
| Import report tables (`collect_import_report`, `odk_import_report`, ...)                                                                                  | `node_def_uuid`        | none: not concerned (few rows)                                                                                  |
| The previous Arena version (rollback)                                                                                                                     | `node_def_uuid` column | works during the expand release (phase A below), not after the contract release (phase B)                       |

### Rollout in two releases (expand, then contract)

Dropping a column read by every query of the previous version can't be made compatible with it. So the change ships
in two releases, and each one can be rolled back to the previous one:

**Phase A (release N): expand**

- arena-server survey migration (`20261215100000-alter-table-node-add-node-def-id`, openforis/arena-server#253):
  `ADD COLUMN node_def_id bigint`, filled from `node_def` with one `UPDATE`, then `NOT NULL`, foreign key to
  `node_def (id) ON DELETE CASCADE` and index on `node_def_id`.
- The fill runs in the migration, not in batches in arena: survey schemas are migrated one by one by
  `AllSurveysDataMigrationJob` (the survey is blocked meanwhile), and the 3.1.3 `VACUUM FULL` of part 1 runs right
  after, so the dead rows of the fill are returned at once and the extra disk needed is one `node` table at a time.
- A `BEFORE INSERT` trigger (`WHEN node_def_id IS NULL`) sets it from `node_def_uuid`: rows inserted by the previous
  version after a rollback stay consistent. No update path changes the node def of a node, so no `UPDATE` trigger.
- The node repository writes both columns (`node_def_id` from the node def ids cache of part 1; null, filled by the
  trigger, if the node def is not found) and filters by `node_def_id`; `node_def_id` is not read into the nodes.
- Phase A makes the table **bigger** (8-byte column and its index): the saving comes with phase B.
- Rollback to N-1: nothing to do, `node_def_uuid` is still complete.

**Phase B (release N+1 or later, once N is stable): contract**

- arena-server survey migration `20261220100000-rebuild-table-node-drop-node-def-uuid`: the table is rebuilt
  without `node_def_uuid`, with `node_def_id` after `id` (`CREATE TABLE node_new`, `INSERT ... OVERRIDING SYSTEM
VALUE ... ORDER BY id`, identity sequence restarted after the max id, `DROP TABLE node CASCADE`, rename, constraints
  and indexes recreated with their names). The trigger and its function are dropped. Needs free disk for a copy of
  the biggest `node` table, leaves no dead rows (no `VACUUM FULL`).
- Measured on 500k synthetic rows: 143.7 bytes per row before phase A, 151.7 in phase A, 136.5 after the rebuild
  (`ALTER TABLE ... DROP COLUMN` + `VACUUM FULL` would give 143.6: the dropped column keeps its slot).
- `DROP TABLE node CASCADE` drops the RDB views reading it (`_node_hierarchy_disaggregated` and
  `_node_keys_hierarchy`, built on it): survey data migration step 3.1.5 recreates them where the RDB has the node
  keys view (`createNodeHierarchyViewsIfMissing`).
- arena reads the node def uuid from `node_def` (`NodeRepository.getNodeDefUuidSelectField`,
  `TableNode.columnNodeDefUuidSelect`, joins in the hierarchy view), so the node objects, the RDB views and the
  validation report keep `nodeDefUuid` / `node_def_uuid`; inserts write only `node_def_id` (from the node def ids
  cache: a node def not found is an error, as the foreign key was); `massiveUpdateNodes` matches on `node_def_id`.
- No down migration in arena-server (its runner has none): `docs/node-def-uuid-drop-down.sql` restores the phase A
  shape (column, foreign key, index, trigger) before starting a release of phase A.
- Before releasing it, check on production that phase A is stable: every survey schema has `node_def_id`, and no
  row has a `node_def_id` not matching its `node_def_uuid`.

### SQL to change (phase A)

Every place reading or filtering `node.node_def_uuid` (found with `grep -rn node_def_uuid server common`):

| Where                                                                                                                                                                                                  | Change                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `server/modules/record/repository/nodeRepository.ts`: insert columns, `dbTransformCallback`, `_getAncestorUuidSelect`, file node queries, `fetchChildNodesByNodeDefUuids`, `deleteNodesByNodeDefUuids` | filter with `node_def_id IN (ids)` (uuids converted with the lookup), insert the id, convert back on read                            |
| `common/model/db/tables/node/table.ts`, `select.ts` (`TableNode`), `server/modules/record/repository/node/read.ts`                                                                                     | column `node_def_id`, condition on the id                                                                                            |
| `server/modules/surveyRdb/repository/dataTableInsertRepository.ts` and `common/model/db/tables/dataNodeDef/rowUtils.ts`                                                                                | filter by id; `json_object_agg` keyed by uuid via a join on `node_def` (the row format read by `rowUtils` stays the same)            |
| `server/modules/surveyRdb/repository/resultNode/massiveUpdateNodes.ts`                                                                                                                                 | match on `node_def_id`                                                                                                               |
| `server/modules/surveyRdb/repository/dataView/read.ts`                                                                                                                                                 | filter by id                                                                                                                         |
| `server/modules/record/repository/validationReportRepository.ts`                                                                                                                                       | filter by id; select the uuid via `node_def`                                                                                         |
| `server/modules/surveyRdb/repository/nodeHierarchyDisaggregatedViewRepository.ts`, `schemaRdb/nodeKeysView.ts`, `nodeKeysHierarchyView.ts`                                                             | join `node_def` on the id, keep the `node_def_uuid` output columns; recreate the views in phase A (data migration step, as in 3.1.1) |

Query plans: a filter on node def uuids becomes a filter on ids computed in JavaScript (no join), so the plans stay
the same, on the new index.

### Steps

- [x] 2.1 arena-server: phase A survey migration (column filled, foreign key, index, trigger): openforis/arena-server#253; release arena-server and bump it in arena.
- [x] 2.2 ~~arena: data migration step filling `node_def_id` in batches~~: done by the 2.1 migration; the RDB views and the output columns (`node_def_uuid` in the views, `massiveUpdateNodes`, `json_object_agg` keys, validation report output) stay on `node_def_uuid` until phase B.
- [x] 2.3 arena: node repository writes both columns; filters on `node_def_id` in the node repository (file nodes, child nodes, deletes, hCode repair), validation report, data view duplicates check, data tables insert.
- [x] 2.4 Tests (below); release N (3.1.3).
- [x] 2.5 arena-server: phase B survey migration (table rebuild, trigger and `node_def_uuid` dropped); arena: `node_def_uuid` no longer written nor read from `node`, data migration step 3.1.5 recreating the RDB views; down script in `docs/`; release N+1.

### Tests

- [x] Integration: insert, update, delete nodes; the raw rows have `node_def_id`, the fetched nodes `nodeDefUuid` (`076nodeMetaNodeDefIdsTest`; the whole suite runs on the new column).
- [x] arena-server test: a row inserted with only `node_def_uuid` (previous version) gets `node_def_id` from the trigger; deleting a node def cascades.
- [ ] Integration: survey backup export then import into a new survey, and survey clone: same records, node def ids of the target survey.
- [ ] Integration: RDB data tables and views, data explorer queries, validation report, activity log keys, files of deleted nodes: same results before and after (the existing integration and e2e suites cover most of them).
- [ ] Integration: R analysis results written back (`massiveUpdateNodes`).
- [ ] Integration: Arena Mobile records import.
- [x] Phase B: arena-server test (rows, ids, identity sequence, cascades, trigger dropped); the whole arena integration suite runs on the rebuilt table.
- [ ] Load test (`test/load`): record editing and data queries not slower.

### Risks

- **Disk space:** the fill of phase A adds dead rows (about one copy of the table, reused by autovacuum later) and the rebuild of phase B needs room for a full copy of the biggest `node` table at a time.
- **Long migration:** phase B rewrites every `node` table, with an exclusive lock while it runs on that survey; run it out of working hours (the data migration job runs survey by survey).
- **A query left on `node_def_uuid`** after phase B fails loudly (missing column): the integration and e2e suites run every query family; grep before phase B.
- **External tools reading the database directly** (if any, e.g. custom R scripts on the survey schemas) must read the views or join `node_def`: mention it in the release notes of N+1.
