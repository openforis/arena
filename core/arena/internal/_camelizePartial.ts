import { _curry2 } from './_curry2'

type CamelizeOptions = {
  skip?: string[]
  limitToLevel?: number | null
}

const _camelCase = (str: string): string => str.replace(/[_.-](\w|$)/g, (_, x: string) => x.toUpperCase())

const _walk = ({
  object,
  skip = [],
  limitToLevel = null,
}: CamelizeOptions & { object: object | unknown[] }): unknown => {
  if (!object || !(object instanceof Object) || object instanceof Date || object instanceof RegExp) {
    return object
  }
  if (Array.isArray(object)) {
    return object.map((item) => _walk({ object: item, limitToLevel }))
  }
  const nextLimitToLevel = limitToLevel ? limitToLevel - 1 : null

  // always a new object: renaming the keys in place would need deletes (V8 dictionary mode)
  const result: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(object)) {
    const skipped = skip.includes(key)
    const keyTransformed = skipped ? key : _camelCase(key)
    result[keyTransformed] =
      skipped || nextLimitToLevel === 0 ? value : _walk({ object: value, limitToLevel: nextLimitToLevel })
  }
  return result
}

/**
 * Recursively transform the keys of the specified object to camel-case.
 *
 * @param {object} [params={}] - The camelize parameters.
 * @param {Array} [params.skip=[]] - An optional list of keys to skip.
 * @param {number} [params.limitToLevel=null] - If specified, camelizes the object prop names only down to the specified level.
 *
 * @returns {any} - The object with keys in camel case or the value in camel case.
 */
export const _camelizePartial = _curry2(
  ({ skip = [], limitToLevel = null }: CamelizeOptions = {}, object: any): any => {
    if (Object.prototype.toString.call(object) === '[object String]') {
      return _camelCase(String(object))
    }
    return _walk({ object, skip, limitToLevel })
  }
)
