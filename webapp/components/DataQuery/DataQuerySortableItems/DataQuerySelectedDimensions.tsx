import { useCallback } from 'react'

import { Query } from '@common/model/query'
import { ArrayUtils } from '@core/arrayUtils'
import * as NodeDef from '@core/survey/nodeDef'
import { DataExplorerHooks, DataExplorerSelectors } from '@webapp/store/dataExplorer'

import { AttributeCodeViewButton } from './AttributeCodeViewButton'
import { DataQuerySortableItems } from './DataQuerySortableItems'

type DataQuerySelectedDimensionsProps = {
  nodeDefLabelType?: NodeDef.NodeDefLabelType
}

export const DataQuerySelectedDimensions = (props: DataQuerySelectedDimensionsProps) => {
  const { nodeDefLabelType } = props

  const query = DataExplorerSelectors.useQuery()
  const dimensionsDefUuids = Query.getDimensions(query)
  const onChangeQuery = DataExplorerHooks.useSetQuery()

  const onDimensionsUpdate = useCallback(
    (dimensionDefUuids) => {
      onChangeQuery(Query.assocDimensions(dimensionDefUuids)(query))
    },
    [onChangeQuery, query]
  )

  const onDimensionsSort = useCallback(
    (sortedDimensionDefs) => onDimensionsUpdate(sortedDimensionDefs.map(NodeDef.getUuid)),
    [onDimensionsUpdate]
  )

  const onDimensionDelete = useCallback(
    (dimensionDef) => {
      const dimensionsUpdated = ArrayUtils.removeItem({ item: NodeDef.getUuid(dimensionDef) })(dimensionsDefUuids)
      onDimensionsUpdate(dimensionsUpdated)
    },
    [dimensionsDefUuids, onDimensionsUpdate]
  )

  return (
    <DataQuerySortableItems
      label="common.dimension_other"
      nodeDefLabelType={nodeDefLabelType}
      nodeDefUuids={dimensionsDefUuids}
      onItemDelete={onDimensionDelete}
      onItemsSort={onDimensionsSort}
      renderItemExtra={(nodeDef) => <AttributeCodeViewButton nodeDef={nodeDef} />}
    />
  )
}
