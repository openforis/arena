import { useCallback, useMemo } from 'react'

import type { ArenaUuid } from '@openforis/arena-core'

import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import { useLocalStorageItem } from '@webapp/components/hooks/useLocalStorageItem'
import {
  assocNodeDefCodeView,
  type CodeViewByNodeDefUuid,
  type CodeViewOptions,
  type CodeViewSettings,
  hasCodeAndLabel,
} from '@webapp/components/survey/codeViewOptions'
import { createLocalStorageItem } from '@webapp/service/storage/localStorageItem'
import { useNodeDefRootKeys, useSurveyCycleKey } from '@webapp/store/survey'
import { useRootSummaryDefs } from '@webapp/store/survey/hooks'

type RecordsViewOptions = {
  namesVisible: boolean
  // null until changed by the user: every attribute then follows its "Show code" setting of the Form Designer
  codeView: CodeViewOptions | null
  codeViewByNodeDefUuid: CodeViewByNodeDefUuid
}

const isCodeView = (value: any): value is CodeViewOptions | null =>
  value === null ||
  (typeof value?.codesVisible === 'boolean' &&
    typeof value.codeLabelsVisible === 'boolean' &&
    (value.codesVisible || value.codeLabelsVisible))

const isRecordsViewOptions = (value: any): value is RecordsViewOptions =>
  typeof value?.namesVisible === 'boolean' &&
  isCodeView(value.codeView) &&
  typeof value.codeViewByNodeDefUuid === 'object' &&
  value.codeViewByNodeDefUuid !== null &&
  Object.values(value.codeViewByNodeDefUuid).every(isCodeView)

const recordsViewOptionsItem = createLocalStorageItem<RecordsViewOptions>({
  key: 'arena.records.viewOptions',
  defaultValue: { namesVisible: false, codeView: null, codeViewByNodeDefUuid: {} },
  isValid: isRecordsViewOptions,
})

/**
 * View options of the records list, remembered in the browser.
 */
export const useRecordsViewOptions = () => {
  const cycle = useSurveyCycleKey()
  const nodeDefKeys = useNodeDefRootKeys()
  const summaryDefs = useRootSummaryDefs()
  const [{ namesVisible, codeView, codeViewByNodeDefUuid }, setViewOptions] =
    useLocalStorageItem(recordsViewOptionsItem)

  const codeDefs = useMemo(() => [...nodeDefKeys, ...summaryDefs].filter(hasCodeAndLabel), [nodeDefKeys, summaryDefs])
  // initial state of the menu: what the list shows when following the Form Designer settings
  const codeViewInMenu = codeView ?? {
    codesVisible: codeDefs.some((nodeDef) => NodeDef.isTaxon(nodeDef) || NodeDefLayout.isCodeShown(cycle)(nodeDef)),
    codeLabelsVisible: true,
  }

  const codeViewSettings: CodeViewSettings = useMemo(
    () => ({ codeView, codeViewByNodeDefUuid }),
    [codeView, codeViewByNodeDefUuid]
  )

  const setNodeDefCodeView = useCallback(
    (params: { nodeDefUuid: ArenaUuid; codeView: CodeViewOptions | null }) =>
      setViewOptions((prev) => ({
        ...prev,
        codeViewByNodeDefUuid: assocNodeDefCodeView(params)(prev.codeViewByNodeDefUuid),
      })),
    [setViewOptions]
  )

  return {
    namesVisible,
    codeViewSettings,
    setNodeDefCodeView,
    codeViewInMenu,
    hasCodeDefs: codeDefs.length > 0,
    setViewOptions,
  }
}
