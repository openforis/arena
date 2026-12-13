import type { ArenaRecordNodeMeta } from '@openforis/arena-core'

import * as A from '@core/arena'

import { NodeMeta } from './nodeMeta'

const { metaKeys } = NodeMeta

// node def uuids and (stringified) ids of a survey, both ways
export type NodeDefIdsIndex = {
  idByUuid: ReadonlyMap<string, string>
  uuidById: ReadonlyMap<string, string>
}

type MetaDictionary = Record<string, unknown>

const _isFalse = (value: unknown): boolean => value === false
const _isTrue = (value: unknown): boolean => value === true
const _isNotNil = (value: unknown): boolean => value !== null && value !== undefined

// meta dictionaries indexed by child def uuid: stored in the db under a short key, indexed by child def id;
// only the values different from the default one are stored (a missing entry is read back as the default)
const storedDictionaries: { metaKey: string; storedKey: string; isValueStored: (value: unknown) => boolean }[] = [
  { metaKey: metaKeys.childApplicability, storedKey: 'cA', isValueStored: _isFalse },
  { metaKey: metaKeys.childEditability, storedKey: 'cE', isValueStored: _isFalse },
  { metaKey: metaKeys.childVisibility, storedKey: 'cV', isValueStored: _isFalse },
  { metaKey: metaKeys.childRequired, storedKey: 'cR', isValueStored: _isTrue },
  { metaKey: metaKeys.childrenMinCount, storedKey: 'cMin', isValueStored: _isNotNil },
  { metaKey: metaKeys.childrenMaxCount, storedKey: 'cMax', isValueStored: _isNotNil },
]
const storedDictionaryByMetaKey = new Map(storedDictionaries.map((dictionary) => [dictionary.metaKey, dictionary]))

// meta keys not stored in the db: the hierarchy is rebuilt from the parent uuids when reading the nodes
const metaKeysNotStored = new Set<string>([metaKeys.hierarchy])

const _isMetaValueDefault = (key: string, value: unknown): boolean =>
  NodeMeta.getMetaKeysWithDefaultValue({ [key]: value } as ArenaRecordNodeMeta).length > 0

const _convertDictionaryKeys = ({
  dictionary,
  keyMap,
  isValueStored,
}: {
  dictionary: unknown
  keyMap: ReadonlyMap<string, string>
  isValueStored: (value: unknown) => boolean
}): MetaDictionary => {
  const result: MetaDictionary = {}
  for (const [key, value] of Object.entries((dictionary ?? {}) as MetaDictionary)) {
    if (!isValueStored(value)) continue
    // entries of node defs not in the survey (deleted) are dropped
    const keyConverted = keyMap.get(key)
    if (keyConverted !== undefined) result[keyConverted] = value
  }
  return result
}

/**
 * Returns the child def uuids used as keys in the meta dictionaries stored by node def id (entries with a stored value only).
 * @param meta - The node meta.
 * @returns The child def uuids.
 */
const getMetaNodeDefUuidsToStore = (meta?: ArenaRecordNodeMeta | null): string[] => {
  const uuids: string[] = []
  for (const { metaKey, isValueStored } of storedDictionaries) {
    const dictionary = meta?.[metaKey as keyof ArenaRecordNodeMeta] as MetaDictionary | undefined
    if (!dictionary) continue
    for (const [uuid, value] of Object.entries(dictionary)) {
      if (isValueStored(value)) uuids.push(uuid)
    }
  }
  return uuids
}

/**
 * Converts the node meta into the one to store in the db (see toStoredMeta), returning also the keys to delete
 * from the stored meta when merging the converted meta into it.
 * Meta dictionaries are stored under their short key, indexed by child def id: the legacy keys (indexed by uuid) are deleted.
 * @param meta - The node meta.
 * @param nodeDefIdByUuid - Node def ids by uuid.
 * @returns The meta to store and the keys to delete from the stored meta.
 */
const toStoredMetaUpdate = (
  meta: ArenaRecordNodeMeta | null | undefined,
  nodeDefIdByUuid: ReadonlyMap<string, string>
): { meta: Record<string, unknown>; keysToDelete: string[] } => {
  const metaStored: Record<string, unknown> = {}
  const keysToDelete: string[] = [...metaKeysNotStored]
  for (const [key, value] of Object.entries(meta ?? {})) {
    if (metaKeysNotStored.has(key)) continue
    const storedDictionary = storedDictionaryByMetaKey.get(key)
    if (storedDictionary) {
      const { storedKey, isValueStored } = storedDictionary
      const dictionaryStored = _convertDictionaryKeys({ dictionary: value, keyMap: nodeDefIdByUuid, isValueStored })
      keysToDelete.push(key)
      if (A.isEmpty(dictionaryStored)) {
        keysToDelete.push(storedKey)
      } else {
        metaStored[storedKey] = dictionaryStored
      }
    } else if (_isMetaValueDefault(key, value)) {
      keysToDelete.push(key)
    } else {
      metaStored[key] = value
    }
  }
  return { meta: metaStored, keysToDelete }
}

/**
 * Returns the node meta to store in the db: without the items having the default value or rebuilt when reading the nodes,
 * and with the meta dictionaries under their short key, indexed by child def id.
 * @param meta - The node meta.
 * @param nodeDefIdByUuid - Node def ids by uuid.
 * @returns The node meta to store.
 */
const toStoredMeta = (
  meta: ArenaRecordNodeMeta | null | undefined,
  nodeDefIdByUuid: ReadonlyMap<string, string>
): Record<string, unknown> => toStoredMetaUpdate(meta, nodeDefIdByUuid).meta

/**
 * Returns the child def ids used as keys in the stored meta dictionaries.
 * @param metaStored - The node meta as stored in the db.
 * @returns The child def ids (strings).
 */
const getStoredMetaNodeDefIds = (metaStored?: Record<string, unknown> | null): string[] => {
  const ids: string[] = []
  if (!metaStored) return ids
  for (const { storedKey } of storedDictionaries) {
    const dictionary = metaStored[storedKey] as MetaDictionary | undefined
    if (dictionary) ids.push(...Object.keys(dictionary))
  }
  return ids
}

const _hasStoredDictionaries = (metaStored: Record<string, unknown>): boolean =>
  storedDictionaries.some(({ storedKey }) => storedKey in metaStored)

/**
 * Converts the node meta read from the db into the in-memory one (meta dictionaries under their key, indexed by child def uuid).
 * A legacy dictionary (indexed by uuid) wins over the stored one: only an older server version could have written it.
 * @param metaStored - The node meta as stored in the db.
 * @param nodeDefUuidById - Node def uuids by id.
 * @returns The node meta (the given object when it contains no stored dictionaries).
 */
const fromStoredMeta = (
  metaStored: Record<string, unknown> | null | undefined,
  nodeDefUuidById: ReadonlyMap<string, string>
): ArenaRecordNodeMeta | null | undefined => {
  if (!metaStored || !_hasStoredDictionaries(metaStored)) return metaStored as ArenaRecordNodeMeta | null | undefined
  const meta: Record<string, unknown> = {}
  const storedKeys = new Set(storedDictionaries.map(({ storedKey }) => storedKey))
  for (const [key, value] of Object.entries(metaStored)) {
    if (!storedKeys.has(key)) meta[key] = value
  }
  for (const { metaKey, storedKey, isValueStored } of storedDictionaries) {
    const dictionaryStored = metaStored[storedKey]
    if (dictionaryStored === undefined || metaKey in meta) continue
    const dictionary = _convertDictionaryKeys({ dictionary: dictionaryStored, keyMap: nodeDefUuidById, isValueStored })
    if (!A.isEmpty(dictionary)) meta[metaKey] = dictionary
  }
  return meta as ArenaRecordNodeMeta
}

export const NodeMetaStorage = {
  storedDictionaries,
  getMetaNodeDefUuidsToStore,
  toStoredMetaUpdate,
  toStoredMeta,
  getStoredMetaNodeDefIds,
  fromStoredMeta,
}
