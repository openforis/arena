import axios from 'axios'

import { Dates, Records } from '@openforis/arena-core'

import type { ArenaAnyNodeDef } from '@openforis/arena-core'

import { WebSocketEvents } from '@common/webSocket/webSocketEvents'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as AppWebSocket from '@webapp/app/appWebSocket'
import { AppSavingActions } from '@webapp/store/app'
import { SurveyState } from '@webapp/store/survey'
import { I18nState } from '@webapp/store/system'
import * as API from '@webapp/service/api'
import { DialogConfirmActions, LoaderActions, NotificationActions } from '@webapp/store/ui'
import * as RecordState from '../state'

import * as ActionTypes from './actionTypes'
import { checkAndConfirmUpdateNode } from './common'
import { enqueueNodeRequest } from './nodeRequestsQueue'
import { checkInRecord } from './checkIn'
import { flushNodeUpdate } from './update'

const waitForRecordNodesUpdateCompleted = (recordUuid: string) =>
  new Promise<void>((resolve) => {
    const onCompleted = (content?: { recordUuid?: string }) => {
      if (content?.recordUuid === recordUuid) {
        AppWebSocket.off(WebSocketEvents.nodesUpdateCompleted, onCompleted)
        resolve()
      }
    }
    AppWebSocket.on(WebSocketEvents.nodesUpdateCompleted, onCompleted)
  })

const _sendNodeDeleteRequest = async ({ dispatch, getState, nodeUuid, clearNonApplicableValuesConfirmed = false }) => {
  dispatch(AppSavingActions.showAppSaving())

  const state = getState()
  const record = RecordState.getRecord(state)
  const surveyId = SurveyState.getSurveyId(state)
  const recordUuid = Record.getUuid(record)
  const cycle = Record.getCycle(record)
  const draft = Record.isPreview(record)

  await enqueueNodeRequest(() =>
    axios.delete(`/api/survey/${surveyId}/record/${recordUuid}/node/${nodeUuid}`, {
      data: {
        cycle,
        draft,
        timezoneOffset: Dates.getTimezoneOffset(),
        lang: I18nState.getLang(),
        ...(clearNonApplicableValuesConfirmed ? { clearNonApplicableValuesConfirmed } : {}),
      },
    })
  )
}

const selectedNodesNeedEnumeratedConfirm = ({
  getState,
  nodeDef,
  nodeUuids,
}: {
  getState: () => unknown
  nodeDef: ArenaAnyNodeDef
  nodeUuids: string[]
}) => {
  const survey = SurveyState.getSurvey(getState())
  const record = RecordState.getRecord(getState())
  return nodeUuids.some((nodeUuid) => {
    const node = Record.getNodeByUuid(nodeUuid)(record)
    if (!node) return false
    return (Records.findDependentEnumeratedEntityDefsNotEmpty({ survey, node, nodeDef })(record) ?? []).length > 0
  })
}

const sendTableNodesDelete = async ({
  getState,
  nodeDef,
  nodeUuids,
  clearNonApplicableValuesConfirmed = false,
}: {
  getState: () => unknown
  nodeDef: ArenaAnyNodeDef
  nodeUuids: string[]
  clearNonApplicableValuesConfirmed?: boolean
}) => {
  const state = getState()
  const record = RecordState.getRecord(state)
  const surveyId = SurveyState.getSurveyId(state)
  const recordUuid = Record.getUuid(record)
  for (const nodeUuid of nodeUuids) {
    flushNodeUpdate(nodeUuid)
  }
  const result = await API.deleteRecordTableNodes({
    surveyId,
    recordUuid,
    nodeDefUuid: NodeDef.getUuid(nodeDef),
    nodeUuids,
    cycle: Record.getCycle(record),
    draft: Record.isPreview(record),
    timezoneOffset: Dates.getTimezoneOffset(),
    lang: I18nState.getLang(),
    clearNonApplicableValuesConfirmed,
  })
  if (result?.confirmationRequired) {
    return { confirmationRequired: true }
  }
  await waitForRecordNodesUpdateCompleted(recordUuid)
  return { confirmationRequired: false }
}

/** Deletes the selected table rows with one batch request. */
export const removeTableNodes =
  (nodeDef: ArenaAnyNodeDef, nodeUuids: string[], clearNonApplicableValuesConfirmed = false) =>
  async (dispatch, getState) => {
    if (nodeUuids.length === 0) return { confirmationRequired: false }

    const runDelete = () =>
      sendTableNodesDelete({ getState, nodeDef, nodeUuids, clearNonApplicableValuesConfirmed })

    if (!clearNonApplicableValuesConfirmed && selectedNodesNeedEnumeratedConfirm({ getState, nodeDef, nodeUuids })) {
      return new Promise<{ confirmationRequired: boolean }>((resolve, reject) => {
        dispatch(
          DialogConfirmActions.showDialogConfirm({
            key: 'surveyForm:confirmUpdateDependentEnumeratedEntities',
            onOk: () => {
              void runDelete().then(resolve).catch(reject)
            },
          })
        )
      })
    }

    dispatch(AppSavingActions.showAppSaving())
    try {
      return await runDelete()
    } finally {
      dispatch(AppSavingActions.hideAppSaving())
    }
  }

export const deleteTableNodesClearNonApplicableValuesConfirmed =
  ({ nodeDef, nodeUuids }: { nodeDef: ArenaAnyNodeDef; nodeUuids: string[] }) =>
  async (dispatch, getState) => {
    const result = await removeTableNodes(nodeDef, nodeUuids, true)(dispatch, getState)
    if (result?.confirmationRequired) return result
    const record = RecordState.getRecord(getState())
    await dispatch(
      checkInRecord({
        draft: Record.isPreview(record),
        noHeader: true,
        pageNodeDefUuid: null,
        pageNodeUuid: null,
        recordUuid: Record.getUuid(record),
      })
    )
    return result
  }

export const removeNode = (nodeDef, node) => (dispatch, getState) => {
  const onOk = async () => {
    const nodeUuid = Node.getUuid(node)
    // the node could be not yet created server side (e.g. code item checked and unchecked quickly)
    flushNodeUpdate(nodeUuid)
    dispatch({ type: ActionTypes.nodeDelete, node })
    await _sendNodeDeleteRequest({ dispatch, getState, nodeUuid })
  }
  checkAndConfirmUpdateNode({ dispatch, getState, node, nodeDef, onOk })
}

// sends again a node deletion, confirming that the values of attributes becoming non-applicable can be cleared
export const deleteNodeClearNonApplicableValuesConfirmed = (nodeUuid) => async (dispatch, getState) =>
  _sendNodeDeleteRequest({ dispatch, getState, nodeUuid, clearNonApplicableValuesConfirmed: true })

export const recordDeleted =
  (navigate, goBack = true) =>
  (dispatch) => {
    dispatch({ type: ActionTypes.recordDelete })
    dispatch(NotificationActions.notifyInfo({ key: 'recordView:justDeleted' }))
    if (goBack) {
      navigate(-1)
    }
  }

export const deleteRecord =
  ({ navigate, recordUuid: recordUuidParam = null, goBackOnDelete = true, onRecordsUpdate = null }) =>
  async (dispatch, getState) => {
    dispatch(LoaderActions.showLoader())

    const state = getState()

    const surveyId = SurveyState.getSurveyId(state)
    const recordUuid = recordUuidParam || RecordState.getRecordUuid(state)

    await axios.delete(`/api/survey/${surveyId}/record/${recordUuid}`)

    dispatch(LoaderActions.hideLoader())

    dispatch(recordDeleted(navigate, goBackOnDelete))

    onRecordsUpdate?.()
  }

export const deleteRecords =
  ({ records, onRecordsUpdate = null }) =>
  async (dispatch, getState) => {
    dispatch(LoaderActions.showLoader())

    const state = getState()
    const surveyId = SurveyState.getSurveyId(state)
    await axios.delete(`/api/survey/${surveyId}/records`, {
      params: { recordUuids: records.map((record) => Record.getUuid(record)) },
    })

    dispatch(LoaderActions.hideLoader())

    dispatch(NotificationActions.notifyInfo({ key: 'dataView:recordDeleted', params: { count: records.length } }))

    onRecordsUpdate?.()
  }

export const deleteRecordUuidPreview = () => (dispatch) =>
  dispatch({ type: ActionTypes.recordUuidPreviewUpdate, recordUuid: null })
