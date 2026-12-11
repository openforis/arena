import { _curry2 } from './internal/_curry2'

type AnyRecord = Record<PropertyKey, unknown>

/**
 * Returns a new object that does not contain a `prop` property.
 *
 * @param {!string} prop - The name of the property to dissociate.
 * @param {!object} obj - The object to clone.
 * @returns {object} - The new object.
 */
export const dissoc = _curry2((prop: PropertyKey, obj: AnyRecord): AnyRecord => {
  // copy without the key: a copy followed by delete would switch it to the V8 dictionary mode
  const propKey = typeof prop === 'number' ? String(prop) : prop
  const objUpdated: AnyRecord = {}
  for (const key of Object.keys(obj ?? {})) {
    if (key !== propKey) objUpdated[key] = obj[key]
  }
  return objUpdated
})
