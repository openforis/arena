import './NodeDefEntityTable.scss'

import { useCallback, useEffect, useMemo, useState } from 'react'

import { Objects, RecordNodes } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as NodeDef from '@core/survey/nodeDef'
import { ButtonIconAdd } from '@webapp/components'
import { TestId } from '@webapp/utils/testId'
import NodeDefErrorBadge from '../NodeDefErrorBadge'
import { NodeDefInfoIcon } from '../NodeDefInfoIcon'

import NodeDefEntityTableRows from './NodeDefEntityTableRows'
import TableDeleteSelectedDialog from './TableDeleteSelectedDialog'
import TableImportDialog from './TableImportDialog'
import TableImportExportMenu from './TableImportExportMenu'

const NodeDefEntityTable = (props) => {
  const {
    canAddNode,
    canDeleteNode,
    canEditRecord,
    edit,
    entry,
    lang,
    nodeDef,
    nodes,
    parentNode,
    label,
    readOnly,
    recordUuid,
    updateNode,
  } = props

  const [selectedNodeUuids, setSelectedNodeUuids] = useState<string[]>([])
  const [importDialogOpen, setImportDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const parentNodeUuid = parentNode ? Node.getUuid(parentNode) : null

  const showTableImportExport =
    entry &&
    !edit &&
    canEditRecord &&
    !readOnly &&
    parentNode &&
    NodeDef.isMultiple(nodeDef) &&
    !NodeDef.isEnumerate(nodeDef) &&
    recordUuid &&
    parentNodeUuid

  const nodeUuids = useMemo(
    () => (nodes ?? []).filter((node) => !Node.isPlaceholder(node)).map((node) => Node.getUuid(node)),
    [nodes]
  )

  const minCount = parentNode ? RecordNodes.getChildrenMinCount({ parentNode, nodeDef }) : Number.NaN
  const remainingAfterDelete = nodeUuids.length - selectedNodeUuids.length
  const canDeleteSelectedRows =
    Boolean(canDeleteNode) &&
    selectedNodeUuids.length > 0 &&
    (Objects.isEmpty(minCount) || remainingAfterDelete >= Number(minCount))

  useEffect(() => {
    setSelectedNodeUuids((prev) => prev.filter((uuid) => nodeUuids.includes(uuid)))
  }, [nodeUuids])

  const onToggleRowSelection = useCallback((nodeUuid: string) => {
    setSelectedNodeUuids((prev) =>
      prev.includes(nodeUuid) ? prev.filter((uuid) => uuid !== nodeUuid) : [...prev, nodeUuid]
    )
  }, [])

  const onToggleSelectAll = useCallback(
    (selectAll: boolean) => {
      setSelectedNodeUuids(selectAll ? [...nodeUuids] : [])
    },
    [nodeUuids]
  )

  const onImportDialogClose = useCallback(() => setImportDialogOpen(false), [])
  const onDeleteDialogClose = useCallback(() => setDeleteDialogOpen(false), [])
  const onRowsDeleted = useCallback(() => setSelectedNodeUuids([]), [])

  return (
    <div className="survey-form__node-def-entity-table">
      <div className="survey-form__node-def-entity-table-header">
        <NodeDefErrorBadge nodeDef={nodeDef} edit={edit} parentNode={parentNode} nodes={nodes}>
          <div className="label-wrapper">
            {label}
            <NodeDefInfoIcon lang={lang} nodeDef={nodeDef} />
          </div>

          <div className="survey-form__node-def-entity-table-header-actions">
            {showTableImportExport && (
              <TableImportExportMenu
                nodeDef={nodeDef}
                onDeleteSelectedClick={() => setDeleteDialogOpen(true)}
                onImportDataClick={() => setImportDialogOpen(true)}
                parentNodeUuid={parentNodeUuid}
                recordUuid={recordUuid}
                selectedRowCount={canDeleteSelectedRows ? selectedNodeUuids.length : 0}
              />
            )}
            {canAddNode && (
              <ButtonIconAdd
                iconSize={20}
                onClick={() => {
                  const entity = Node.newNodePlaceholder(nodeDef, parentNode)
                  updateNode(nodeDef, entity)
                }}
                testId={TestId.surveyForm.entityAddBtn(NodeDef.getName(nodeDef))}
              />
            )}
          </div>
        </NodeDefErrorBadge>
      </div>

      <NodeDefEntityTableRows
        {...props}
        rowSelectionEnabled={showTableImportExport}
        selectedNodeUuids={selectedNodeUuids}
        onToggleRowSelection={onToggleRowSelection}
        onToggleSelectAll={onToggleSelectAll}
      />

      {importDialogOpen && showTableImportExport && (
        <TableImportDialog
          nodeDef={nodeDef}
          onClose={onImportDialogClose}
          parentNodeUuid={parentNodeUuid}
          recordUuid={recordUuid}
          tableLabel={label}
        />
      )}

      {deleteDialogOpen && showTableImportExport && (
        <TableDeleteSelectedDialog
          nodeDef={nodeDef}
          nodeUuids={selectedNodeUuids}
          onClose={onDeleteDialogClose}
          onDeleted={onRowsDeleted}
          recordUuid={recordUuid}
        />
      )}
    </div>
  )
}

export default NodeDefEntityTable