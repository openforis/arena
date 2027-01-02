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

  test('returns skip when object values compare equal', () => {
    expect(
      classifyTableImportRow({
        existingValues: { plot_code: { itemUuid: 'item-1' } },
        incomingValues: { plot_code: { itemUuid: 'item-1' } },
        errors: [],
        areValuesEqual: (_key, left, right) =>
          typeof left === 'object' &&
          typeof right === 'object' &&
          left !== null &&
          right !== null &&
          'itemUuid' in left &&
          'itemUuid' in right &&
          left.itemUuid === right.itemUuid,
      })
    ).toBe('skip')
  })
})