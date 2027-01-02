import type { ArenaRecordNode, ArenaUuid } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import { Checkbox } from '@webapp/components/form'
import { TestId } from '@webapp/utils/testId'

type TableRowSelectionCellProps = {
  allSelected: boolean
  indeterminate: boolean
  isHeader: boolean
  node?: ArenaRecordNode | null
  nodeDefName: string
  onToggleRow?: (nodeUuid: ArenaUuid) => void
  onToggleSelectAll?: (selectAll: boolean) => void
  rowIndex: number | null
  selectedNodeUuids: ArenaUuid[]
}

const TableRowSelectionCell = (props: TableRowSelectionCellProps) => {
  const {
    allSelected,
    indeterminate,
    isHeader,
    node,
    nodeDefName,
    onToggleRow,
    onToggleSelectAll,
    rowIndex,
    selectedNodeUuids,
  } = props

  const nodeUuid = node ? Node.getUuid(node) : null

  return (
    // always rendered, also for placeholder rows, to keep the columns aligned
    <div className="react-grid-item survey-form__node-def-table-selection-cell">
      {isHeader && (
        <Checkbox
          checked={allSelected}
          indeterminate={indeterminate}
          onChange={() => onToggleSelectAll?.(!allSelected)}
          size="small"
          testId={TestId.surveyForm.tableSelectAll(nodeDefName)}
        />
      )}
      {!isHeader && nodeUuid && !Node.isPlaceholder(node) && (
        <Checkbox
          checked={selectedNodeUuids.includes(nodeUuid)}
          onChange={() => onToggleRow?.(nodeUuid)}
          size="small"
          testId={TestId.surveyForm.tableRowCheckbox(nodeDefName, rowIndex)}
        />
      )}
    </div>
  )
}

export default TableRowSelectionCell
