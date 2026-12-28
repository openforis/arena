import { getEntryGridLayout } from '@webapp/components/survey/SurveyForm/nodeDefs/components/types/entryGridLayout'

const item = (i: string, x: number, y: number, h = 1, w = 1) => ({ i, x, y, w, h })

describe('Data entry form grid layout', () => {
  it('keeps the items beside a taller one where they are in the form designer', () => {
    const items = [item('picture', 0, 0, 5), item('picture2', 1, 0), item('text', 1, 3), item('text2', 2, 3)]
    const itemBelow = item('text3', 0, 5)
    // the columns only are taken from the compacted layout
    expect(getEntryGridLayout({ items: [...items, itemBelow], xCompactedByKey: {} })).toEqual([...items, itemBelow])
  })

  it('removes the rows left empty', () => {
    const items = [item('a', 0, 0), item('b', 1, 3, 2), item('c', 0, 7)]
    expect(getEntryGridLayout({ items, xCompactedByKey: {} }).map(({ y }) => y)).toEqual([0, 1, 3])
  })

  it('moves the items to the left in the room of the hidden ones, when free', () => {
    const items = [item('tall', 0, 0, 3), item('b', 2, 0), item('c', 2, 1)]
    const layout = getEntryGridLayout({ items, xCompactedByKey: { tall: 0, b: 1, c: 0 } })
    expect(layout.map(({ i, x, y }) => [i, x, y])).toEqual([
      ['tall', 0, 0],
      ['b', 1, 0],
      ['c', 2, 1],
    ])
  })

  it('never overlaps items', () => {
    const items = [item('a', 0, 0, 2), item('b', 0, 1), item('c', 0, 2)]
    expect(getEntryGridLayout({ items, xCompactedByKey: {} }).map(({ y }) => y)).toEqual([0, 2, 3])
  })
})
