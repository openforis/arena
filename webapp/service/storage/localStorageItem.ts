/**
 * One localStorage key with its type, default value and format: the only place that handles a blocked or full storage
 * (the value is then kept in memory for the page session). Every reader of the key is notified of its changes, also of
 * those made in other browser tabs.
 */

export type LocalStorageItem<T> = {
  key: string
  get: () => T
  set: (value: T) => void
  remove: () => void
  subscribe: (listener: () => void) => () => void
}

export type LocalStorageItemOptions<T> = {
  key: string
  defaultValue: T
  // a stored value of another type or shape (e.g. saved by an older version) gives the default value
  isValid: (value: unknown) => value is T
  // json (default) or string: the value is stored as it is (keys written before as plain strings keep their values)
  format?: 'json' | 'string'
}

type Raw = string | null

/**
 * Converts a stored string into a value (undefined when it cannot be parsed).
 */
const parseRaw = (raw: string, format: 'json' | 'string'): unknown => {
  if (format === 'string') return raw
  try {
    return JSON.parse(raw)
  } catch {
    return undefined
  }
}

/**
 * Creates the item of a localStorage key.
 */
export const createLocalStorageItem = <T>({
  key,
  defaultValue,
  isValid,
  format = 'json',
}: LocalStorageItemOptions<T>): LocalStorageItem<T> => {
  const listeners = new Set<() => void>()
  // set when the storage refused a write: it replaces the stored value until a later write succeeds
  let memoryRaw: Raw | undefined
  // the value of the last read string: the same object while the key doesn't change (a stable snapshot for React)
  let cache: { raw: Raw; value: T } | null = null

  const readRaw = (): Raw => {
    if (memoryRaw !== undefined) return memoryRaw
    try {
      return globalThis.localStorage?.getItem(key) ?? null
    } catch {
      return null
    }
  }

  const writeRaw = (raw: Raw): void => {
    try {
      const storage = globalThis.localStorage
      if (raw === null) storage.removeItem(key)
      else storage.setItem(key, raw)
      memoryRaw = undefined
    } catch {
      memoryRaw = raw
    }
    for (const listener of listeners) listener()
  }

  const get = (): T => {
    const raw = readRaw()
    if (cache?.raw !== raw) {
      const parsed = raw === null ? undefined : parseRaw(raw, format)
      cache = { raw, value: parsed !== undefined && isValid(parsed) ? parsed : defaultValue }
    }
    return cache.value
  }

  const set = (value: T): void => writeRaw(format === 'string' ? String(value) : JSON.stringify(value))

  const remove = (): void => writeRaw(null)

  // a change made in another tab (event.key is null when the whole storage is cleared)
  const onStorageEvent = (event: StorageEvent): void => {
    if (event.key !== null && event.key !== key) return
    for (const listener of listeners) listener()
  }

  const subscribe = (listener: () => void): (() => void) => {
    if (listeners.size === 0) globalThis.addEventListener?.('storage', onStorageEvent)
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0) globalThis.removeEventListener?.('storage', onStorageEvent)
    }
  }

  return { key, get, set, remove, subscribe }
}
