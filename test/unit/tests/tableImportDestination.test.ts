import type { ArenaAnyNodeDef } from '@openforis/arena-core'

import * as NodeDef from '@core/survey/nodeDef'
import {
  assertTableImportAllowed,
  parseTableImportDestination,
  resolveTableImportDestination,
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

  test('resolveTableImportDestination parses destination fields from job context', () => {
    expect(
      resolveTableImportDestination({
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

  test('resolveTableImportDestination prefers the cached value on context', () => {
    const cached = {
      recordUuid: 'cached-record',
      parentNodeUuid: 'cached-parent',
      nodeDefUuid: 'cached-table',
    }
    expect(
      resolveTableImportDestination({
        tableImportDestination: cached,
        recordUuid: 'other-record',
        parentNodeUuid: 'other-parent',
        nodeDefUuid: 'other-table',
      })
    ).toBe(cached)
  })

  test('rejects an Enumerate table', () => {
    const nodeDef = {
      props: { enumerate: true, multiple: true },
      type: NodeDef.nodeDefType.entity,
    } as unknown as ArenaAnyNodeDef
    expect(() => assertTableImportAllowed({ nodeDef })).toThrow('Table import is not allowed on Enumerate tables')
  })
})