import { type ArenaUser, ArenaUuid, SystemError as ArenaSystemError } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as RecordValidation from '@core/record/recordValidation'
import * as NodeDef from '@core/survey/nodeDef'
import * as Validation from '@core/validation/validation'
import type { DbClient } from '@server/db/db'
import type { QualifierFilter } from '@server/modules/record/repository/qualifierFiltersSqlConditions'
import {
  NodesBatchProcessorDeps,
  processNodesBatch,
} from '@server/modules/record/service/update/nodesBatch/nodesBatchProcessor'
import * as RB from '../../utils/recordBuilder'
import * as RecordUtils from '../../utils/recordUtils'
import * as SB from '../../utils/surveyBuilder'

const user = { uuid: 'user-uuid', authGroups: [{ name: 'systemAdmin' }] } as unknown as ArenaUser
const nobody = { uuid: 'nobody-uuid', authGroups: [] } as unknown as ArenaUser

describe('processNodesBatch', () => {
  let survey: any
  let record: any
  let recordUuid: ArenaUuid
  let aUuid: ArenaUuid
  let bUuid: ArenaUuid
  let cUuid: ArenaUuid

  beforeAll(async () => {
    survey = await SB.survey(
      user,
      SB.entity(
        'root',
        SB.attribute('root_key').key(),
        SB.attribute('a', NodeDef.nodeDefType.integer),
        SB.attribute('b', NodeDef.nodeDefType.integer),
        SB.attribute('c', NodeDef.nodeDefType.integer)
      )
    ).build()
    record = RB.record(
      user,
      survey,
      RB.entity('root', RB.attribute('root_key', '1'), RB.attribute('a', 1), RB.attribute('b', 2), RB.attribute('c', 3))
    ).build()
    recordUuid = Record.getUuid(record)
    aUuid = Node.getUuid(RecordUtils.findNodeByPath('root/a')(survey, record))
    bUuid = Node.getUuid(RecordUtils.findNodeByPath('root/b')(survey, record))
    cUuid = Node.getUuid(RecordUtils.findNodeByPath('root/c')(survey, record))
  })

  const msgOf = (edits: unknown[]) => ({
    type: 'nodesBatchPersist',
    requestId: 'req-1',
    user,
    surveyId: 1,
    cycle: '0',
    draft: false as const,
    recordUuid,
    edits: edits as any,
    timezoneOffset: 0,
    lang: 'en',
    deadline: 10_000,
  })

  // in-memory stand-ins for the thread: persistNode merges the node and notifies the listeners
  const createDeps = ({
    failOnNodeUuid = null,
    validationFor = () => ({}),
    lockError = null,
    recordInDb = record,
    nodeRecordUuids = {},
    now = 1000,
    persistNow,
    matchesQualifiers = () => true,
    stepAndOwnerInDb = undefined,
    nodeDefUuidsToClear = [],
  }: {
    failOnNodeUuid?: ArenaUuid | null
    validationFor?: (node: any) => any
    lockError?: Error | null
    recordInDb?: any
    nodeRecordUuids?: Record<ArenaUuid, ArenaUuid>
    now?: number | (() => number)
    persistNow?: () => void
    matchesQualifiers?: (params: { pendingNode: any }) => boolean
    // step and owner as they are in the database, when they differ from the (cached) record
    stepAndOwnerInDb?: { step: string; ownerUuid: ArenaUuid } | null
    nodeDefUuidsToClear?: ArenaUuid[]
  } = {}) => {
    const posted: any[] = []
    const errors: string[] = []
    const calls = { cacheRecord: 0, clearCachedRecord: 0, persistNode: 0, insideLock: false, postedInsideLock: 0 }
    const deps: NodesBatchProcessorDeps = {
      now: typeof now === 'function' ? now : () => now,
      getSurvey: async () => survey,
      runWithRecordLock: async (_recordUuid, fn) => {
        if (lockError) throw lockError
        calls.insideLock = true
        try {
          return await fn('tx' as unknown as DbClient)
        } finally {
          calls.insideLock = false
        }
      },
      getOrFetchRecord: async () => recordInDb,
      fetchRecordStepAndOwner: async () =>
        stepAndOwnerInDb === undefined
          ? recordInDb && { step: Record.getStep(recordInDb), ownerUuid: Record.getOwnerUuid(recordInDb) }
          : stepAndOwnerInDb,
      fetchQualifierFilters: async () => [{ nodeDef: 'qualifier' }] as unknown as QualifierFilter[],
      recordMatchesQualifierFilters: ({ pendingNode }) => matchesQualifiers({ pendingNode }),
      findNodeRecordUuid: async ({ nodeUuid, t }) => {
        expect(t).toBe('tx')
        return nodeRecordUuids[nodeUuid] ?? null
      },
      logError: (message) => {
        errors.push(message)
      },
      findNodeDefUuidsToClear: async () => nodeDefUuidsToClear,
      persistNode: async (
        { record: recordParam, node, nodesUpdateListener, nodesValidationListener }: any,
        t: unknown
      ) => {
        expect(t).toBe('tx')
        calls.persistNode += 1
        persistNow?.()
        if (Node.getUuid(node) === failOnNodeUuid) throw new Error('boom')
        nodesUpdateListener({ [Node.getUuid(node)]: node })
        nodesValidationListener(validationFor(node))
        return Record.assocNode(node)(recordParam)
      },
      cacheRecord: async () => {
        calls.cacheRecord += 1
      },
      clearCachedRecord: async () => {
        calls.clearCachedRecord += 1
      },
      postMessage: (message: any) => {
        if (calls.insideLock) calls.postedInsideLock += 1
        posted.push(message)
      },
    }
    return { deps, posted, calls, errors }
  }

  test('a request past its deadline is failed with applyTimeout before the lock and writes nothing', async () => {
    const { deps, calls, posted } = createDeps({ now: 10_001 })
    const results = await processNodesBatch({
      msg: msgOf([
        { index: 0, nodeUuid: aUuid, from: 1, to: 10 },
        { index: 1, nodeUuid: bUuid, from: 2, to: 20 },
      ]),
      deps,
    })
    expect(results).toEqual([
      { index: 0, status: 'failed', messageKey: 'appErrors:aiApplyTimeout' },
      { index: 1, status: 'failed', messageKey: 'appErrors:aiApplyTimeout' },
    ])
    expect(calls.persistNode).toBe(0)
    expect(posted).toEqual([])
  })

  test('a deadline passed while waiting for the lock also fails the edits without writing', async () => {
    let clock = 1000
    const { deps, calls } = createDeps()
    const runWithRecordLock = deps.runWithRecordLock
    deps.now = () => clock
    deps.runWithRecordLock = (recordUuidParam, fn) => {
      clock = 10_001 // the lock wait used up the time
      return runWithRecordLock(recordUuidParam, fn)
    }
    const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 10 }]), deps })
    expect(results).toEqual([{ index: 0, status: 'failed', messageKey: 'appErrors:aiApplyTimeout' }])
    expect(calls.persistNode).toBe(0)
  })

  test('applies the matching edits, refuses the changed ones, and posts events after commit', async () => {
    const { deps, posted, calls } = createDeps()
    const results = await processNodesBatch({
      msg: msgOf([
        { index: 4, nodeUuid: aUuid, from: 1, to: 10 },
        { index: 1, nodeUuid: bUuid, from: 99, to: 20 },
      ]),
      deps,
    })
    expect(results).toEqual([
      { index: 1, status: 'conflict' },
      { index: 4, status: 'applied' },
    ])
    expect(calls.persistNode).toBe(1)
    expect(calls.cacheRecord).toBe(1)
    expect(calls.postedInsideLock).toBe(0)
    expect(posted.map((message) => message.type)).toEqual([
      'nodesUpdate',
      'nodeValidationsUpdate',
      'nodesUpdateCompleted',
    ])
    expect(posted[0].content.recordUuid).toBe(recordUuid)
    expect(posted[2].content).toEqual({ recordUuid })
  })

  test('an edit that would clear non-applicable values is refused without writing', async () => {
    const { deps, calls } = createDeps({ nodeDefUuidsToClear: ['def-1'] })
    const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 10 }]), deps })
    expect(results).toEqual([{ index: 0, status: 'failed', messageKey: 'appErrors:record.nodesBatchWouldClearValues' }])
    expect(calls.persistNode).toBe(0)
  })

  test('a preview record is a conflict: its edits are not written', async () => {
    const { deps, calls } = createDeps({ recordInDb: { ...record, [Record.keys.preview]: true } })
    const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 10 }]), deps })
    expect(results).toEqual([{ index: 0, status: 'conflict' }])
    expect(calls.persistNode).toBe(0)
  })

  test('a persist error rolls back the record: the failing edit gets the error, the others are rolled back', async () => {
    const { deps, posted, calls, errors } = createDeps({ failOnNodeUuid: bUuid })
    const results = await processNodesBatch({
      msg: msgOf([
        { index: 0, nodeUuid: aUuid, from: 1, to: 10 },
        { index: 1, nodeUuid: cUuid, from: 99, to: 30 },
        { index: 2, nodeUuid: bUuid, from: 2, to: 20 },
        { index: 3, nodeUuid: 'unchecked-node', from: null, to: 1 },
      ]),
      deps,
    })
    expect(results).toEqual([
      { index: 0, status: 'failed', messageKey: 'appErrors:record.nodesBatchRolledBack' },
      { index: 1, status: 'conflict' },
      { index: 2, status: 'failed', messageKey: 'appErrors:record.nodesBatchUnexpected' },
      { index: 3, status: 'failed', messageKey: 'appErrors:record.nodesBatchRolledBack' },
    ])
    expect(posted).toEqual([])
    expect(calls.cacheRecord).toBe(0)
    expect(calls.clearCachedRecord).toBe(1)
    expect(errors).toHaveLength(1)
    expect(errors[0]).toContain('boom')
  })

  test('the text of an unexpected error stays in the server log and is never sent to the client', async () => {
    const secret = 'connect ECONNREFUSED 10.0.0.5:5432 password=hunter2'
    const { deps, errors } = createDeps()
    deps.persistNode = async () => {
      throw new Error(secret)
    }
    const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 10 }]), deps })
    expect(results).toEqual([{ index: 0, status: 'failed', messageKey: 'appErrors:record.nodesBatchUnexpected' }])
    expect(JSON.stringify(results)).not.toContain('hunter2')
    expect(errors).toHaveLength(1)
    expect(errors[0]).toContain(secret)
  })

  test('a deadline passed between two edits rolls the record back: no edit commits after the timeout was reported', async () => {
    let clock = 1000
    const { deps, posted, calls } = createDeps({
      now: () => clock,
      persistNow: () => {
        clock = 10_001 // the first edit used up the time
      },
    })
    const results = await processNodesBatch({
      msg: msgOf([
        { index: 0, nodeUuid: aUuid, from: 1, to: 10 },
        { index: 1, nodeUuid: bUuid, from: 2, to: 20 },
        { index: 2, nodeUuid: cUuid, from: 3, to: 30 },
      ]),
      deps,
    })
    expect(results).toEqual([
      { index: 0, status: 'failed', messageKey: 'appErrors:aiApplyTimeout' },
      { index: 1, status: 'failed', messageKey: 'appErrors:aiApplyTimeout' },
      { index: 2, status: 'failed', messageKey: 'appErrors:aiApplyTimeout' },
    ])
    // the transaction is aborted by an error: nothing is cached, no events are sent
    expect(calls.persistNode).toBe(1)
    expect(calls.cacheRecord).toBe(0)
    expect(calls.clearCachedRecord).toBe(1)
    expect(posted).toEqual([])
  })

  test('a deadline passed during the last edit also rolls the record back, before the commit', async () => {
    let clock = 1000
    const { deps, posted, calls, errors } = createDeps({
      now: () => clock,
      persistNow: () => {
        clock = 10_001
      },
    })
    const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 10 }]), deps })
    expect(results).toEqual([{ index: 0, status: 'failed', messageKey: 'appErrors:aiApplyTimeout' }])
    expect(calls.cacheRecord).toBe(0)
    expect(posted).toEqual([])
    // an expected outcome, not an error to investigate
    expect(errors).toEqual([])
  })

  describe('permission inside the lock', () => {
    const forbidden = (index: number) => ({ index, status: 'failed', messageKey: 'appErrors:forbidden' })

    test('a record moved to the analysis step after the request was checked is refused, nothing is written', async () => {
      const { deps, calls, posted } = createDeps({ recordInDb: { ...record, step: '3' } })
      const results = await processNodesBatch({
        msg: msgOf([
          { index: 0, nodeUuid: aUuid, from: 1, to: 10 },
          { index: 1, nodeUuid: bUuid, from: 2, to: 20 },
        ]),
        deps,
      })
      expect(results).toEqual([forbidden(0), forbidden(1)])
      expect(calls.persistNode).toBe(0)
      expect(posted).toEqual([])
    })

    test('a promotion to analysis that the cached record does not know is refused: the step is read under the lock', async () => {
      // the thread cache can be stale: updating the step does not change the date the cache is checked with
      const { deps, calls } = createDeps({ stepAndOwnerInDb: { step: '3', ownerUuid: Record.getOwnerUuid(record) } })
      const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 10 }]), deps })
      expect(results).toEqual([forbidden(0)])
      expect(calls.persistNode).toBe(0)
    })

    describe('a user who edits their own records only', () => {
      const surveyUuidOfSurvey = () => Record.getSurveyUuid(record) ?? 'survey-uuid'
      const ownerUser = () =>
        ({
          uuid: 'owner-uuid',
          authGroups: [
            { surveyUuid: surveyUuidOfSurvey(), name: 'dataEditor', recordSteps: { '1': 'own', '2': 'own' } },
          ],
        }) as unknown as ArenaUser
      const ownedRecord = () => ({ ...record, surveyUuid: surveyUuidOfSurvey(), ownerUuid: 'owner-uuid' })

      test('edits the record they own', async () => {
        const { deps, calls } = createDeps({ recordInDb: ownedRecord() })
        const message = { ...msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 10 }]), user: ownerUser() }
        expect(await processNodesBatch({ msg: message, deps })).toEqual([{ index: 0, status: 'applied' }])
        expect(calls.persistNode).toBe(1)
      })

      test('is refused when the owner changed in the database and the cached record does not know it', async () => {
        const { deps, calls } = createDeps({
          recordInDb: ownedRecord(),
          stepAndOwnerInDb: { step: '1', ownerUuid: 'someone-else' },
        })
        const message = { ...msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 10 }]), user: ownerUser() }
        expect(await processNodesBatch({ msg: message, deps })).toEqual([forbidden(0)])
        expect(calls.persistNode).toBe(0)
      })
    })

    test('a user who may not edit the record is refused', async () => {
      const { deps, calls } = createDeps()
      const message = { ...msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 10 }]), user: nobody }
      expect(await processNodesBatch({ msg: message, deps })).toEqual([forbidden(0)])
      expect(calls.persistNode).toBe(0)
    })

    test('a record outside the group qualifiers of the user (as it is now) is refused', async () => {
      const { deps, calls } = createDeps({ matchesQualifiers: () => false })
      const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 10 }]), deps })
      expect(results).toEqual([forbidden(0)])
      expect(calls.persistNode).toBe(0)
    })

    test('a new value that takes the record out of the qualifiers is refused, the other edit is applied', async () => {
      const { deps, calls } = createDeps({
        // the record matches; the pending node of the edit of a (value 10) does not
        matchesQualifiers: ({ pendingNode }) => !pendingNode || Node.getValue(pendingNode) !== 10,
      })
      const results = await processNodesBatch({
        msg: msgOf([
          { index: 0, nodeUuid: aUuid, from: 1, to: 10 },
          { index: 1, nodeUuid: bUuid, from: 2, to: 20 },
        ]),
        deps,
      })
      expect(results).toEqual([forbidden(0), { index: 1, status: 'applied' }])
      expect(calls.persistNode).toBe(1)
    })
  })

  test('a lock timeout fails every edit with appErrors:record.lockTimeout', async () => {
    const { deps } = createDeps({ lockError: new ArenaSystemError('record.lockTimeout', { recordUuid }) })
    const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 2 }]), deps })
    expect(results).toEqual([
      { index: 0, status: 'failed', messageKey: 'appErrors:record.lockTimeout', params: { recordUuid } },
    ])
  })

  test('a record key duplicate on the edited node rolls the record back with the validation key', async () => {
    const { deps, posted } = createDeps({
      validationFor: (node) =>
        Validation.newInstance(false, { [Node.getUuid(node)]: RecordValidation.newValidationRecordDuplicate() }),
    })
    const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 2 }]), deps })
    expect(results).toEqual([{ index: 0, status: 'failed', messageKey: 'validationErrors:record.keyDuplicate' }])
    expect(posted).toEqual([])
  })

  test('a record deleted since the proposal: every edit is a conflict', async () => {
    const { deps, posted } = createDeps({ recordInDb: null })
    const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 2 }]), deps })
    expect(results).toEqual([{ index: 0, status: 'conflict' }])
    expect(posted).toEqual([])
  })

  test('a record of another cycle: every edit is a conflict and nothing is written', async () => {
    const otherCycle = { ...record, [Record.keys.cycle]: '1' }
    const { deps, calls } = createDeps({ recordInDb: otherCycle })
    const results = await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 1, to: 2 }]), deps })
    expect(results).toEqual([{ index: 0, status: 'conflict' }])
    expect(calls.persistNode).toBe(0)
  })

  test('nothing applied: no nodesUpdateCompleted and no cache write', async () => {
    const { deps, posted, calls } = createDeps()
    await processNodesBatch({ msg: msgOf([{ index: 0, nodeUuid: aUuid, from: 5, to: 2 }]), deps })
    expect(posted).toEqual([])
    expect(calls.cacheRecord).toBe(0)
  })

  test('a node of another record fails with nodeNotInRecord; a node that exists nowhere is a conflict', async () => {
    const { deps, posted } = createDeps({ nodeRecordUuids: { 'foreign-node': 'other-record-uuid' } })
    const results = await processNodesBatch({
      msg: msgOf([
        { index: 0, nodeUuid: 'foreign-node', from: 1, to: 2 },
        { index: 1, nodeUuid: 'gone-node', from: 1, to: 2 },
      ]),
      deps,
    })
    expect(results).toEqual([
      { index: 0, status: 'failed', messageKey: 'appErrors:record.nodeNotInRecord' },
      { index: 1, status: 'conflict' },
    ])
    expect(posted).toEqual([])
  })

  test('a node deleted from this very record stays a conflict', async () => {
    const { deps } = createDeps({ nodeRecordUuids: { 'deleted-node': recordUuid } })
    const results = await processNodesBatch({
      msg: msgOf([{ index: 0, nodeUuid: 'deleted-node', from: 1, to: 2 }]),
      deps,
    })
    expect(results).toEqual([{ index: 0, status: 'conflict' }])
  })

  test('a duplicate on the second edit rolls back the first one too: only the second gets the duplicate error', async () => {
    const { deps, posted, calls } = createDeps({
      validationFor: (node) =>
        Node.getUuid(node) === bUuid
          ? Validation.newInstance(false, { [bUuid]: RecordValidation.newValidationRecordDuplicate() })
          : {},
    })
    const results = await processNodesBatch({
      msg: msgOf([
        { index: 0, nodeUuid: aUuid, from: 1, to: 10 },
        { index: 1, nodeUuid: bUuid, from: 2, to: 20 },
      ]),
      deps,
    })
    expect(results).toEqual([
      { index: 0, status: 'failed', messageKey: 'appErrors:record.nodesBatchRolledBack' },
      { index: 1, status: 'failed', messageKey: 'validationErrors:record.keyDuplicate' },
    ])
    expect(calls.clearCachedRecord).toBe(1)
    expect(calls.cacheRecord).toBe(0)
    expect(posted).toEqual([])
  })
})
