import * as A from '../../../core/arena'

const propsDraftColumnName = 'props_draft'

// columns whose name is not camelized
const columnNamesNotCamelized = new Set(['validation', 'props', propsDraftColumnName])

// cache of camelized column names: "camelize" is too slow when running on thousands of rows
const keyByColumnName = new Map<string, string>()

const _toKey = (columnName: string): string => {
  let key = keyByColumnName.get(columnName)
  if (key === undefined) {
    key = columnNamesNotCamelized.has(columnName) ? columnName : A.camelize(columnName)
    keyByColumnName.set(columnName, key)
  }
  return key
}

/**
 * Transforms a row of a table with props and draft props (survey, category, taxonomy...) into an object:
 * column names camelized (only at the first level) and draft props merged into the props (unless backup).
 * A new object is built instead of deleting keys from the row: "delete" would switch it to the (much bigger) V8 dictionary mode.
 * @param row - The row to transform.
 * @param draft - If true, the draft props are merged into the props.
 * @param assocPublishedDraft - If true, published and draft flags are added.
 * @param backup - If true, the draft props are kept separate (in propsDraft).
 * @returns The transformed object.
 */
export const transformCallback = (
  row: Record<string, any> | null,
  draft = false,
  assocPublishedDraft = false,
  backup = false
): any => {
  if (A.isNull(row)) {
    return null
  }
  const propsDraft = row[propsDraftColumnName]
  const result: Record<string, any> = {}
  for (const [columnName, value] of Object.entries(row)) {
    if (columnName !== propsDraftColumnName) {
      result[_toKey(columnName)] = value
    }
  }
  if (backup || assocPublishedDraft) {
    result.published = !A.isEmpty(row.props)
    result.draft = !A.isEmpty(propsDraft)
  }
  if (backup) {
    result.propsDraft = propsDraft
    return result
  }
  const props = row.props ?? {}
  result.props = draft ? Object.assign(props, propsDraft ?? {}) : props
  return result
}
