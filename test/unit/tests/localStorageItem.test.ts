import { createLocalStorageItem } from '@webapp/service/storage/localStorageItem'

/**
 * An in-memory localStorage; a blocked one throws on every call.
 */
const createStorage = ({ blocked = false } = {}): Storage => {
  const values = new Map<string, string>()
  const check = (): void => {
    if (blocked) throw new Error('SecurityError')
  }
  return {
    getItem: (key: string) => (check(), values.get(key) ?? null),
    setItem: (key: string, value: string) => (check(), void values.set(key, value)),
    removeItem: (key: string) => (check(), void values.delete(key)),
    clear: () => values.clear(),
    key: () => null,
    get length() {
      return values.size
    },
  }
}

const isNumber = (value: unknown): value is number => typeof value === 'number'

describe('localStorageItem', () => {
  const originalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')

  const useStorage = (storage: Storage): void => {
    Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true })
  }

  afterEach(() => {
    if (originalStorage) Object.defineProperty(globalThis, 'localStorage', originalStorage)
    else delete (globalThis as { localStorage?: Storage }).localStorage
  })

  test('reads the default value, then the saved one, and notifies the subscribers', () => {
    useStorage(createStorage())
    const item = createLocalStorageItem({ key: 'count', defaultValue: 0, isValid: isNumber })
    const listener = jest.fn()
    const unsubscribe = item.subscribe(listener)
    expect(item.get()).toBe(0)
    item.set(3)
    expect(item.get()).toBe(3)
    expect(globalThis.localStorage.getItem('count')).toBe('3')
    expect(listener).toHaveBeenCalledTimes(1)
    unsubscribe()
    item.remove()
    expect(item.get()).toBe(0)
    expect(listener).toHaveBeenCalledTimes(1)
  })

  test('gives the default value for an invalid or unparsable stored value', () => {
    const storage = createStorage()
    useStorage(storage)
    const item = createLocalStorageItem({ key: 'count', defaultValue: 0, isValid: isNumber })
    storage.setItem('count', '"text"')
    expect(item.get()).toBe(0)
    storage.setItem('count', '{not json')
    expect(item.get()).toBe(0)
  })

  test('keeps the same object while the stored value does not change', () => {
    useStorage(createStorage())
    const item = createLocalStorageItem<Record<string, number>>({
      key: 'widths',
      defaultValue: {},
      isValid: (value): value is Record<string, number> => typeof value === 'object' && value !== null,
    })
    item.set({ panel: 400 })
    expect(item.get()).toBe(item.get())
  })

  test('stores plain strings with the string format', () => {
    useStorage(createStorage())
    const item = createLocalStorageItem({
      key: 'theme',
      defaultValue: 'light',
      isValid: (value): value is string => typeof value === 'string',
      format: 'string',
    })
    globalThis.localStorage.setItem('theme', 'dark')
    expect(item.get()).toBe('dark')
    item.set('system')
    expect(globalThis.localStorage.getItem('theme')).toBe('system')
  })

  test('keeps the value in memory when the storage is blocked', () => {
    useStorage(createStorage({ blocked: true }))
    const item = createLocalStorageItem({ key: 'count', defaultValue: 0, isValid: isNumber })
    expect(item.get()).toBe(0)
    item.set(5)
    expect(item.get()).toBe(5)
  })
})
