import type { DbClient } from '@server/db/db'
import { fetchItemsByLevelIndex } from '@server/modules/category/repository/categoryRepository'

const newFakeClient = () => {
  const queries: string[] = []
  return {
    queries,
    map: (query: string) => {
      queries.push(query)
      return Promise.resolve([])
    },
  }
}

const fetch = (levelIndex: number, client = newFakeClient()) =>
  fetchItemsByLevelIndex({ surveyId: 1, categoryUuid: 'category-uuid', levelIndex }, client as unknown as DbClient)

describe('categoryRepository.fetchItemsByLevelIndex', () => {
  it('joins one ancestor table per level', async () => {
    const client = newFakeClient()
    await fetch(2, client)
    expect(client.queries[0]).toEqual(expect.stringContaining('JOIN survey_1.category_item i0'))
    expect(client.queries[0]).toEqual(expect.stringContaining('JOIN survey_1.category_item i1'))
  })

  it.each([100_000_000, -1, Number.NaN, 1.5])('refuses level index %p without querying', (levelIndex) => {
    const client = newFakeClient()
    expect(() => fetch(levelIndex, client)).toThrow()
    expect(client.queries).toHaveLength(0)
  })
})
