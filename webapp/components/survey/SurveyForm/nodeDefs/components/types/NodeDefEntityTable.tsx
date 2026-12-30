import './NodeDefEntityTable.scss'

import { useCallback, useState } from 'react'
import classNames from 'classnames'

import * as Node from '@core/record/node'
import * as NodeDef from '@core/survey/nodeDef'
import { ButtonIconAdd } from '@webapp/components'
import { TestId } from '@webapp/utils/testId'
import NodeDefErrorBadge from '../NodeDefErrorBadge'
import { NodeDefInfoIcon } from '../NodeDefInfoIcon'

import NodeDefEntityTableRows from './NodeDefEntityTableRows'
import TableDeleteSelectedDialog from './TableDeleteSelectedDialog'
import TableImportDialog from './TableImportDialog'
import TableImportMenu from './TableImportMenu'
import TableSelectionActions from './TableSelectionActions'
import { useTableRowSelection } from './useTableRowSelection'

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

  const [importDialogOpen, setImportDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const parentNodeUuid = parentNode ? Node.getUuid(parentNode) : null

  const showTableActions = Boolean(
    entry &&
    !edit &&
    canEditRecord &&
    !readOnly &&
    parentNode &&
    NodeDef.isMultiple(nodeDef) &&
    !NodeDef.isEnumerate(nodeDef) &&
    recordUuid &&
    parentNodeUuid
  )
  const rowSelectionEnabled = showTableActions && Boolean(canDeleteNode)

  const { canDeleteSelectedRows, clearSelection, minCount, selectedNodeUuids, toggleRowSelection, toggleSelectAll } =
    useTableRowSelection({ nodeDef, nodes, parentNode })
  const showSelectionActions = rowSelectionEnabled && selectedNodeUuids.length > 0

  const onImportDialogOpen = useCallback(() => setImportDialogOpen(true), [])
  const onImportDialogClose = useCallback(() => setImportDialogOpen(false), [])
  const onDeleteDialogOpen = useCallback(() => setDeleteDialogOpen(true), [])
  const onDeleteDialogClose = useCallback(() => setDeleteDialogOpen(false), [])

  return (
    <div className="survey-form__node-def-entity-table">
      <div
        className={classNames('survey-form__node-def-entity-table-header', {
          'with-selection': showSelectionActions,
        })}
      >
        <NodeDefErrorBadge nodeDef={nodeDef} edit={edit} parentNode={parentNode} nodes={nodes}>
          <div className="label-wrapper">
            {label}
            <NodeDefInfoIcon lang={lang} nodeDef={nodeDef} />
          </div>

          <div className="survey-form__node-def-entity-table-header-actions">
            {showSelectionActions && (
              <TableSelectionActions
                canDelete={canDeleteSelectedRows}
                minCount={minCount}
                nodeDefName={NodeDef.getName(nodeDef)}
                onClear={clearSelection}
                onDelete={onDeleteDialogOpen}
                selectedCount={selectedNodeUuids.length}
              />
            )}
            {showTableActions && (
              <TableImportMenu
                nodeDef={nodeDef}
                onImportDataClick={onImportDialogOpen}
                parentNodeUuid={parentNodeUuid}
                recordUuid={recordUuid}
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
        rowSelectionEnabled={rowSelectionEnabled}
        selectedNodeUuids={selectedNodeUuids}
        onToggleRowSelection={toggleRowSelection}
        onToggleSelectAll={toggleSelectAll}
      />

      {importDialogOpen && showTableActions && (
        <TableImportDialog
          nodeDef={nodeDef}
          onClose={onImportDialogClose}
          parentNodeUuid={parentNodeUuid}
          recordUuid={recordUuid}
          tableLabel={label}
        />
      )}

      {deleteDialogOpen && rowSelectionEnabled && (
        <TableDeleteSelectedDialog
          nodeDef={nodeDef}
          nodeUuids={selectedNodeUuids}
          onClose={onDeleteDialogClose}
          onDeleted={clearSelection}
          recordUuid={recordUuid}
        />
      )}
    </div>
  )
}

export default NodeDefEntityTable
