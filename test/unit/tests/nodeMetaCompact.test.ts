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

describe('Node.toStoredMeta', () => {
  it('removes the hierarchy and the items having the default value', () => {
    const meta = { h: ['root-uuid', 'plot-uuid'], hCode: [], cVis: { 'def-1': false }, defaultValueApplied: false }
    expect(Node.toStoredMeta(meta)).toEqual({ cVis: { 'def-1': false } })
  })

  it('returns an empty object when the meta is missing', () => {
    expect(Node.toStoredMeta(undefined)).toEqual({})
  })
})

describe('Node.getStoredMetaKeysToDelete', () => {
  it('returns the keys of the items having the default value and the hierarchy key', () => {
    expect(Node.getStoredMetaKeysToDelete(asMeta({ h: ['root-uuid'], cReq: {}, cVis: { 'def-1': false } }))).toEqual([
      'cReq',
      'h',
    ])
  })

  it('returns the hierarchy key when the meta is missing', () => {
    expect(Node.getStoredMetaKeysToDelete(null)).toEqual(['h'])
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
