import type { ArenaUuid } from '@openforis/arena-core'
import { ClusterBus, type ClusterEvent, WebSocketEvent, WebSocketServer } from '@openforis/arena-server'

import { WebSocketEvents } from '@common/webSocket/webSocketEvents'
import * as Log from '@server/log/log'
import ThreadManager from '@server/threads/threadManager'

import { NodesBatchReplies } from './nodesBatch/nodesBatchReplies'
import * as RecordSocketsMap from './recordSocketsMap'
import { SurveyRecordsThreadMap } from './surveyRecordsThreadMap'
import { RecordsUpdateThreadMessageTypes } from './thread/recordsThreadMessageTypes'

const Logger = Log.getLogger('SurveyRecordsThreadService')

const { get: getThreadByKey, getKey: getThreadKey } = SurveyRecordsThreadMap

const recordsUpdateThreadFileName = 'recordsUpdateThread.js'
const inactivityPeriod = 10 * 60 * 1000 // 10 mins
const threadTimeouts = {}

// ======
// THREAD
// ======

const clusterEventTargetType = 'recordsUpdateThread'
const clusterEventTypes = { surveyClear: 'surveyClear', recordClear: 'recordClear' }

const handleClusterEvent = (event: ClusterEvent) => {
  const { targetType, eventType, message } = event
  if (targetType !== clusterEventTargetType) return

  // Every cluster event is delivered to every dyno, including events about surveys/records this dyno
  // holds nothing for: use the plain lookup, not getThread(), which would reset the thread inactivity
  // timeout (preventing the thread from ever idling out) and could revive a thread being terminated.
  const thread = getThreadByKey(getThreadKey())
  if (!thread) return

  if (eventType === clusterEventTypes.surveyClear) {
    thread.postMessage({ type: RecordsUpdateThreadMessageTypes.surveyClear, ...message })
  } else if (eventType === clusterEventTypes.recordClear) {
    thread.postMessage({ type: RecordsUpdateThreadMessageTypes.recordClear, ...message })
  }
}

// Exported under a test-only name so tests can invoke it directly, without needing to intercept
// the ClusterBus.onEvent registration call below (which runs at module-load time, before any
// test's jest.spyOn setup could possibly run).
export const _handleClusterEventForTest = handleClusterEvent

ClusterBus.onEvent(handleClusterEvent)

// ====== CREATE
const _createThread = () => {
  const threadData = {}
  const threadKey = getThreadKey()
  const notifyThreadMessage = createSequentialThreadMessagesNotifier()

  const handleMessageFromThread = (msg) => {
    const { type, content } = msg
    if (type === RecordsUpdateThreadMessageTypes.threadKill) {
      if (SurveyRecordsThreadMap.isZombie(threadKey)) {
        clearTimeout(threadTimeouts[threadKey])
        delete threadTimeouts[threadKey]

        const thread = getThreadByKey(threadKey)
        thread.terminate()
      }
    } else if (type === RecordsUpdateThreadMessageTypes.nodesBatchPersistResult) {
      // reply to a pending batch request: not a socket event
      NodesBatchReplies.resolveReply(content)
    } else {
      // errors are already logged by the notifier
      void notifyThreadMessage({ eventType: type, content })
    }
  }

  const exitHandler = () => {
    SurveyRecordsThreadMap.remove(threadKey)
  }

  const thread = new ThreadManager(recordsUpdateThreadFileName, threadData, handleMessageFromThread, exitHandler)

  return SurveyRecordsThreadMap.put(threadKey, thread)
}

// ====== DELETE
const _killThreadByKey = (threadKey: string) => {
  clearTimeout(threadTimeouts[threadKey])
  const thread = getThreadByKey(threadKey)

  if (thread) {
    SurveyRecordsThreadMap.markZombie(threadKey)
    thread.postMessage({ type: RecordsUpdateThreadMessageTypes.threadKill })
  }
}

const killThread = () => {
  const threadKey = getThreadKey()
  _killThreadByKey(threadKey)
}

const clearSurveyDataFromThread = ({
  surveyId,
  cycle = null,
  draft = false,
}: {
  surveyId: number
  cycle?: string
  draft?: boolean
}) => {
  ClusterBus.publish({
    targetType: clusterEventTargetType,
    targetId: `survey-${surveyId}`,
    eventType: clusterEventTypes.surveyClear,
    message: { surveyId, cycle, draft },
  }).catch((error) => Logger.error(`error publishing surveyClear cluster event: ${error}`))
}

const clearRecordDataFromThread = ({
  surveyId,
  cycle,
  draft,
  recordUuid,
}: {
  surveyId: number
  cycle: string
  draft: boolean
  recordUuid: ArenaUuid
}) => {
  ClusterBus.publish({
    targetType: clusterEventTargetType,
    targetId: recordUuid,
    eventType: clusterEventTypes.recordClear,
    message: { surveyId, cycle, draft, recordUuid },
  }).catch((error) => Logger.error(`error publishing recordClear cluster event: ${error}`))
}

// ====== READ

const _resetThreadInactivityTimeout = (threadKey: string) => {
  clearTimeout(threadTimeouts[threadKey])

  // After one hour of inactivity, thread gets killed and user is notified
  threadTimeouts[threadKey] = setTimeout(_killThreadByKey.bind(null, threadKey), inactivityPeriod)
}

const getThread = () => {
  const threadKey = getThreadKey()
  if (SurveyRecordsThreadMap.isZombie(threadKey)) {
    SurveyRecordsThreadMap.reviveZombie(threadKey)
  }
  const thread = getThreadByKey(threadKey)
  if (thread) {
    _resetThreadInactivityTimeout(threadKey)
  }
  return thread
}

const getOrCreatedThread = () => {
  let thread = getThread()
  if (!thread) {
    thread = _createThread()
    const threadKey = getThreadKey()
    _resetThreadInactivityTimeout(threadKey)
  }
  return thread
}

// ====== WebSocket notification

const { assocSocket, dissocSocket, dissocSocketBySocketId } = RecordSocketsMap

const notifyRecordUpdateToSockets = async ({
  eventType,
  content,
}: {
  eventType: string
  content: { recordUuid: ArenaUuid }
}) => {
  const { recordUuid } = content
  const socketIds = await RecordSocketsMap.getSocketIdsByRecordUuid(recordUuid)
  for (const socketId of socketIds) {
    if (/* NOSONAR */ await WebSocketServer.isSocketConnected(socketId)) {
      WebSocketServer.notifySocket(socketId, eventType, content)
    } else {
      // socket has been disconnected without checking out the record
      await RecordSocketsMap.dissocSocket({ recordUuid, socketId }) // NOSONAR
    }
  }
}

const notifyRecordUpdateToSocket = async ({
  socketId,
  eventType,
  content,
}: {
  socketId: string
  eventType: string
  content: unknown
}) => {
  if (socketId && (await WebSocketServer.isSocketConnected(socketId))) {
    WebSocketServer.notifySocket(socketId, eventType, content)
  }
}

// forwards a message coming from the records update thread to the sockets interested in it
const notifyThreadMessageToSockets = async ({
  eventType,
  content,
}: {
  eventType: string
  content: { recordUuid: ArenaUuid; socketId?: string }
}) => {
  if (eventType === WebSocketEvents.nodesUpdateClearNonApplicableValuesConfirm) {
    // only the user who requested the update has to confirm it
    await notifyRecordUpdateToSocket({ socketId: content.socketId, eventType, content })
  } else {
    await notifyRecordUpdateToSockets({ eventType, content })
  }
}

// Notifying a message is async (sockets lookup): without chaining, a message could reach the sockets before the
// previous one (e.g. stale nodes sent first by the thread overwriting the updated ones in the client).
// Returns a function notifying the messages in the order it receives them.
export const createSequentialThreadMessagesNotifier = () => {
  let lastNotification = Promise.resolve()
  return ({ eventType, content }) => {
    lastNotification = lastNotification
      .then(() => notifyThreadMessageToSockets({ eventType, content }))
      .catch((error) => Logger.error(`error notifying record update to sockets: ${error}`))
    return lastNotification
  }
}

const notifyRecordDeleteToSockets = async ({
  socketIdUser,
  recordUuid,
  notifySameUser = true,
}: {
  socketIdUser: string
  recordUuid: ArenaUuid
  notifySameUser?: boolean
}) => {
  // Notify other users viewing or editing the record it has been deleted
  const socketIds = await RecordSocketsMap.getSocketIdsByRecordUuid(recordUuid)
  socketIds.forEach((socketId) => {
    if (socketId !== socketIdUser || notifySameUser) {
      WebSocketServer.notifySocket(socketId, WebSocketEvent.recordDelete, recordUuid)
    }
  })
  await RecordSocketsMap.dissocSocketsByRecordUuid(recordUuid)
}

export const RecordsUpdateThreadService = {
  getOrCreatedThread,
  getThread,
  killThread,
  clearSurveyDataFromThread,
  clearRecordDataFromThread,
  // sockets
  assocSocket,
  notifyRecordUpdateToSockets,
  notifyThreadMessageToSockets,
  notifyRecordDeleteToSockets,
  dissocSocket,
  dissocSocketBySocketId,
}
