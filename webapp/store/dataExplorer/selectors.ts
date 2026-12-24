import { useSelector } from 'react-redux'

import { DataExplorerState } from './state'

export const DataExplorerSelectors = {
  useChartType: () => useSelector(DataExplorerState.getChartType),
  useDisplayType: () => useSelector(DataExplorerState.getDisplayType),
  useIsNodeDefsSelectorVisible: () => useSelector(DataExplorerState.isNodeDefsSelectorVisible),
  useQuery: () => useSelector(DataExplorerState.getQuery),
  useSelectedQuerySummaryUuid: () => useSelector(DataExplorerState.getSelectedQuerySummaryUuid),
  useRecordEditModalProps: () => useSelector(DataExplorerState.getRecordEditModalProps),
  useCodesVisible: () => useSelector(DataExplorerState.codesVisible),
  useCodeLabelsVisible: () => useSelector(DataExplorerState.codeLabelsVisible),
  useTotalsVisible: () => useSelector(DataExplorerState.totalsVisible),
}
