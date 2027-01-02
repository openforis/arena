import type { ArenaAnyNodeDef } from '@openforis/arena-core'

import { Query } from '@common/model/query'
import * as NodeDef from '@core/survey/nodeDef'
import { CodeViewMenuButton } from '@webapp/components/survey/CodeViewMenuButton'
import { hasCodeAndLabel } from '@webapp/components/survey/codeViewOptions'
import { useAppDispatch } from '@webapp/store'
import { DataExplorerActions, DataExplorerSelectors, DataExplorerState } from '@webapp/store/dataExplorer'

type Props = {
  nodeDef: ArenaAnyNodeDef
}

/**
 * Menu to show codes, labels or both for a selected attribute or dimension (only in the read-only table).
 */
export const AttributeCodeViewButton = ({ nodeDef }: Props) => {
  const dispatch = useAppDispatch()
  const query = DataExplorerSelectors.useQuery()
  const displayType = DataExplorerSelectors.useDisplayType()
  const { codeViewByNodeDefUuid } = DataExplorerSelectors.useCodeViewSettings()

  const tableVisible = displayType === DataExplorerState.displayTypes.table && !Query.isModeRawEdit(query)
  if (!tableVisible || !hasCodeAndLabel(nodeDef)) return null

  const nodeDefUuid = NodeDef.getUuid(nodeDef)
  return (
    <CodeViewMenuButton
      codeView={codeViewByNodeDefUuid[nodeDefUuid] ?? null}
      nodeDef={nodeDef}
      onChange={(codeView) => dispatch(DataExplorerActions.setNodeDefCodeView({ nodeDefUuid, codeView }))}
    />
  )
}
