import { useCallback, useMemo, useState } from 'react'

import { type ArenaAnyNodeDef, type ArenaRecordNode, type ArenaUuid, Objects, RecordNodes } from '@openforis/arena-core'

import * as Node from '@core/record/node'

type UseTableRowSelectionParams = {
  nodeDef: ArenaAnyNodeDef
  nodes?: ArenaRecordNode[]
  parentNode?: ArenaRecordNode
}

const getMinCount = ({ nodeDef, parentNode }: UseTableRowSelectionParams): number => {
  if (!parentNode) return 0
  const minCount = RecordNodes.getChildrenMinCount({ parentNode, nodeDef })
  return Objects.isEmpty(minCount) ? 0 : Number(minCount)
}

/**
 * Selection of the rows of a table, for batch deletion.
 */
export const useTableRowSelection = ({ nodeDef, nodes, parentNode }: UseTableRowSelectionParams) => {
  const [selection, setSelection] = useState<ArenaUuid[]>([])

  const nodeUuids: ArenaUuid[] = useMemo(
    () => (nodes ?? []).filter((node) => !Node.isPlaceholder(node)).map((node) => Node.getUuid(node)),
    [nodes]
  )

  // rows deleted meanwhile (e.g. with their own delete button) drop out of the selection
  const selectedNodeUuids = useMemo(() => {
    const existingNodeUuids = new Set(nodeUuids)
    return selection.filter((uuid) => existingNodeUuids.has(uuid))
  }, [nodeUuids, selection])

  const minCount = getMinCount({ nodeDef, parentNode })
  const canDeleteSelectedRows = nodeUuids.length - selectedNodeUuids.length >= minCount

  const toggleRowSelection = useCallback((nodeUuid: ArenaUuid) => {
    setSelection((prev) => (prev.includes(nodeUuid) ? prev.filter((uuid) => uuid !== nodeUuid) : [...prev, nodeUuid]))
  }, [])

  const toggleSelectAll = useCallback(
    (selectAll: boolean) => {
      setSelection(selectAll ? [...nodeUuids] : [])
    },
    [nodeUuids]
  )

  const clearSelection = useCallback(() => setSelection([]), [])

  return { canDeleteSelectedRows, clearSelection, minCount, selectedNodeUuids, toggleRowSelection, toggleSelectAll }
}
