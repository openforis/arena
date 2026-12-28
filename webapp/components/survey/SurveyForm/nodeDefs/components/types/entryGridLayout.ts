import { collides, type GridLayoutItem } from './gridLayoutPushDown'

const getCoveredRows = (items: GridLayoutItem[]): Set<number> => {
  const rows = new Set<number>()
  for (const { y, h } of items) {
    for (let row = y; row < y + h; row += 1) rows.add(row)
  }
  return rows
}

const placeItem = <T extends GridLayoutItem>({
  item,
  xCompacted,
  placedItems,
}: {
  item: T
  xCompacted: number
  placedItems: T[]
}): T => {
  const isFree = (candidate: T) => !placedItems.some((placedItem) => collides(candidate, placedItem))
  const itemCompacted = { ...item, x: xCompacted }
  if (isFree(itemCompacted)) return itemCompacted
  const itemPlaced = { ...item }
  while (!isFree(itemPlaced)) itemPlaced.y += 1
  return itemPlaced
}

/**
 * Positions of the visible items in the data entry form: the same as in the form designer,
 * without the rows left empty (e.g. by the hidden items).
 *
 * @param params.items - Visible items with the position set in the form designer, sorted by row and column.
 * @param params.xCompactedByKey - Columns of the items moved to the left to fill the room of the hidden ones.
 */
export const getEntryGridLayout = <T extends GridLayoutItem>({
  items,
  xCompactedByKey,
}: {
  items: T[]
  xCompactedByKey: Record<string, number>
}): T[] => {
  const coveredRows = [...getCoveredRows(items)].sort((rowA, rowB) => rowA - rowB)
  const rowIndexByRow = new Map(coveredRows.map((row, index) => [row, index]))
  const placedItems: T[] = []
  for (const item of items) {
    placedItems.push(
      placeItem({
        item: { ...item, y: rowIndexByRow.get(item.y) ?? item.y },
        xCompacted: xCompactedByKey[item.i] ?? item.x,
        placedItems,
      })
    )
  }
  return placedItems
}
