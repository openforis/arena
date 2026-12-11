import { useEffect, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

/**
 * Reads and parses a JSON value (undefined when missing, invalid or the storage is not available).
 */
const readStoredValue = (key: string): unknown => {
  try {
    const stored = globalThis.localStorage?.getItem(key)
    return stored == null ? undefined : JSON.parse(stored)
  } catch {
    return undefined
  }
}

/**
 * Saves a value as JSON (best effort: the storage can be full or blocked, then the value lasts for the page session).
 */
const writeStoredValue = (key: string, value: unknown): void => {
  try {
    globalThis.localStorage?.setItem(key, JSON.stringify(value))
  } catch {
    // kept in memory only
  }
}

/**
 * State remembered in the browser's localStorage (as JSON): read on mount, saved on every change. Without a key it is
 * a plain state. Never throws when the storage is blocked or full.
 * @param {Function} [params.isValid] - Tells whether a stored value can be used (e.g. after a change of its shape).
 * @returns {Array} The value and its setter, as useState.
 */
export const useLocalStorageState = <T>({
  key,
  defaultValue,
  isValid = (_stored: unknown): _stored is T => true,
}: {
  key?: string
  defaultValue: T
  isValid?: (stored: unknown) => stored is T
}): [T, Dispatch<SetStateAction<T>>] => {
  const [value, setValue] = useState<T>(() => {
    const stored = key ? readStoredValue(key) : undefined
    return stored !== undefined && isValid(stored) ? stored : defaultValue
  })

  useEffect(() => {
    if (key) writeStoredValue(key, value)
  }, [key, value])

  return [value, setValue]
}
