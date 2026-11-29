import type { ArenaRecord, ArenaRecordNode } from '@openforis/arena-core'

import { RecordNodesHierarchy } from '@core/record/_record/recordNodesHierarchy'

const newNode = ({ uuid, parentUuid = undefined, meta = {} }: { uuid: string; parentUuid?: string; meta?: object }) =>
  ({ uuid, parentUuid, recordUuid: 'record-1', nodeDefUuid: `def-${uuid}`, meta }) as unknown as ArenaRecordNode

// the meta hierarchy is no longer in the arena-core node meta type: it's only kept for the clients still reading it
const getMetaHierarchy = (node: ArenaRecordNode): string[] | undefined => (node.meta as { h?: string[] } | undefined)?.h

describe('RecordNodesHierarchy.assocHierarchies', () => {
  it('rebuilds the hierarchy of every node from the parent uuids (root first)', () => {
    // nodes not sorted by depth
    const nodes = [
      newNode({ uuid: 'tree-attr', parentUuid: 'tree' }),
      newNode({ uuid: 'root' }),
      newNode({ uuid: 'tree', parentUuid: 'plot' }),
      newNode({ uuid: 'plot', parentUuid: 'root' }),
      newNode({ uuid: 'plot-attr', parentUuid: 'plot' }),
    ]
    RecordNodesHierarchy.assocHierarchies(nodes)
    const hierarchyByUuid = Object.fromEntries(nodes.map((node) => [node.uuid, getMetaHierarchy(node)]))
    expect(hierarchyByUuid).toEqual({
      root: [],
      plot: ['root'],
      'plot-attr': ['root', 'plot'],
      tree: ['root', 'plot'],
      'tree-attr': ['root', 'plot', 'tree'],
    })
  })

  it('ignores a stored hierarchy and keeps the other meta items', () => {
    const nodes = {
      root: newNode({ uuid: 'root' }),
      plot: newNode({ uuid: 'plot', parentUuid: 'root', meta: { h: ['stale'], cVis: { 'def-1': false } } }),
    }
    RecordNodesHierarchy.assocHierarchies(nodes)
    expect(nodes.plot.meta).toEqual({ h: ['root'], cVis: { 'def-1': false } })
  })

  it('shares the hierarchy array among siblings', () => {
    const nodes = [
      newNode({ uuid: 'root' }),
      newNode({ uuid: 'attr-1', parentUuid: 'root' }),
      newNode({ uuid: 'attr-2', parentUuid: 'root' }),
    ]
    RecordNodesHierarchy.assocHierarchies(nodes)
    expect(getMetaHierarchy(nodes[1])).toBe(getMetaHierarchy(nodes[2]))
  })

  it('keeps the current hierarchy of a node whose ancestors are not all included', () => {
    const nodes = [
      newNode({ uuid: 'tree', parentUuid: 'plot', meta: { h: ['root', 'plot'] } }),
      newNode({ uuid: 'tree-attr', parentUuid: 'tree' }),
    ]
    RecordNodesHierarchy.assocHierarchies(nodes)
    expect(getMetaHierarchy(nodes[0])).toEqual(['root', 'plot'])
    expect(getMetaHierarchy(nodes[1])).toBeUndefined()
  })
})

describe('RecordNodesHierarchy.sortByDepth', () => {
  it('sorts the nodes by depth, ancestors first, finding the ancestors going up the parent uuids', () => {
    const nodes = [
      newNode({ uuid: 'tree-attr', parentUuid: 'tree' }),
      newNode({ uuid: 'tree', parentUuid: 'plot' }),
      newNode({ uuid: 'root' }),
      newNode({ uuid: 'plot', parentUuid: 'root' }),
    ]
    const record = {
      uuid: 'record-1',
      nodes: Object.fromEntries(nodes.map((node) => [node.uuid, node])),
    } as ArenaRecord
    const sorted = RecordNodesHierarchy.sortByDepth(nodes, record)
    expect(sorted.map((node) => node.uuid)).toEqual(['root', 'plot', 'tree', 'tree-attr'])
    // the given array is not modified
    expect(nodes[0].uuid).toBe('tree-attr')
  })
})
