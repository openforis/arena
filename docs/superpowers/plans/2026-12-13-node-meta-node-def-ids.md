# Node meta dictionaries keyed by node def id: implementation plan

**Goal:** store the node meta dictionaries keyed by node def **id** (`"123": false`) instead of node def **uuid**
(`"0f3c…-36 chars": false`) in the `node` table, under new short meta keys (`cA`, `cE`, ...), to save space, with no
change for arena-core, the web app, Arena Mobile (any version) and survey backups (old or new).

**Approach:** the new keys and the ids are only a **storage format** of the `node` table. Nodes keep the current
format in memory, in the APIs, in the backups and in Arena Mobile (`childApplicability: { <uuid>: false }`): the node
repository converts to the stored format when writing and back when reading. Nothing outside the node repository
reads or writes these dictionaries in SQL (the RDB data tables, the data views and the validation report don't use
`meta`), so the conversion has a single home.

## Expected gain

Measured on production (2% sample, December 2026): the dictionaries take about 1.06 GB, almost all in
`childApplicability` (24M `false` entries, 1.03 GB). A jsonb object entry with a boolean value takes the key bytes
plus 8 bytes: 44 bytes with a uuid key, about 13 with an id key (5 digits). The shorter meta keys save about 16 more
bytes per entity (`childApplicability` → `cA`). **Saving: about 0.75 GB**, roughly 3.5% of the `node` table (21 GB
rows), returned to the OS only after `VACUUM FULL` (as in the 3.1.2 step).

## Dictionaries concerned

| Key in memory / APIs / backups (uuid keys) | Stored key (id keys) | Values                               |
| ------------------------------------------ | -------------------- | ------------------------------------ |
| `childApplicability`                       | `cA`                 | `false` only (applicable by default) |
| `cEdit`                                    | `cE`                 | `false` only                         |
| `cVis`                                     | `cV`                 | `false` only                         |
| `cReq`                                     | `cR`                 | `true` only                          |
| `childrenMinCount`                         | `cMin`               | numbers                              |
| `childrenMaxCount`                         | `cMax`               | numbers                              |

The in-memory keys are defined in `core/record/_node/nodeMeta.ts` (`metaKeys`) and in arena-core: they don't change.
Not concerned: `hCode` (node uuids), `defaultValueApplied`, `qualifierValueApplied` (flags).

## Compatibility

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

### Downgrade

An older Arena server ignores the new keys: every child would look applicable, editable and visible, with the default
children counts. To go back to an older version, run the down script (step 6) before starting it: the rows are then
in the legacy format only, and upgrading again later needs nothing special (the migration step converts them again).

Without the down script, the older server writes legacy dictionaries containing only the entries it recomputes while
editing a record; the "legacy key wins" rule then keeps what that server last saw, not the entries stored under the
new key before the downgrade. This is why the down script is required, not optional.

## Steps

### 1. Node def id/uuid lookup (server)

- [ ] `server/modules/nodeDef/repository/nodeDefRepository.ts`: `fetchNodeDefIdsAndUuids({ surveyId })` (`SELECT id, uuid FROM node_def`, draft and published rows alike: they share the id).
- [ ] `server/modules/record/repository/nodeDefIdsCache.ts`: per survey `{ idByUuid, uuidById }`, loaded lazily. Node def ids never change and are never reused, so a cache entry is never wrong, only incomplete: on a uuid or id not found, reload the survey entry once; if still not found, keep the entry under the legacy key on write (uuid) and drop it on read. This works across server processes and threads without invalidation messages. Drop the survey entry when the survey is deleted.

### 2. Conversion functions (core, pure)

- [ ] `core/record/_node/nodeMeta.ts`: `storedMetaKeyByMetaKey` (the table above), `toStoredMetaWithIds(meta, idByUuid)` (applies `toStoredMeta`, then moves every dictionary to its stored key with id keys) and `fromStoredMeta(meta, uuidById)` (the reverse, with the rules above). Return the same object when there is no dictionary, to keep reading all the nodes of a big record cheap.
- [ ] `getStoredMetaKeysToDelete`: add the legacy dictionary keys, and the new keys of the dictionaries left empty.
- [ ] Unit tests: conversion both ways, rows with legacy keys only, new keys only, both (legacy wins), unknown id, uuid not in the map, meta without dictionaries returned as is.

### 3. Node repository writes

All writes already go through `Node.toStoredMeta`: replace it with `toStoredMetaWithIds` in
`server/modules/record/repository/nodeRepository.ts`:

- [ ] `insertNode`, `insertNodesInBatch`, `updateNode` (merge `(meta - keysToDelete) || meta`), `updateNodes` (replaces the meta as a whole).
- [ ] `insertNodesFromValues`: the values are built in `nodeCreationManager.insertNodesInBulk` with `Node.toStoredMeta`; move the meta conversion into the repository (it receives the nodes' meta, not the stored one).
- [ ] Check with a grep that `toStoredMeta` is no longer called outside the repository.

### 4. Node repository reads

- [ ] `dbTransformCallback` / `createDbTransformCallbackCompacting`: take the survey's `uuidById` and convert `meta` with `fromStoredMeta`. Every fetch function already has `surveyId`: load the cache entry before running the query.
- [ ] `RETURNING n.*` of the delete functions: same transform.
- [ ] Raw selects that don't use `meta` (RDB `getNodeSelectQuery`, data views, validation report): no change; check that none reads the dictionaries.

### 5. Data migration step (arena, survey data migration)

- [ ] `server/modules/survey/service/dataMigration/surveyDataMigrationSteps.ts`: new step (next release version), `migrate` converting the stored dictionaries with one SQL `UPDATE` per survey, `migrateAfterCommit` running `NodeRepository.vacuumFullNodeTable` (as in 3.1.2). Sketch, for every legacy key / stored key pair:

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

- [ ] Only rows with legacy keys are touched: the step can run again after a failure, and it converts the legacy keys written by an older server after a downgrade.
- [ ] Update the migration steps unit tests (`039surveyDataMigrationSteps`, `040surveyDataMigrationJob`).

The step must ship in the **same release** as steps 1-4.

### 6. Down script (downgrade only)

- [ ] `docs/node-meta-node-def-ids-down.sql`, linked from the release notes: the reverse `UPDATE` (stored keys back to legacy keys, ids to uuids joining `node_def` on `id`), to run on every survey schema before starting an older Arena version. Not run automatically.

### 7. Tests

- [ ] Integration: create a record with non-applicable / non-editable / non-visible / required children and children counts; check the raw `meta` in the db has only the new keys with ids, and the fetched nodes have the legacy keys with uuids.
- [ ] Integration: rows with legacy keys (as before the migration) are read correctly, and converted (legacy keys removed) on the next update.
- [ ] Integration: a row with both keys of a dictionary reads the legacy one.
- [ ] Integration: the migration step converts the legacy keys, drops the entries of deleted node defs and removes the empty dictionaries; running it twice changes nothing.
- [ ] Integration: survey backup export then import into a new survey (different node def ids): the imported records have the same applicability.
- [ ] Integration: Arena Mobile records import (legacy keys) is stored with the new keys.
- [ ] Integration: the down script restores the legacy format.
- [ ] Manual: download a record to Arena Mobile, edit it there, upload it back; check relevance and the "required if" state in the web form.

### 8. Docs

- [ ] `docs/record-editing.md` (or `architecture.md`): the stored meta format (new keys, node def ids), converted by the node repository.

## Out of scope

- Arena Mobile's own SQLite storage: it keeps the current format (it never sees the server storage format).
- Changing the in-memory / API key names or keying them by id: that would change the record format read and written
  by the Arena Mobile versions in use, and the backups.

## Risks

- **Downgrade:** see "Downgrade" above; mentioned in the release notes.
- **A write path that bypasses the repository** would store legacy keys: harmless (read correctly, and the legacy key
  wins), only less compact; the next migration run or write converts it.
- **Read cost:** one map lookup per dictionary entry, on the ~4% of the nodes that have one; the survey lookup is
  cached.
