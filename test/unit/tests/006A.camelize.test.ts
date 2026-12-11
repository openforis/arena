import * as A from '@core/arena'

const now = new Date()

const tests = [
  // null/undefined values
  { object: null, expected: null },
  { object: undefined, expected: undefined },
  // numeric values
  { object: 1, expected: 1 },
  // data values
  { object: now, expected: now },
  // test empty values
  { object: {}, expected: {} },
  // simple objects
  { object: { a: 1 }, expected: { a: 1 } },
  { object: { firstProp: 1 }, expected: { firstProp: 1 } },
  { object: { first_prop: 1 }, expected: { firstProp: 1 } },
  { object: { first_prop: 1, second_prop: 2 }, expected: { firstProp: 1, secondProp: 2 } },
  { object: { firstProp: 1, second_prop: 2 }, expected: { firstProp: 1, secondProp: 2 } },
  // complex objects
  {
    object: { first_prop: 1, second_prop: 2, third_prop: { third_prop_a: 11, third_prop_b: 12 } },
    expected: { firstProp: 1, secondProp: 2, thirdProp: { thirdPropA: 11, thirdPropB: 12 } },
  },
  {
    object: {
      first_prop: 1,
      second_prop: [
        { arr_prop_1: 11, arr_prop_2: 12 },
        { arr_prop_1: 21, arr_prop_2: 22 },
      ],
    },
    expected: {
      firstProp: 1,
      secondProp: [
        { arrProp1: 11, arrProp2: 12 },
        { arrProp1: 21, arrProp2: 22 },
      ],
    },
  },
  // complex objects (skip keys)
  {
    object: { first_prop: 1, second_prop: 2, third_prop: { third_prop_a: 11, third_prop_b: 12 } },
    skip: ['third_prop'],
    expected: { firstProp: 1, secondProp: 2, third_prop: { third_prop_a: 11, third_prop_b: 12 } },
  },
  // complex object limit to first level
  {
    object: { first_prop: 1, second_prop: 2, third_prop: { third_prop_a: 11, third_prop_b: 12 } },
    limitToLevel: 1,
    expected: { firstProp: 1, secondProp: 2, thirdProp: { third_prop_a: 11, third_prop_b: 12 } },
  },
]

describe('A.camelize', () => {
  tests.forEach(({ object, expected, skip = [], limitToLevel = null }) => {
    it(`${JSON.stringify(object)} ->  ${JSON.stringify(expected)}`, () => {
      const valueCamelized = A.camelizePartial({ skip, limitToLevel }, object)
      expect(valueCamelized).toEqual(expected)
    })
  })

  it('returns new objects without changing the given one', () => {
    const objectA = { p_1: 'A', p_2: 'B', p_3: 5 }
    const objectB = { prop_a: 1, prop_b: 2, prop_c: objectA }
    const objectBString = JSON.stringify(objectB)
    const objectBCamelized = A.camelizePartial({})(objectB)
    expect(JSON.stringify(objectB)).toEqual(objectBString)
    expect(objectBCamelized).toEqual({ propA: 1, propB: 2, propC: { p1: 'A', p2: 'B', p3: 5 } })
  })
})
