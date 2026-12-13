# Node meta dictionaries keyed by node def id: implementation plan

**Goal:** store the node meta dictionaries keyed by node def **id** (`"123": false`) instead of node def **uuid**
(`"0f3c…-36 chars": false`) in the `node` table, to save space, with no change for arena-core, the web app,
Arena Mobile (any version) and survey backups (old or new).

**Approach:** the ids are only a **storage format** of the `node` table. Nodes keep uuid-keyed dictionaries in
memory, in the APIs, in the backups and in Arena Mobile: the node repository converts the keys to ids when writing
and back to uuids when reading. Nothing outside the node repository reads or writes these dictionaries in SQL (the
RDB data tables, the data views and the validation report don't use `meta`), so the conversion has a single home.

## Expected gain

Measured on production (2% sample, December 2026): the dictionaries take about 1.06 GB, almost all in
`childApplicability` (24M `false` entries, 1.03 GB). A jsonb object entry with a boolean value takes the key bytes
plus 8 bytes: 44 bytes with a uuid key, about 13 with an id key (5 digits). **Saving: about 0.7 GB**, roughly 3% of
the `node` table (21 GB rows), returned to the OS only after `VACUUM FULL` (as in the 3.1.2 step).

## Dictionaries concerned

Keyed by child node def uuid (see `core/record/_node/nodeMeta.ts`, `metaKeys`):

| Key                                    | Values                               |
| -------------------------------------- | ------------------------------------ |
| `childApplicability`                   | `false` only (applicable by default) |
| `cEdit`, `cVis`                        | `false` only                         |
| `cReq`                                 | `true` only                          |
| `childrenMinCount`, `childrenMaxCount` | numbers                              |

Not concerned: `hCode` (node uuids), `defaultValueApplied`, `qualifierValueApplied` (flags).

## Compatibility

| Who                                                        | Format it sees | Change                                                                               |
| ---------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------ |
| arena-core, web app, record update threads                 | uuid keys      | none                                                                                 |
| Arena Mobile, any version (download and upload of records) | uuid keys      | none: the API reads/writes through the repository                                    |
| Survey backups, export                                     | uuid keys      | none: `RecordsExportJob` reads through `RecordService` / repository                  |
| Survey backups, import (old and new) and survey clone      | uuid keys      | converted on write with the ids of the **target** survey (new node defs get new ids) |
| Collect import                                             | uuid keys      | converted on write                                                                   |
| Rows not migrated yet, or written by an older server       | uuid keys      | read as they are (mixed keys accepted)                                               |
| Older Arena server after the migration (downgrade)         | id keys        | **not compatible**: run the down script first (see below)                            |

Mixed keys are always accepted on read: a key made only of digits is a node def id, any other key is kept as it is
(a uuid). A key whose node def no longer exists (node def deleted and published) is dropped on read, as it is now
ignored.

## Steps

### 1. Node def id/uuid lookup (server)

- [ ] `server/modules/nodeDef/repository/nodeDefRepository.ts`: `fetchNodeDefIdsAndUuids({ surveyId })` (`SELECT id, uuid FROM node_def`, draft and published rows alike: they share the id).
- [ ] `server/modules/record/repository/nodeDefIdsCache.ts`: per survey `{ idByUuid, uuidById }`, loaded lazily. Node def ids never change and are never reused, so a cache entry is never wrong, only incomplete: on a uuid or id not found, reload the survey entry once, then (still not found) keep the uuid key on write and drop the entry on read. This works across server processes and threads without invalidation messages. Drop the survey entry when the survey is deleted.

### 2. Conversion functions (core, pure)

- [ ] `core/record/_node/nodeMeta.ts`: `metaDictionaryKeys` (the 6 keys above), `toStoredMetaWithIds(meta, idByUuid)` (applies `toStoredMeta`, then converts the dictionary keys) and `fromStoredMeta(meta, uuidById)` (converts digit keys back, keeps uuid keys, drops unknown ids). Return the same object when there is no dictionary, to keep reading all the nodes of a big record cheap.
- [ ] Unit tests: conversion both ways, mixed keys, unknown id, uuid not in the map, meta without dictionaries returned as is.

### 3. Node repository writes

All writes already go through `Node.toStoredMeta`: replace it with `toStoredMetaWithIds` in
`server/modules/record/repository/nodeRepository.ts`:

- [ ] `insertNode`, `insertNodesInBatch`, `updateNode` (merge: the dictionaries are replaced as a whole, so a dictionary written with ids replaces an old uuid one), `updateNodes`.
- [ ] `insertNodesFromValues`: the values are built in `nodeCreationManager.insertNodesInBulk` with `Node.toStoredMeta`; move the meta conversion into the repository (it receives the nodes' meta, not the stored one).
- [ ] Check with a grep that `toStoredMeta` is no longer called outside the repository.

### 4. Node repository reads

- [ ] `dbTransformCallback` / `createDbTransformCallbackCompacting`: take the survey's `uuidById` and convert `meta` with `fromStoredMeta`. Every fetch function already has `surveyId`: load the cache entry before running the query.
- [ ] `RETURNING n.*` of the delete functions: same transform.
- [ ] Raw selects that don't use `meta` (RDB `getNodeSelectQuery`, data views, validation report): no change; check that none reads the dictionaries.

### 5. Data migration step (arena, survey data migration)

- [ ] `server/modules/survey/service/dataMigration/surveyDataMigrationSteps.ts`: new step (next release version), `migrate` converting the stored dictionaries with one SQL `UPDATE` per survey, `migrateAfterCommit` running `NodeRepository.vacuumFullNodeTable` (as in 3.1.2):

  ```sql
  UPDATE node n
  SET meta = n.meta || (
    SELECT jsonb_object_agg(d.key, (
      SELECT coalesce(jsonb_object_agg(nd.id::text, e.value), '{}'::jsonb)
      FROM jsonb_each(d.value) e
      JOIN node_def nd ON nd.uuid::text = e.key -- entries of deleted node defs are dropped
    ))
    FROM jsonb_each(n.meta) d
    WHERE d.key IN ('childApplicability', 'cEdit', 'cVis', 'cReq', 'childrenMinCount', 'childrenMaxCount')
  )
  WHERE n.meta ?| ARRAY['childApplicability', 'cEdit', 'cVis', 'cReq', 'childrenMinCount', 'childrenMaxCount']
  ```

  Then remove the dictionaries left empty (`meta - key` where `meta -> key = '{}'`). About 4M rows on production
  (the entities with at least one dictionary), far fewer than the `h` removal.

- [ ] Keys already made of digits are left as they are (the step can run again after a failure).
- [ ] Update the migration steps unit tests (`039surveyDataMigrationSteps`, `040surveyDataMigrationJob`).

The step must ship in the **same release** as steps 1-4: a server reading uuid keys only must never see id keys.

### 6. Down script (downgrade only)

- [ ] `docs/node-meta-node-def-ids-down.sql`, linked from the release notes: the reverse `UPDATE` (ids to uuids, joining `node_def` on `id`), to run on every survey schema before installing an older Arena version. Not run automatically.

### 7. Tests

- [ ] Integration: create a record with non-applicable / non-editable children and counts; check the raw `meta` in the db has id keys and the fetched nodes have uuid keys.
- [ ] Integration: rows with uuid keys (as before the migration) are read correctly and converted on the next update.
- [ ] Integration: the migration step converts the uuid keys, drops the entries of deleted node defs and removes the empty dictionaries.
- [ ] Integration: survey backup export then import into a new survey (different node def ids): the imported records have the same applicability.
- [ ] Integration: Arena Mobile records import (uuid keys) is stored with ids.
- [ ] Manual: download a record to Arena Mobile, edit it there, upload it back; check relevance and the "required if" state in the web form.

### 8. Docs

- [ ] `docs/record-editing.md` (or `architecture.md`): the dictionaries are stored with node def ids, converted by the node repository.

## Out of scope

- Arena Mobile's own SQLite storage: it keeps uuid keys (it never sees the server format).
- Shortening the meta key names (`defaultValueApplied`, `childApplicability`): they are part of the record format
  read by the Arena Mobile versions in use.

## Risks

- **Downgrade:** after the migration an older server reads the id keys as unknown uuids, so every child would look
  applicable, editable and visible. Mitigation: the down script (step 6), mentioned in the release notes.
- **A write path that bypasses the repository** would store uuid keys: harmless (read correctly), only less compact.
- **Read cost:** one map lookup per dictionary entry, on the ~4% of the nodes that have one; the survey lookup is
  cached.
