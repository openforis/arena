import type { ArenaRecordNodeMeta } from '@openforis/arena-core'

import * as Node from '@core/record/node'

// meta with the hierarchy, no longer in the arena-core meta type but still removed from the stored meta
const asMeta = (meta: object): ArenaRecordNodeMeta => meta as ArenaRecordNodeMeta

describe('Node.compactMeta', () => {
  it('removes the items having the default value', () => {
    const meta = {
      h: ['root-uuid'],
      hCode: [],
      childApplicability: {},
      cEdit: {},
      cVis: {},
      cReq: {},
      childrenMaxCount: {},
      childrenMinCount: {},
      defaultValueApplied: false,
      qualifierValueApplied: false,
    }
    expect(Node.compactMeta(meta)).toEqual({ h: ['root-uuid'] })
  })

  it('removes a null code hierarchy', () => {
    expect(Node.compactMeta(asMeta({ h: [], hCode: null }))).toEqual({ h: [] })
  })

  it('keeps the items not having the default value', () => {
    const meta = {
      h: [],
      hCode: ['parent-code-uuid'],
      childApplicability: { 'def-1': false },
      cEdit: { 'def-2': false },
      cVis: { 'def-3': false },
      cReq: { 'def-5': false },
      childrenMaxCount: { 'def-4': 3 },
      childrenMinCount: { 'def-4': 0 },
      defaultValueApplied: true,
      qualifierValueApplied: true,
    }
    expect(Node.compactMeta(meta)).toEqual(meta)
  })

  it('returns an empty object when the meta is missing', () => {
    expect(Node.compactMeta(undefined)).toEqual({})
  })
})

describe('Node.getMetaKeysWithDefaultValue', () => {
  it('returns only the keys of the items having the default value', () => {
    const meta = { h: [], hCode: [], cVis: { 'def-1': false }, defaultValueApplied: false, qualifierValueApplied: true }
    expect(Node.getMetaKeysWithDefaultValue(meta)).toEqual(['hCode', 'defaultValueApplied'])
  })

  it('returns the key of an emptied child flags dictionary (to remove it from the stored meta)', () => {
    expect(Node.getMetaKeysWithDefaultValue(asMeta({ h: [], cReq: {} }))).toEqual(['cReq'])
  })

  it('returns an empty array when the meta is missing', () => {
    expect(Node.getMetaKeysWithDefaultValue(null)).toEqual([])
  })
})

const nodeDefIdByUuid = new Map([
  ['def-1', '11'],
  ['def-2', '12'],
  ['def-3', '13'],
])
const nodeDefUuidById = new Map([...nodeDefIdByUuid.entries()].map(([uuid, id]) => [id, uuid]))

describe('Node.toStoredMeta', () => {
  it('removes the hierarchy and the items having the default value', () => {
    const meta = { h: ['root-uuid', 'plot-uuid'], hCode: [], defaultValueApplied: false, qualifierValueApplied: true }
    expect(Node.toStoredMeta(meta, nodeDefIdByUuid)).toEqual({ qV: true })
  })

  it('stores the flags under their short key, only when true', () => {
    expect(Node.toStoredMeta({ defaultValueApplied: true, qualifierValueApplied: false }, nodeDefIdByUuid)).toEqual({
      dV: true,
    })
  })

  it('stores the dictionaries under their short key, indexed by node def id, keeping only the non default values', () => {
    const meta = {
      childApplicability: { 'def-1': false, 'def-2': true },
      cEdit: { 'def-2': false },
      cVis: { 'def-3': false },
      cReq: { 'def-1': true, 'def-2': false },
      childrenMinCount: { 'def-1': 0 },
      childrenMaxCount: { 'def-1': 3, 'def-2': null },
    }
    expect(Node.toStoredMeta(asMeta(meta), nodeDefIdByUuid)).toEqual({
      cA: { '11': false },
      cE: { '12': false },
      cV: { '13': false },
      cR: { '11': true },
      cMin: { '11': 0 },
      cMax: { '11': 3 },
    })
  })

  it('drops the entries of node defs not in the survey and the dictionaries left empty', () => {
    const meta = { childApplicability: { 'deleted-def': false }, cVis: { 'def-1': false, 'deleted-def': false } }
    expect(Node.toStoredMeta(meta, nodeDefIdByUuid)).toEqual({ cV: { '11': false } })
  })

  it('returns an empty object when the meta is missing', () => {
    expect(Node.toStoredMeta(undefined, nodeDefIdByUuid)).toEqual({})
  })
})

describe('Node.toStoredMetaUpdate', () => {
  it('returns the keys to delete: hierarchy, default values, legacy dictionary keys and empty stored dictionaries', () => {
    const meta = asMeta({
      h: ['root-uuid'],
      hCode: [],
      cReq: {},
      cVis: { 'def-1': false },
      childApplicability: { 'def-2': true },
    })
    expect(Node.toStoredMetaUpdate(meta, nodeDefIdByUuid)).toEqual({
      meta: { cV: { '11': false } },
      keysToDelete: ['h', 'hCode', 'cReq', 'cR', 'cVis', 'childApplicability', 'cA'],
    })
  })

  it('does not delete the dictionaries missing in the meta being merged', () => {
    expect(Node.toStoredMetaUpdate(asMeta({ defaultValueApplied: true }), nodeDefIdByUuid)).toEqual({
      meta: { dV: true },
      keysToDelete: ['h', 'defaultValueApplied'],
    })
  })

  it('returns the hierarchy key when the meta is missing', () => {
    expect(Node.toStoredMetaUpdate(null, nodeDefIdByUuid)).toEqual({ meta: {}, keysToDelete: ['h'] })
  })
})

describe('Node.getMetaNodeDefUuidsToStore', () => {
  it('returns the uuids of the dictionary entries having a stored value', () => {
    const meta = asMeta({ childApplicability: { 'def-1': false, 'def-2': true }, cReq: { 'def-3': true } })
    expect(Node.getMetaNodeDefUuidsToStore(meta)).toEqual(['def-1', 'def-3'])
  })
})

describe('Node.fromStoredMeta', () => {
  it('converts the stored dictionaries back to the in-memory ones', () => {
    const metaStored = {
      dV: true,
      qV: true,
      cA: { '11': false },
      cE: { '12': false },
      cV: { '13': false },
      cR: { '11': true },
      cMin: { '11': 0 },
      cMax: { '11': 3 },
    }
    expect(Node.fromStoredMeta(metaStored, nodeDefUuidById)).toEqual({
      childApplicability: { 'def-1': false },
      cEdit: { 'def-2': false },
      cVis: { 'def-3': false },
      cReq: { 'def-1': true },
      childrenMinCount: { 'def-1': 0 },
      childrenMaxCount: { 'def-1': 3 },
      defaultValueApplied: true,
      qualifierValueApplied: true,
    })
    expect(Node.getStoredMetaNodeDefIds(metaStored)).toEqual(['11', '12', '13', '11', '11', '11'])
  })

  it('keeps the legacy dictionaries (indexed by uuid): they win over the stored ones', () => {
    const metaStored = { childApplicability: { 'def-2': false }, cA: { '11': false }, cVis: { 'def-3': false } }
    expect(Node.fromStoredMeta(metaStored, nodeDefUuidById)).toEqual({
      childApplicability: { 'def-2': false },
      cVis: { 'def-3': false },
    })
  })

  it('keeps the legacy flags: they win over the stored ones', () => {
    expect(Node.fromStoredMeta({ defaultValueApplied: false, dV: true, qV: true }, nodeDefUuidById)).toEqual({
      defaultValueApplied: false,
      qualifierValueApplied: true,
    })
  })

  it('drops the entries of unknown node def ids', () => {
    expect(Node.fromStoredMeta({ cA: { '99': false }, cV: { '11': false, '99': false } }, nodeDefUuidById)).toEqual({
      cVis: { 'def-1': false },
    })
  })

  it('returns the given meta when it has no stored dictionaries', () => {
    const meta = { cVis: { 'def-1': false } }
    expect(Node.fromStoredMeta(meta, nodeDefUuidById)).toBe(meta)
    expect(Node.fromStoredMeta(null, nodeDefUuidById)).toBeNull()
  })

  it('reads back what toStoredMeta stores', () => {
    const meta = asMeta({
      childApplicability: { 'def-1': false },
      cReq: { 'def-2': true },
      hCode: ['code-node-uuid'],
      defaultValueApplied: true,
    })
    expect(Node.fromStoredMeta(Node.toStoredMeta(meta, nodeDefIdByUuid), nodeDefUuidById)).toEqual(meta)
  })
})

describe('Node meta updaters', () => {
  const node = { uuid: 'n', meta: { childApplicability: { a: false }, defaultValueApplied: true } } as any

  it('removes the default value applied flag without changing the given node', () => {
    const nodeUpdated = Node.assocIsDefaultValueApplied(false)(node)
    expect(nodeUpdated.meta).toEqual({ childApplicability: { a: false } })
    expect(Node.isDefaultValueApplied(node)).toBe(true)
  })

  it('keeps only the not applicable children and removes the empty child applicability', () => {
    const nodeNotApplicableB = Node.assocChildApplicability({ nodeDefUuid: 'b', applicable: false })(node)
    expect(nodeNotApplicableB.meta.childApplicability).toEqual({ a: false, b: false })
    const nodeApplicableA = Node.assocChildApplicability({ nodeDefUuid: 'a', applicable: true })(node)
    expect(nodeApplicableA.meta).toEqual({ defaultValueApplied: true })
    expect(node.meta.childApplicability).toEqual({ a: false })
  })
})
