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
})