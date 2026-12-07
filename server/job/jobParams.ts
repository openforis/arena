// at most these paths are reported for a job
const maxUnsafePathsReported = 10

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (Object.prototype.toString.call(value) !== '[object Object]') return false
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

const isJsonPrimitive = (value: unknown): boolean =>
  value === null ||
  value === undefined ||
  typeof value === 'string' ||
  typeof value === 'boolean' ||
  (typeof value === 'number' && Number.isFinite(value))

const findUnsafePaths = (value: unknown, path: string, unsafePaths: string[], ancestors = new Set<unknown>()): void => {
  if (unsafePaths.length >= maxUnsafePathsReported || isJsonPrimitive(value)) return
  if (ancestors.has(value)) {
    unsafePaths.push(path)
    return
  }
  if (Array.isArray(value)) {
    ancestors.add(value)
    value.forEach((item, index) => findUnsafePaths(item, `${path}[${index}]`, unsafePaths, ancestors))
    ancestors.delete(value)
  } else if (isPlainObject(value)) {
    ancestors.add(value)
    for (const [key, item] of Object.entries(value)) {
      findUnsafePaths(item, path ? `${path}.${key}` : key, unsafePaths, ancestors)
    }
    ancestors.delete(value)
  } else {
    unsafePaths.push(path)
  }
}

/**
 * Converts the params of a job into the JSON stored in its row, used to rebuild the job in another process.
 * The user is not stored (the row has its uuid); unsafePaths lists the values that JSON doesn't keep as they are
 * (dates, class instances, maps, buffers...): a job using them could not be rebuilt from the stored params.
 */
export const toStoredJobParams = (
  params: Record<string, any>
): { storedParams: Record<string, unknown> | null; unsafePaths: string[] } => {
  // the user is stored in the user_uuid column
  const otherParams = { ...params }
  delete otherParams.user
  const unsafePaths: string[] = []
  findUnsafePaths(otherParams, '', unsafePaths)
  try {
    // the JSON round trip (not structuredClone) gives what is stored
    return { storedParams: JSON.parse(JSON.stringify(otherParams)), unsafePaths } // NOSONAR
  } catch {
    // e.g. circular references
    return { storedParams: null, unsafePaths: ['(not serializable)'] }
  }
}
