import type { ArenaUuid } from '@openforis/arena-core'

import type { NodeDefIdsIndex } from '@core/record/_node/nodeMetaStorage'
import { db, DbClient } from '@server/db/db'
import * as NodeDefRepository from '@server/modules/nodeDef/repository/nodeDefRepository'

type CacheEntry = NodeDefIdsIndex & {
  // uuids and ids not found right after a (re)load: they belong to deleted node defs, so no reload is needed for them
  missing: Set<string>
}

// node def ids and uuids by survey id; ids and uuids are never reused, so new node defs only require a reload
const entryBySurveyId = new Map<number, CacheEntry>()

const _load = async ({ surveyId }: { surveyId: number }, client: DbClient): Promise<CacheEntry> => {
  const rows = await NodeDefRepository.fetchNodeDefIdsAndUuids({ surveyId }, client)
  const idByUuid = new Map<ArenaUuid, string>()
  const uuidById = new Map<string, ArenaUuid>()
  for (const { id, uuid } of rows) {
    idByUuid.set(uuid, id)
    uuidById.set(id, uuid)
  }
  const entry: CacheEntry = { idByUuid, uuidById, missing: new Set() }
  entryBySurveyId.set(surveyId, entry)
  return entry
}

const _findUnknownKeys = (
  entry: CacheEntry,
  nodeDefUuids: Iterable<ArenaUuid>,
  nodeDefIds: Iterable<string>
): string[] => {
  const unknown: string[] = []
  for (const uuid of nodeDefUuids) {
    if (!entry.idByUuid.has(uuid) && !entry.missing.has(uuid)) unknown.push(uuid)
  }
  for (const id of nodeDefIds) {
    if (!entry.uuidById.has(id) && !entry.missing.has(id)) unknown.push(id)
  }
  return unknown
}

/**
 * Returns the node def ids and uuids of the survey, reloading them (once) when some of the given ones are not cached yet.
 * Pass the transaction client when the node defs could have been inserted in it.
 */
export const getNodeDefIds = async (
  {
    surveyId,
    nodeDefUuids = [],
    nodeDefIds = [],
  }: { surveyId: number; nodeDefUuids?: Iterable<ArenaUuid>; nodeDefIds?: Iterable<string> },
  client: DbClient = db
): Promise<NodeDefIdsIndex> => {
  const entryCached = entryBySurveyId.get(surveyId)
  if (entryCached && _findUnknownKeys(entryCached, nodeDefUuids, nodeDefIds).length === 0) return entryCached

  const entry = await _load({ surveyId }, client)
  for (const key of _findUnknownKeys(entry, nodeDefUuids, nodeDefIds)) {
    entry.missing.add(key)
  }
  return entry
}

/**
 * Removes the cached node def ids of the survey (e.g. when the survey is deleted).
 */
export const clearNodeDefIds = ({ surveyId }: { surveyId: number }): void => {
  entryBySurveyId.delete(surveyId)
}
