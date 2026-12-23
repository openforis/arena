export type TableImportRowClassification = 'add' | 'update' | 'skip' | 'error'

/**
 * Classifies a dry-run table import row as add, update, skip, or error.
 */
export const classifyTableImportRow = ({
  existingValues,
  incomingValues,
  errors,
}: {
  existingValues: Record<string, unknown> | null
  incomingValues: Record<string, unknown>
  errors: unknown[]
}): TableImportRowClassification => {
  if (errors.length > 0) return 'error'
  if (!existingValues) return 'add'
  const keys = Object.keys(incomingValues)
  const unchanged = keys.every((key) => existingValues[key] === incomingValues[key])
  return unchanged ? 'skip' : 'update'
}