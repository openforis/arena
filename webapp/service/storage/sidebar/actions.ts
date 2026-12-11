import * as SidebarStorage from './storage'

// ====== sidebar
export const toggleSidebar = (): void => SidebarStorage.setSidebarOpened(!SidebarStorage.isSidebarOpened())
