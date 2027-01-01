import type { ArenaAnyNodeDef, ArenaUuid } from '@openforis/arena-core'

import * as Survey from '@core/survey/survey'
import { SurveyState } from '@webapp/store/survey'
import { DialogConfirmActions } from '@webapp/store/ui/dialogConfirm'

import * as ActionTypes from './actionTypes'
import { getNodeDefLabelsToShow, prepareNodesToRestore } from './clearNonApplicableValuesConfirmUtils'
import { recordNodesUpdate } from './common'
import {
  deleteNodeClearNonApplicableValuesConfirmed,
  deleteTableNodesClearNonApplicableValuesConfirmed,
} from './delete'
import { persistNodeClearNonApplicableValuesConfirmed } from './update'

export type ClearNonApplicableValuesConfirmContent = {
  recordUuid: ArenaUuid
  nodeDelete: boolean
  node?: any
  nodeUuid?: ArenaUuid
  nodeUuids?: ArenaUuid[]
  nodeDefUuid?: ArenaUuid
  nodeDefUuidsToClear: ArenaUuid[]
  nodesToRestore: any[]
  nodeUuidsToRemove: ArenaUuid[]
}

// restores the nodes as stored on the server, replacing the ones updated or deleted locally before sending the request
const revertLocalUpdate =
  ({ nodesToRestore, nodeUuidsToRemove }: ClearNonApplicableValuesConfirmContent) =>
  (dispatch) => {
    for (const nodeUuid of nodeUuidsToRemove) {
      dispatch({ type: ActionTypes.nodeDelete, node: { uuid: nodeUuid } })
    }
    if (nodesToRestore.length > 0) {
      dispatch(recordNodesUpdate(prepareNodesToRestore(nodesToRestore)))
    }
  }

const selectClearNonApplicableValuesConfirmAction = ({
  nodeDelete,
  node,
  nodeUuid,
  nodeUuids,
  tableDef,
}: {
  nodeDelete: boolean
  node?: unknown
  nodeUuid?: ArenaUuid
  nodeUuids?: ArenaUuid[]
  tableDef: ArenaAnyNodeDef | null
}) => {
  if (nodeDelete && nodeUuids && tableDef) {
    return deleteTableNodesClearNonApplicableValuesConfirmed({ nodeDef: tableDef, nodeUuids })
  }
  if (nodeDelete) {
    return deleteNodeClearNonApplicableValuesConfirmed(nodeUuid)
  }
  return persistNodeClearNonApplicableValuesConfirmed(node)
}

/**
 * Asks the user to confirm a node update or deletion that would clear the values of attributes becoming non-applicable.
 * If confirmed, the request is sent again; otherwise, the local changes are reverted.
 */
export const confirmClearNonApplicableValues =
  (content: ClearNonApplicableValuesConfirmContent) =>
  (dispatch, getState): void => {
    const state = getState()
    const survey = SurveyState.getSurvey(state)
    const lang = SurveyState.getSurveyPreferredLang(state)
    const { nodeDelete, node, nodeUuid, nodeUuids, nodeDefUuid, nodeDefUuidsToClear } = content

    const nodeDefLabels = getNodeDefLabelsToShow({ survey, lang, nodeDefUuidsToClear })
    const tableDef = nodeDefUuid ? Survey.getNodeDefByUuid(nodeDefUuid)(survey) : null

    const onOk = selectClearNonApplicableValuesConfirmAction({
      nodeDelete,
      node,
      nodeUuid,
      nodeUuids,
      tableDef,
    })

    dispatch(
      DialogConfirmActions.showDialogConfirm({
        key: 'surveyForm:confirmClearNonApplicableValues',
        params: { nodeDefLabels: nodeDefLabels.join('\n') },
        onOk,
        dismissable: true,
        onCancel: revertLocalUpdate(content),
      })
    )
  }
