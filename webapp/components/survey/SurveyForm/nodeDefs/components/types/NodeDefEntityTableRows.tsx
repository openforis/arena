import { type CSSProperties, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import classNames from 'classnames'
import { useSelector } from 'react-redux'

import * as A from '@core/arena'
import * as Node from '@core/record/node'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import * as Survey from '@core/survey/survey'
import { SurveyState, useSurveyPreferredLang } from '@webapp/store/survey'
import { RecordState } from '@webapp/store/ui/record'
import { TestId } from '@webapp/utils/testId'

import NodeDefEntityTableRow from './NodeDefEntityTableRow'
import { getNextSortCriteria, sortNodes } from './nodeDefEntityTableRowsSort'
import { useColumnHeaderHeight } from './useColumnHeaderHeight'

type NodeDefEntityTableRowsProps = {
  canEditDef?: boolean
  canEditRecord?: boolean
  canDeleteNode?: boolean
  entry?: boolean
  edit?: boolean
  nodeDef: any
  nodes?: any[]
  onToggleRowSelection?: (nodeUuid: string) => void
  onToggleSelectAll?: (selectAll: boolean) => void
  parentNode?: any
  preview?: boolean
  readOnly?: boolean
  recordUuid?: string
  rowSelectionEnabled?: boolean
  selectedNodeUuids?: string[]
  surveyCycleKey: string
  surveyInfo: any
}

const NodeDefEntityTableRows = (props: NodeDefEntityTableRowsProps) => {
  const {
    canEditDef = false,
    canEditRecord = false,
    canDeleteNode,
    entry = false,
    edit = false,
    nodeDef,
    nodes = [],
    parentNode = null,
    preview = false,
    readOnly = false,
    onToggleRowSelection,
    onToggleSelectAll,
    recordUuid = null,
    rowSelectionEnabled = false,
    selectedNodeUuids = [],
    surveyCycleKey,
    surveyInfo,
  } = props

  const survey = useSelector(SurveyState.getSurvey)
  const nodeDefColumnUuids = NodeDefLayout.getLayoutChildren(surveyCycleKey)(nodeDef)
  const nodeDefUuid = nodeDef?.uuid

  const nodeDefColumns = A.reduce(
    (nodeDefColumnsAgg, nodeDefColumnUuid) => {
      const nodeDefChild = Survey.getNodeDefByUuid(nodeDefColumnUuid)(survey)
      if (nodeDefChild && !NodeDef.isAnalysis(nodeDefChild)) {
        nodeDefColumnsAgg.push(nodeDefChild)
      }
      return nodeDefColumnsAgg
    },
    [],
    nodeDefColumnUuids
  )

  const record = useSelector(RecordState.getRecord)
  const lang = useSurveyPreferredLang()

  const [sortCriteria, setSortCriteria] = useState([])

  const handleSortBy = useCallback((field) => {
    setSortCriteria((prevSortCriteria) => getNextSortCriteria({ sortCriteria: prevSortCriteria, field }))
  }, [])

  const sortedNodes = useMemo(
    () =>
      sortCriteria.length === 0
        ? nodes
        : sortNodes({ nodes, sortCriteria, nodeDefColumns, survey, cycle: surveyCycleKey, lang, record }),
    [nodes, sortCriteria, nodeDefColumns, survey, surveyCycleKey, lang, record]
  )

  const selectableNodeUuids = useMemo(
    () => sortedNodes.filter((node) => !Node.isPlaceholder(node)).map((node) => Node.getUuid(node)),
    [sortedNodes]
  )

  const allRowsSelected =
    selectableNodeUuids.length > 0 && selectableNodeUuids.every((uuid) => selectedNodeUuids.includes(uuid))
  const someRowsSelected = selectableNodeUuids.some((uuid) => selectedNodeUuids.includes(uuid))

  const tableRowsHeaderRef = useRef(null)
  const tableDataRowsRef = useRef(null)

  const headerRowRendered = edit || !A.isEmpty(nodes)
  const { columnHeaderHeight, resizableCellHeight } = useColumnHeaderHeight({
    headerRef: tableRowsHeaderRef,
    enabled: headerRowRendered,
  })

  const onScrollTableDataRows = () => {
    const headerEl = tableRowsHeaderRef.current
    const rowsEl = tableDataRowsRef.current
    if (!headerEl || !rowsEl) return

    // adjust header row position
    headerEl.style.left = `${-rowsEl.scrollLeft}px`
  }

  // Reset scrolls when the entity changes (entry mode)
  useEffect(() => {
    if (edit) return
    const tableDataRowsEl = tableDataRowsRef.current
    tableDataRowsEl.scrollLeft = 0
    tableDataRowsEl.scrollTop = 0
  }, [edit, nodeDefUuid])

  const createRow = ({ renderType, node = null, key = undefined, canDelete = true, index = undefined, ref = null }) => {
    const nodeDefName = NodeDef.getName(nodeDef)
    return (
      <NodeDefEntityTableRow
        id={
          renderType === NodeDefLayout.renderType.tableHeader
            ? TestId.surveyForm.entityRowHeader(nodeDefName)
            : TestId.surveyForm.entityRowData(nodeDefName, index)
        }
        key={key}
        ref={ref}
        canEditDef={canEditDef}
        canEditRecord={canEditRecord}
        canDelete={canDelete}
        columnHeaderHeight={resizableCellHeight}
        edit={edit}
        entry={entry}
        i={index}
        node={node}
        nodeDef={nodeDef}
        nodeDefColumns={nodeDefColumns}
        nodes={null}
        onSortBy={entry ? handleSortBy : undefined}
        parentNode={parentNode}
        preview={preview}
        readOnly={readOnly}
        recordUuid={recordUuid}
        renderType={renderType}
        siblingEntities={nodes}
        onToggleRowSelection={onToggleRowSelection}
        onToggleSelectAll={onToggleSelectAll}
        rowSelectionAllSelected={allRowsSelected}
        rowSelectionEnabled={rowSelectionEnabled}
        rowSelectionIndeterminate={someRowsSelected && !allRowsSelected}
        selectedNodeUuids={selectedNodeUuids}
        sortCriteria={sortCriteria}
        surveyCycleKey={surveyCycleKey}
        surveyInfo={surveyInfo}
      />
    )
  }

  return (
    <div
      className={classNames('survey-form__node-def-entity-table-rows', { edit })}
      style={
        columnHeaderHeight ? ({ '--column-header-height': `${columnHeaderHeight}px` } as CSSProperties) : undefined
      }
    >
      {headerRowRendered &&
        // eslint-disable-next-line react-hooks/refs -- pre-existing pattern: tableRowsHeaderRef is only forwarded to NodeDefEntityTableRow's `ref` prop (a forwardRef component), never dereferenced here.
        createRow({
          renderType: NodeDefLayout.renderType.tableHeader,
          ref: tableRowsHeaderRef,
          canDelete: canDeleteNode,
          index: undefined,
        })}

      {entry && (
        <div
          className="survey-form__node-def-entity-table-data-rows-wrapper"
          ref={tableDataRowsRef}
          onScroll={onScrollTableDataRows}
        >
          <div className="survey-form__node-def-entity-table-data-rows">
            {sortedNodes.map((node, index) =>
              createRow({
                renderType: NodeDefLayout.renderType.tableBody,
                node,
                key: `entity-table-row-${Node.getUuid(node)}`,
                canDelete: canDeleteNode,
                index,
              })
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default NodeDefEntityTableRows
