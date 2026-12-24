import { useMemo } from 'react'
import { useSelector } from 'react-redux'

import type { CodeViewSettings } from '@webapp/components/survey/codeViewOptions'

import { DataExplorerState } from './state'

const useCodeViewSettings = (): CodeViewSettings => {
  const codesVisible = useSelector(DataExplorerState.codesVisible)
  const codeLabelsVisible = useSelector(DataExplorerState.codeLabelsVisible)
  const codeViewByNodeDefUuid = useSelector(DataExplorerState.getCodeViewByNodeDefUuid)
  return useMemo(
    () => ({ codeView: { codesVisible, codeLabelsVisible }, codeViewByNodeDefUuid }),
    [codeLabelsVisible, codeViewByNodeDefUuid, codesVisible]
  )
}

export const DataExplorerSelectors = {
  useChartType: () => useSelector(DataExplorerState.getChartType),
  useDisplayType: () => useSelector(DataExplorerState.getDisplayType),
  useIsNodeDefsSelectorVisible: () => useSelector(DataExplorerState.isNodeDefsSelectorVisible),
  useQuery: () => useSelector(DataExplorerState.getQuery),
  useSelectedQuerySummaryUuid: () => useSelector(DataExplorerState.getSelectedQuerySummaryUuid),
  useRecordEditModalProps: () => useSelector(DataExplorerState.getRecordEditModalProps),
  useCodeViewSettings,
  useCodesVisible: () => useSelector(DataExplorerState.codesVisible),
  useCodeLabelsVisible: () => useSelector(DataExplorerState.codeLabelsVisible),
  useTotalsVisible: () => useSelector(DataExplorerState.totalsVisible),
}
