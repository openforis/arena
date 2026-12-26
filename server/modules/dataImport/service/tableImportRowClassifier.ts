export type TableImportRowClassification = 'add' | 'update' | 'skip' | 'error'

const defaultAreValuesEqual = (_key: string, left: unknown, right: unknown) => left === right

/**
 * Classifies a dry-run table import row as add, update, skip, or error.
 */
export const classifyTableImportRow = ({
  existingValues,
  incomingValues,
  errors,
  areValuesEqual = defaultAreValuesEqual,
}: {
  existingValues: Record<string, unknown> | null
  incomingValues: Record<string, unknown>
  errors: unknown[]
  areValuesEqual?: (key: string, left: unknown, right: unknown) => boolean
}): TableImportRowClassification => {
  if (errors.length > 0) return 'error'
  if (!existingValues) return 'add'
  const keys = Object.keys(incomingValues)
  const unchanged = keys.every((key) => areValuesEqual(key, existingValues[key], incomingValues[key]))
  return unchanged ? 'skip' : 'update'
}
