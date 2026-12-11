import { createLocalStorageItem } from '../localStorageItem'

// sidebar expanded or collapsed ('true' or 'false')
export const sidebarOpenedItem = createLocalStorageItem<boolean>({
  key: 'sidebar-open',
  defaultValue: false,
  isValid: (value): value is boolean => typeof value === 'boolean',
})

// ====== READ
export const isSidebarOpened = (): boolean => sidebarOpenedItem.get()

// ====== UPDATE
export const setSidebarOpened = (value: boolean): void => sidebarOpenedItem.set(value)
