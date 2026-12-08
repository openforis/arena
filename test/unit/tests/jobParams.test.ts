import { toStoredJobParams } from '../../../server/job/jobParams'

class SomeClass {
  value = 1
}

describe('toStoredJobParams', () => {
  test('stores the JSON params without the user', () => {
    const params = {
      user: { uuid: 'user-uuid', authGroups: [] },
      surveyId: 1,
      cycle: '0',
      options: { includeFiles: true, nodeDefUuids: ['a', 'b'], missing: null },
    }
    expect(toStoredJobParams(params)).toEqual({
      storedParams: {
        surveyId: 1,
        cycle: '0',
        options: { includeFiles: true, nodeDefUuids: ['a', 'b'], missing: null },
      },
      unsafePaths: [],
    })
  })

  test('reports the values that JSON does not keep as they are', () => {
    const { storedParams, unsafePaths } = toStoredJobParams({
      date: new Date('2026-01-01T00:00:00Z'),
      options: { set: new Set([1]), items: [{ instance: new SomeClass() }] },
      fn: () => null,
      count: Number.NaN,
    })
    expect(unsafePaths).toEqual(['date', 'options.set', 'options.items[0].instance', 'fn', 'count'])
    expect(storedParams?.date).toBe('2026-01-01T00:00:00.000Z')
  })

  test('does not fail with circular references', () => {
    const options: Record<string, unknown> = {}
    options.self = options
    expect(toStoredJobParams({ options })).toEqual({ storedParams: null, unsafePaths: ['(not serializable)'] })
  })
})
