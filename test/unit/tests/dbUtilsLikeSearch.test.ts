import * as DbUtils from '@server/db/dbUtils'

describe('DbUtils LIKE search patterns', () => {
  test('escapeLikeWildcards escapes %, _ and the escape char', () => {
    expect(DbUtils.escapeLikeWildcards(String.raw`100%_a\b`)).toBe(String.raw`100\%\_a\\b`)
  })

  test('prepareParameterForFilter escapes the search text and places the wildcards by filter type', () => {
    expect(DbUtils.prepareParameterForFilter('a_b')).toBe(String.raw`%a\_b%`)
    expect(DbUtils.prepareParameterForFilter('ab', DbUtils.filterTypes.startsWith)).toBe('ab%')
    expect(DbUtils.prepareParameterForFilter('ab', DbUtils.filterTypes.endsWith)).toBe('%ab')
    expect(DbUtils.prepareParameterForFilter('')).toBeNull()
  })
})
