import { useMemo } from 'react'

import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import { useLocalStorageItem } from '@webapp/components/hooks/useLocalStorageItem'
import { type CodeViewOptions, hasCodeAndLabel } from '@webapp/components/survey/codeViewOptions'
import { createLocalStorageItem } from '@webapp/service/storage/localStorageItem'
import { useNodeDefRootKeys, useSurveyCycleKey } from '@webapp/store/survey'
import { useRootSummaryDefs } from '@webapp/store/survey/hooks'

type RecordsViewOptions = {
  namesVisible: boolean
  // null until changed by the user: every attribute then follows its "Show code" setting of the Form Designer
  codeView: CodeViewOptions | null
}

const isCodeView = (value: any): value is CodeViewOptions | null =>
  value === null ||
  (typeof value?.codesVisible === 'boolean' &&
    typeof value.codeLabelsVisible === 'boolean' &&
    (value.codesVisible || value.codeLabelsVisible))

const isRecordsViewOptions = (value: any): value is RecordsViewOptions =>
  typeof value?.namesVisible === 'boolean' && isCodeView(value.codeView)

const recordsViewOptionsItem = createLocalStorageItem<RecordsViewOptions>({
  key: 'arena.records.viewOptions',
  defaultValue: { namesVisible: false, codeView: null },
  isValid: isRecordsViewOptions,
})

/**
 * View options of the records list, remembered in the browser.
 */
export const useRecordsViewOptions = () => {
  const cycle = useSurveyCycleKey()
  const nodeDefKeys = useNodeDefRootKeys()
  const summaryDefs = useRootSummaryDefs()
  const [{ namesVisible, codeView }, setViewOptions] = useLocalStorageItem(recordsViewOptionsItem)

  const codeDefs = useMemo(() => [...nodeDefKeys, ...summaryDefs].filter(hasCodeAndLabel), [nodeDefKeys, summaryDefs])
  // initial state of the menu: what the list shows when following the Form Designer settings
  const codeViewInMenu = codeView ?? {
    codesVisible: codeDefs.some((nodeDef) => NodeDef.isTaxon(nodeDef) || NodeDefLayout.isCodeShown(cycle)(nodeDef)),
    codeLabelsVisible: true,
  }

  return { namesVisible, codeView, codeViewInMenu, hasCodeDefs: codeDefs.length > 0, setViewOptions }
}
