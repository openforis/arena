import axios from 'axios'

import { Dates } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import { AppSavingActions } from '@webapp/store/app'
import { SurveyState } from '@webapp/store/survey'
import { I18nState } from '@webapp/store/system'
import { LoaderActions, NotificationActions } from '@webapp/store/ui'
import * as RecordState from '../state'

import * as ActionTypes from './actionTypes'
import { checkAndConfirmUpdateNode } from './common'
import { enqueueNodeRequest } from './nodeRequestsQueue'
import { flushNodeUpdate } from './update'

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
    dispatch(NotificationActions.notifyInfo({ key: 'recordView.justDeleted' }))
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
