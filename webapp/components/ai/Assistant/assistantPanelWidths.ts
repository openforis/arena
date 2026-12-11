import { useLocalStorageItem } from '@webapp/components/hooks/useLocalStorageItem'
import { isPanelWidths, type PanelWidths } from '@webapp/components/hooks/usePanelResize'
import { createLocalStorageItem } from '@webapp/service/storage/localStorageItem'

const assistantPanelWidthsItem = createLocalStorageItem<PanelWidths>({
  key: 'arena.aiAssistant.panelWidths',
  defaultValue: {},
  isValid: isPanelWidths,
})

/**
 * Width of the assistant panel changed by the user, remembered in the browser.
 */
export const useAssistantPanelWidths = () => useLocalStorageItem(assistantPanelWidthsItem)
