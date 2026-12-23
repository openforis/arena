import {
  type ArenaRecord,
  type ArenaSurvey,
  ArenaUuid,
  Objects,
  Queue,
  Records,
  SystemError,
} from '@openforis/arena-core'
import { WebSocketEvent } from '@openforis/arena-server'

import { WebSocketEvents } from '@common/webSocket/webSocketEvents'
import { AppInfo } from '@core/app/appInfo'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as Survey from '@core/survey/survey'
import { isUuid } from '@core/uuid'
import { db, type DbClient } from '@server/db/db'
import * as Log from '@server/log/log'
import Thread from '@server/threads/thread'
import IdleTimeoutCache from '@server/utils/idleTimeoutCache'
import * as SurveyManager from '../../../../survey/manager/surveyManager'
import * as RecordManager from '../../../manager/recordManager'
import * as NodeRepository from '../../../repository/nodeRepository'
import { type NodesBatchProcessorDeps, processNodesBatch } from '../nodesBatch/nodesBatchProcessor'
import { buildNodesUpdateEvent, buildNodeValidationsUpdateEvent } from '../recordSocketEvents'

import { RecordsUpdateThreadMessageTypes } from './recordsThreadMessageTypes'

const Logger = Log.getLogger('RecordsUpdateThread')

// messages are built by the main thread (see RecordService / SurveyRecordsThreadService)
type RecordsUpdateThreadMessage = { type: string; [key: string]: any }

type SurveyData = { survey: ArenaSurvey; recordsCache: IdleTimeoutCache<ArenaRecord> }

const isClearNonApplicableValuesEnabled = (survey: ArenaSurvey) =>
  !Survey.isKeepNonApplicableValues(Survey.getSurveyInfo(survey))

// the user must confirm the update first (if it clears values) only when the request comes from a socket
const isClearNonApplicableValuesConfirmationNeeded = ({
  msg,
  survey,
}: {
  msg: { clearNonApplicableValuesConfirmed?: boolean; socketId?: string }
  survey: ArenaSurvey
}) => isClearNonApplicableValuesEnabled(survey) && !msg.clearNonApplicableValuesConfirmed && Boolean(msg.socketId)

const getNodeAndDescendants = ({ record, nodeUuid }: { record: ArenaRecord; nodeUuid: ArenaUuid }) => {
  const node = Record.getNodeByUuid(nodeUuid)(record)
  if (!node) return []
  return Record.getNodesArray(record).filter(
    (n) => Node.getUuid(n) === nodeUuid || Records.isNodeDescendantOf(n, node)(record)
  )
}

// Maximum time to wait for another dyno to release a record's advisory lock.
// There's a single RecordsUpdateThread per dyno processing messages one at a time, so an unbounded
// wait would stall every record edit on this dyno behind one slow record held elsewhere.
const recordLockTimeoutMs = 10000

// Postgres error code for "lock_not_available" (raised when lock_timeout expires)
const pgErrorCodeLockNotAvailable = '55P03'

// Serializes record mutations across dynos: acquires a transaction-scoped Postgres advisory
// lock keyed by recordUuid, runs fn with that transaction's client, and lets the lock be
// auto-released on commit/rollback.
const acquireRecordLockAndRun = <T>({ recordUuid, fn }: { recordUuid: ArenaUuid; fn: (t: DbClient) => Promise<T> }) =>
  db.tx(async (t) => {
    await t.none('SET LOCAL lock_timeout = $1', [`${recordLockTimeoutMs}ms`])
    try {
      await t.any('SELECT pg_advisory_xact_lock(hashtext($1))', [recordUuid])
      return await fn(t)
    } catch (error) {
      if (error?.code === pgErrorCodeLockNotAvailable) {
        // Some other transaction (another dyno's records thread waiting on the advisory lock, or
        // any other writer holding row locks on this record) kept this record locked for too long.
        // The timeout applies to the whole transaction, so map it - wherever it comes from - to an
        // expected, recoverable condition (see processNext's SystemError handling), so that only
        // this message fails instead of crashing the whole thread.
        throw new SystemError('record.lockTimeout', { recordUuid })
      }
      throw error
    }
  })

// Exported only so that tests can instantiate the thread class directly (in the main thread,
// overriding postMessage): the module still creates and initializes the real worker instance below.
export class RecordsUpdateThread extends Thread {
  messageProcessorByType: { [messageType: string]: (msg: RecordsUpdateThreadMessage) => unknown }
  processing: boolean
  queue: Queue<RecordsUpdateThreadMessage>
  surveysDataCache: IdleTimeoutCache<SurveyData>

  constructor(paramsObj?: Record<string, any>) {
    super(paramsObj)

    this.queue = new Queue()
    this.surveysDataCache = new IdleTimeoutCache()
    this.processing = false

    this.messageProcessorByType = {
      [RecordsUpdateThreadMessageTypes.recordInit]: this.processRecordInitMsg.bind(this),
      [RecordsUpdateThreadMessageTypes.recordAppInfoUpdate]: this.processRecordAppInfoUpdateMsg.bind(this),
      [RecordsUpdateThreadMessageTypes.recordReload]: this.processRecordReloadMsg.bind(this),
      [RecordsUpdateThreadMessageTypes.nodePersist]: this.processRecordNodePersistMsg.bind(this),
      [RecordsUpdateThreadMessageTypes.nodeDelete]: this.processRecordNodeDeleteMsg.bind(this),
      [RecordsUpdateThreadMessageTypes.nodesBatchPersist]: this.processNodesBatchPersistMsg.bind(this),
      [RecordsUpdateThreadMessageTypes.recordClear]: this.processRecordClearMsg.bind(this),
      [RecordsUpdateThreadMessageTypes.surveyClear]: this.processSurveyClearMsg.bind(this),
      [RecordsUpdateThreadMessageTypes.threadKill]: this.postMessage.bind(this),
    }
  }

  init() {
    // do nothing
  }

  handleNodesUpdated({ record, updatedNodes }) {
    const event = buildNodesUpdateEvent({ recordUuid: Record.getUuid(record), updatedNodes })
    if (event) {
      this.postMessage(event)
    }
  }

  /**
   * Asks the user (only the socket that sent the update) to confirm an update that would clear the values of
   * attributes becoming non-applicable; the update is not applied until it is sent again as confirmed.
   * @param {!object} params - The parameters.
   * @param {!object} params.msg - The message with the node update not applied yet.
   * @param {!string} params.recordUuid - The uuid of the record.
   * @param {!string[]} params.nodeDefUuidsToClear - The uuids of the node definitions whose values would be cleared.
   * @param {!object[]} params.nodesToRestore - The nodes (as stored) the client must restore if the user cancels.
   * @param {string[]} [params.nodeUuidsToRemove] - The uuids of nodes not stored yet the client must remove if the user cancels.
   */
  postClearNonApplicableValuesConfirm({
    msg,
    recordUuid,
    nodeDefUuidsToClear,
    nodesToRestore,
    nodeUuidsToRemove = [],
  }) {
    const { type, socketId, node, nodeUuid } = msg
    this.postMessage({
      type: WebSocketEvents.nodesUpdateClearNonApplicableValuesConfirm,
      content: {
        recordUuid,
        socketId,
        nodeDelete: type === RecordsUpdateThreadMessageTypes.nodeDelete,
        node,
        nodeUuid,
        nodeDefUuidsToClear,
        nodesToRestore,
        nodeUuidsToRemove,
      },
    })
  }

  handleNodesValidationUpdated({ record, validations }) {
    this.postMessage(buildNodeValidationsUpdateEvent({ record, validations }))
  }

  async onMessage(msg) {
    this.queue.enqueue(msg)
    await this.processNext()
  }

  async processNext() {
    if (!this.processing && !this.queue.isEmpty()) {
      this.processing = true

      const msg = this.queue.dequeue()
      try {
        await this.processMessage(msg)
      } catch (error) {
        // no rethrow: the queue goes on, a message behind this one must not wait for the next enqueue
        this.postProcessingError({ msg, error })
      } finally {
        this.processing = false
      }
      await this.processNext()
    }
  }

  postProcessingError({ msg, error }) {
    if (!(error instanceof SystemError)) {
      // unexpected error: notified as Thread.messageHandler does
      Logger.error(`Error processing message ${msg.type}: ${error}`, error?.stack)
      this.postMessage({ type: Thread.messageTypes.error, user: msg.user, error: String(error) })
      return
    }
    // SystemError is an expected error type, e.g. when there's a problem with expressions
    const recordUuid = msg.recordUuid ?? msg.node?.recordUuid
    const { key, params } = error
    const nestedError = params.error
    if (nestedError && nestedError instanceof SystemError) {
      params.error = { key: nestedError.key, params: nestedError.params }
    }
    this.postMessage({
      type: WebSocketEvent.applicationError,
      content: {
        key,
        params,
        recordUuid,
      },
    })
  }

  getSurveyDataKey(msg) {
    const { surveyId, cycle, draft } = msg
    return `${surveyId}_${cycle}_${draft}`
  }

  async getOrFetchSurveyData(msg) {
    const { surveyId, cycle, draft } = msg

    const key = this.getSurveyDataKey(msg)

    let data = this.surveysDataCache.get(key)
    if (data) {
      return data
    }

    const surveyDb = await SurveyManager.fetchSurveyAndNodeDefsAndRefDataBySurveyId({
      surveyId,
      cycle,
      draft,
      advanced: true,
      includeBigCategories: false,
      includeBigTaxonomies: false,
    })

    // always rebuild dependency graph to ensure it's up to date
    const dependencyGraph = await Survey.buildDependencyGraph(surveyDb)

    const survey = Survey.assocDependencyGraph(dependencyGraph)(surveyDb)

    data = {
      survey,
      recordsCache: new IdleTimeoutCache(),
    }
    this.surveysDataCache.set(key, data)

    return data
  }

  async processMessage(msg) {
    const { type } = msg
    Logger.debug('processing message', type)

    const messageProcessor = this.messageProcessorByType[type]
    if (messageProcessor) {
      await messageProcessor(msg)

      if ([RecordsUpdateThreadMessageTypes.nodePersist, RecordsUpdateThreadMessageTypes.nodeDelete].includes(type)) {
        const recordUuid = msg.recordUuid ?? msg.node?.recordUuid
        this.postMessage({ type: WebSocketEvent.nodesUpdateCompleted, content: { recordUuid } })
      }
    } else {
      Logger.debug(`Skipping unknown message type: ${type}`)
    }
  }

  async processRecordInitMsg(msg) {
    const { surveyId, recordUuid, user, timezoneOffset, lang } = msg

    const { survey, recordsCache } = await this.getOrFetchSurveyData(msg)

    await acquireRecordLockAndRun({
      recordUuid,
      fn: async (t) => {
        let record = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid }, t)

        record = await RecordManager.initNewRecord(
          {
            user,
            survey,
            record,
            timezoneOffset,
            lang,
            appInfo: AppInfo.currentAppInfo,
            nodesUpdateListener: (updatedNodes) => this.handleNodesUpdated.bind(this)({ record, updatedNodes }),
            nodesValidationListener: (validations) =>
              this.handleNodesValidationUpdated.bind(this)({ record, validations }),
          },
          t
        )
        await this.cacheRecordWithDbDateModified({ surveyId, recordUuid, record, recordsCache, t })
      },
    })
  }

  async processRecordAppInfoUpdateMsg(msg) {
    const { surveyId, recordUuid, user, timezoneOffset, lang } = msg

    const { survey, recordsCache } = await this.getOrFetchSurveyData(msg)

    await acquireRecordLockAndRun({
      recordUuid,
      fn: async (t) => {
        let record = await this.getOrFetchRecord({ msg, recordUuid, t })
        record = await RecordManager.updateAppInfoDependents(
          {
            user,
            survey,
            record,
            appInfo: AppInfo.currentAppInfo,
            timezoneOffset,
            lang,
            nodesUpdateListener: (updatedNodes) => this.handleNodesUpdated({ record, updatedNodes }),
            nodesValidationListener: (validations) => this.handleNodesValidationUpdated({ record, validations }),
          },
          t
        )
        await this.cacheRecordWithDbDateModified({ surveyId, recordUuid, record, recordsCache, t })
      },
    })
  }

  async processRecordReloadMsg(msg) {
    const { surveyId, recordUuid, user } = msg

    const { recordsCache } = await this.getOrFetchSurveyData(msg)

    if (!recordsCache.has(recordUuid)) return

    await acquireRecordLockAndRun({
      recordUuid,
      fn: async (t) => {
        const record = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid, user }, t)
        recordsCache.set(recordUuid, record)
      },
    })
  }

  async processRecordNodePersistMsg(msg) {
    const { surveyId, node, user, timezoneOffset, lang } = msg

    const { survey, recordsCache } = await this.getOrFetchSurveyData(msg)

    const recordUuid = Node.getRecordUuid(node)

    await acquireRecordLockAndRun({
      recordUuid,
      fn: async (t) => {
        let record = await this.getOrFetchRecord({ msg, recordUuid, t })

        if (isClearNonApplicableValuesConfirmationNeeded({ msg, survey })) {
          const nodeDefUuidsToClear = await RecordManager.findNodeDefUuidsToClearOnNodePersist({
            user,
            survey,
            record,
            node,
            timezoneOffset,
            lang,
          })
          if (nodeDefUuidsToClear.length > 0) {
            const nodeUuid = Node.getUuid(node)
            const nodeStored = Record.getNodeByUuid(nodeUuid)(record)
            this.postClearNonApplicableValuesConfirm({
              msg,
              recordUuid,
              nodeDefUuidsToClear,
              nodesToRestore: nodeStored ? [nodeStored] : [],
              nodeUuidsToRemove: nodeStored ? [] : [nodeUuid],
            })
            return
          }
        }

        record = await RecordManager.persistNode(
          {
            user,
            survey,
            record,
            node,
            timezoneOffset,
            lang,
            appInfo: AppInfo.currentAppInfo,
            clearNonApplicableValues: isClearNonApplicableValuesEnabled(survey),
            nodesUpdateListener: (updatedNodes) => this.handleNodesUpdated({ record, updatedNodes }),
            nodesValidationListener: (validations) => this.handleNodesValidationUpdated({ record, validations }),
          },
          t
        )
        await this.cacheRecordWithDbDateModified({ surveyId, recordUuid, record, recordsCache, t })
      },
    })
  }

  async processRecordNodeDeleteMsg(msg) {
    const { surveyId, nodeUuid, recordUuid, user, timezoneOffset, lang } = msg

    const { survey, recordsCache } = await this.getOrFetchSurveyData(msg)

    await acquireRecordLockAndRun({
      recordUuid,
      fn: async (t) => {
        let record = await this.getOrFetchRecord({ msg, recordUuid, t })

        if (isClearNonApplicableValuesConfirmationNeeded({ msg, survey })) {
          const nodeDefUuidsToClear = await RecordManager.findNodeDefUuidsToClearOnNodeDelete({
            user,
            survey,
            record,
            nodeUuid,
            timezoneOffset,
            lang,
          })
          if (nodeDefUuidsToClear.length > 0) {
            this.postClearNonApplicableValuesConfirm({
              msg,
              recordUuid,
              nodeDefUuidsToClear,
              nodesToRestore: getNodeAndDescendants({ record, nodeUuid }),
            })
            return
          }
        }

        record = await RecordManager.deleteNode(
          {
            user,
            survey,
            record,
            nodeUuid,
            timezoneOffset,
            lang,
            appInfo: AppInfo.currentAppInfo,
            nodesUpdateListener: (updatedNodes) => this.handleNodesUpdated({ record, updatedNodes }),
            nodesValidationListener: (validations) => this.handleNodesValidationUpdated({ record, validations }),
            clearNonApplicableValues: isClearNonApplicableValuesEnabled(survey),
          },
          t
        )
        await this.cacheRecordWithDbDateModified({ surveyId, recordUuid, record, recordsCache, t })
      },
    })
  }

  /**
   * Returns the thread operations used by the batch processor.
   * @returns {object} The processor dependencies.
   */
  getNodesBatchProcessorDeps(): NodesBatchProcessorDeps {
    return {
      getSurvey: async (msg) => (await this.getOrFetchSurveyData(msg)).survey,
      runWithRecordLock: (recordUuid, fn) => acquireRecordLockAndRun({ recordUuid, fn }),
      getOrFetchRecord: (params) => this.getOrFetchRecord(params),
      fetchRecordStepAndOwner: ({ msg, recordUuid, t }) =>
        RecordManager.fetchRecordStepAndOwner({ surveyId: msg.surveyId, recordUuid }, t),
      fetchQualifierFilters: ({ msg, survey, t }) =>
        SurveyManager.fetchUserQualifierFilters({ user: msg.user, survey }, t),
      recordMatchesQualifierFilters: (params) => RecordManager.recordMatchesQualifierFilters(params),
      findNodeRecordUuid: async ({ msg, nodeUuid, t }) =>
        // a malformed uuid would make the query fail and abort the record transaction
        isUuid(nodeUuid) ? NodeRepository.fetchNodeRecordUuid(msg.surveyId, nodeUuid, t) : null,
      logError: (message) => Logger.error(message),
      now: () => Date.now(),
      persistNode: (params, t) => RecordManager.persistNode({ ...params, appInfo: AppInfo.currentAppInfo }, t),
      findNodeDefUuidsToClear: (params) => RecordManager.findNodeDefUuidsToClearOnNodePersist(params),
      cacheRecord: async ({ msg, recordUuid, record, t }) => {
        const { recordsCache } = await this.getOrFetchSurveyData(msg)
        await this.cacheRecordWithDbDateModified({ surveyId: msg.surveyId, recordUuid, record, recordsCache, t })
      },
      clearCachedRecord: async ({ msg, recordUuid }) => {
        const { recordsCache } = await this.getOrFetchSurveyData(msg)
        recordsCache.delete(recordUuid)
      },
      postMessage: (message) => this.postMessage(message),
    }
  }

  /**
   * Applies the batch edits of one record and replies to the main thread with the results.
   * @param {object} msg - The nodesBatchPersist message.
   * @returns {Promise<void>} Resolved when the reply is posted.
   */
  async processNodesBatchPersistMsg(msg) {
    const { requestId, recordUuid } = msg
    // a record opened in a form stays cached; one cached only by this batch is dropped (nothing else removes it)
    // (a survey load error is reported by the processor, so it is ignored here)
    const recordsCache = await this.getOrFetchSurveyData(msg).then(
      (data) => data.recordsCache,
      () => null
    )
    const wasCached = recordsCache?.has(recordUuid)
    const results = await processNodesBatch({ msg, deps: this.getNodesBatchProcessorDeps() })
    if (recordsCache && !wasCached) recordsCache.delete(recordUuid)
    this.postMessage({
      type: RecordsUpdateThreadMessageTypes.nodesBatchPersistResult,
      content: { requestId, recordUuid, results },
    })
  }

  processRecordClearMsg(msg) {
    const { recordUuid } = msg

    // survey not cached: nothing to clear (don't fetch it, every dyno gets this message for every record)
    const recordsCache = this.surveysDataCache.get(this.getSurveyDataKey(msg))?.recordsCache
    if (!recordsCache) return

    recordsCache.delete(recordUuid)

    if (recordsCache.isEmpty()) {
      this.processSurveyClearMsg(msg)
    }
  }

  processSurveyClearMsg(msg) {
    const { surveyId, cycle } = msg

    const keysToDelete = []

    if (!Objects.isNil(cycle)) {
      const key = this.getSurveyDataKey(msg)
      keysToDelete.push(key)
    } else {
      const keyPrefix = `${surveyId}_`
      keysToDelete.push(...this.surveysDataCache.findKeys((key) => key.startsWith(keyPrefix)))
    }
    keysToDelete.forEach((key) => {
      this.surveysDataCache.delete(key)
    })
  }

  /**
   * Caches a record that has just been written inside the current transaction, stamping onto it the
   * authoritative date_modified produced by that write.
   *
   * The in-memory dateModified is stamped before validations and the RDB persistence run, while the
   * DB one is written afterwards: without this reconciliation the two always differ and
   * getOrFetchRecord's staleness check would consider the cached record stale on every single write,
   * forcing a full record reload on the next message.
   * @param {!object} params - The parameters.
   * @param {!object} params.record - The record to cache.
   * @param {!object} params.recordsCache - The cache to store the record into.
   * @param {!object} params.t - The transaction client used by the write.
   * @returns {Promise<void>} - A promise resolved when the record has been cached.
   */
  async cacheRecordWithDbDateModified({ surveyId, recordUuid, record, recordsCache, t }) {
    const dateModified = await RecordManager.fetchRecordDateModified({ surveyId, recordUuid }, t)
    recordsCache.set(recordUuid, dateModified ? Record.assocDateModified(dateModified)(record) : record)
  }

  async getOrFetchRecord({ msg, recordUuid, t }) {
    const { surveyId, user } = msg

    const { recordsCache } = await this.getOrFetchSurveyData(msg)

    const cachedRecord = recordsCache.get(recordUuid)
    const dbDateModified = await RecordManager.fetchRecordDateModified({ surveyId, recordUuid }, t)

    const cachedDateModified = cachedRecord ? Record.getDateModified(cachedRecord) : null
    const isCacheFresh =
      cachedRecord && dbDateModified && cachedDateModified && cachedDateModified.getTime() === dbDateModified.getTime()

    if (isCacheFresh) {
      return cachedRecord
    }

    // No cached copy, or another dyno committed a change since this dyno cached the record - refetch.
    const record = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid, user }, t)
    recordsCache.set(recordUuid, record)
    return record
  }
}

const thread = new RecordsUpdateThread()
thread.init()
