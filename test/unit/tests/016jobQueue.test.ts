import { type ArenaUser, ArenaUuid, JobStatus, UUIDs } from '@openforis/arena-core'
import { JobRepository, type JobRow, WebSocketServer } from '@openforis/arena-server'

import Job from '../../../server/job/job'
import { type JobInfo, JobQueue } from '../../../server/job/jobQueue'
import { jobStatus } from '../../../server/job/jobUtils'

// the queue internals read by the tests (private in JobQueue)
type JobQueueInternals = {
  _startNextJobChain: Promise<void> | null
  _jobUuidsByUserUuid: Record<ArenaUuid, Set<ArenaUuid>>
  _queue: JobInfo[]
}

const internals = (queue: JobQueue): JobQueueInternals => queue as unknown as JobQueueInternals

class TestJobQueue extends JobQueue {
  jobExecutorListener: (jobInfo: JobInfo) => void

  constructor(jobExecutorListener: (jobInfo: JobInfo) => void) {
    super()
    this.jobExecutorListener = jobExecutorListener
  }

  protected _executeJob(jobInfo: JobInfo) {
    setTimeout(() => {
      jobInfo.status = JobStatus.succeeded
      this.onJobEnd(jobInfo)
      this.jobExecutorListener(jobInfo)
    }, 200)
  }
}

const runDelayed = (func) => () => {
  setTimeout(func, 200)
}

const enqueueJobs = async ({ jobs }) => {
  const executedJobUuids = []
  await new Promise<void>((resolve, reject) => {
    const queue = new TestJobQueue((jobExecuted) => {
      executedJobUuids.push(jobExecuted.uuid)
      if (executedJobUuids.length === jobs.length) {
        resolve()
      }
    })
    jobs.some((job) => {
      try {
        queue.enqueue(job)
        return false
      } catch (error) {
        queue.destroy().then(runDelayed(() => reject(error)))
        return true
      }
    })
  })
  return executedJobUuids
}

const enqueueJobsAndExpectExecutionOrder = async ({ jobs, expectedExecutedJobUuids }) => {
  const executedJobUuids = await enqueueJobs({ jobs })
  expect(executedJobUuids).toEqual(expectedExecutedJobUuids)
}

const surveyId1 = 1
const surveyId2 = 2

const user1 = { uuid: UUIDs.v4() } as ArenaUser
const user2 = { uuid: UUIDs.v4() } as ArenaUser
const user3 = { uuid: UUIDs.v4() } as ArenaUser
const user4 = { uuid: UUIDs.v4() } as ArenaUser
const userGlobalTest = { uuid: UUIDs.v4() } as ArenaUser

describe('JobQueue test', () => {
  let jobRepositoryInsertSpy
  let getActiveByUserUuidSpy
  let getActiveBySurveyIdSpy
  let updateStatusSpy
  let notifyUserSpy

  beforeAll(() => {
    jobRepositoryInsertSpy = jest.spyOn(JobRepository, 'insert').mockResolvedValue({} as JobRow)
    getActiveByUserUuidSpy = jest.spyOn(JobRepository, 'getActiveByUserUuid').mockResolvedValue(null)
    getActiveBySurveyIdSpy = jest.spyOn(JobRepository, 'getActiveBySurveyId').mockResolvedValue(null)
    updateStatusSpy = jest.spyOn(JobRepository, 'updateStatus').mockResolvedValue({} as JobRow)
    notifyUserSpy = jest.spyOn(WebSocketServer, 'notifyUser').mockImplementation(() => {})
  })

  afterAll(() => {
    jobRepositoryInsertSpy.mockRestore()
    getActiveByUserUuidSpy.mockRestore()
    getActiveBySurveyIdSpy.mockRestore()
    updateStatusSpy.mockRestore()
    notifyUserSpy.mockRestore()
  })

  beforeEach(() => {
    getActiveByUserUuidSpy.mockReset().mockResolvedValue(null)
    getActiveBySurveyIdSpy.mockReset().mockResolvedValue(null)
    updateStatusSpy.mockReset().mockResolvedValue({})
    notifyUserSpy.mockReset().mockImplementation(() => {})
  })

  test('user can enqueue only one job', async () => {
    const job1 = new Job('SurveyJob', { surveyId: surveyId1, user: user1 })
    const job2 = new Job('SurveyJob', { surveyId: surveyId1, user: user1 })

    await expect(enqueueJobs({ jobs: [job1, job2] })).rejects.toThrow()
  })

  test('survey jobs executed sequentially', async () => {
    const job1 = new Job('SurveyJob', { surveyId: surveyId1, user: user1 })
    const job2 = new Job('SurveyJob', { surveyId: surveyId1, user: user2 })
    const job3 = new Job('SurveyJob', { surveyId: surveyId2, user: user3 })
    const job4 = new Job('SurveyJob', { surveyId: surveyId1, user: user4 })
    const jobs = [job1, job2, job3, job4]

    // expecting job 3 to be executed before job 2 while job 1 is still running
    const expectedExecutedJobUuids = [job1.uuid, job3.uuid, job2.uuid, job4.uuid]

    await enqueueJobsAndExpectExecutionOrder({ jobs, expectedExecutedJobUuids })
  })

  test('global jobs executed before survey ones', async () => {
    const job1 = new Job('SurveyJob', { surveyId: surveyId1, user: user1 })
    const job2 = new Job('SurveyJob', { surveyId: surveyId1, user: user2 })
    const job3 = new Job('SurveyJob', { surveyId: surveyId2, user: user2 })
    const job4 = new Job('GlobalJob', { user: user3 })
    const job5 = new Job('SurveyJob', { surveyId: surveyId2, user: user4 })
    const jobs = [job1, job2, job3, job4, job5]

    // All 5 jobs are enqueued synchronously, back-to-back, in the same tick. Since
    // job-start now requires an async cluster-wide DB check (task 4) before a job can
    // be promoted to "running", none of these 5 can be promoted synchronously within
    // its own enqueue() call anymore - by the time the first promotion decision is
    // actually made, all 5 are already sitting in the queue together, and
    // _findNextJobIndex's "global jobs run before survey ones" priority rule is
    // evaluated once, over the whole batch, rather than job-by-job as each one used to
    // be promoted immediately upon arrival. So job4 (global) now wins first pick
    // outright, ahead of even job1 - not because arrival order stopped mattering, but
    // because none of the 5 had a chance to be individually promoted before all 5
    // became visible together. This is an inherent consequence of the async check this
    // task adds, not a regression: the priority rule itself (global jobs preferred once
    // eligible) is unaffected, and still correctly applies once contention arises
    // between jobs that aren't all racing into the queue in the same synchronous tick.
    const expectedExecutedJobUuids = [job4.uuid, job1.uuid, job3.uuid, job2.uuid, job5.uuid]

    await enqueueJobsAndExpectExecutionOrder({ jobs, expectedExecutedJobUuids })
  })

  test('enqueue persists a job row for survey-scoped jobs', async () => {
    jobRepositoryInsertSpy.mockClear()
    const job = new Job('SurveyJob', { surveyId: surveyId1, user: user1 })

    await enqueueJobs({ jobs: [job] })

    expect(jobRepositoryInsertSpy).toHaveBeenCalledWith({
      uuid: job.uuid,
      userUuid: user1.uuid,
      surveyId: surveyId1,
      type: 'SurveyJob',
      params: { surveyId: surveyId1 },
    })
  })

  test('enqueue persists a job row for global (no-surveyId) jobs too', async () => {
    jobRepositoryInsertSpy.mockClear()
    const job = new Job('GlobalJob', { user: user1 })

    await enqueueJobs({ jobs: [job] })

    expect(jobRepositoryInsertSpy).toHaveBeenCalledWith({
      uuid: job.uuid,
      userUuid: user1.uuid,
      surveyId: undefined,
      type: 'GlobalJob',
      params: {},
    })
  })

  test('a job is failed fast when another dyno already has an active job for the same survey', async () => {
    getActiveBySurveyIdSpy.mockResolvedValueOnce({ uuid: 'other-dyno-job-uuid' })

    // Use a plain JobQueue (not TestJobQueue): we want the real _hasActiveJobElsewhere
    // check to prevent _executeJob from ever running, and assert via the
    // WebSocketServer.notifyUser spy that _failQueuedJob actually calls, rather than
    // relying on enqueueJobs's execution-only resolution path (which has no signal for
    // a job that fails before it ever starts).
    const queue = new JobQueue()
    const job = new Job('SurveyJob', { surveyId: surveyId1, user: user1 })

    queue.enqueue(job)
    // enqueue() synchronously assigns internals(queue)._startNextJobChain via _startNextJob();
    // awaiting it here waits for the entire triggered traversal (including the
    // conflict-fail path) to finish.
    await internals(queue)._startNextJobChain

    expect(notifyUserSpy).toHaveBeenCalledWith(
      user1.uuid,
      expect.anything(),
      expect.objectContaining({ status: jobStatus.failed })
    )
    expect(updateStatusSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        uuid: job.uuid,
        status: jobStatus.failed,
        props: expect.objectContaining({
          errors: expect.objectContaining({
            generic: expect.objectContaining({
              params: expect.objectContaining({ text: expect.stringContaining('already running') }),
            }),
          }),
        }),
      })
    )
  })

  test('a job cancelled while its cluster-wide check is in flight is not executed and does not block a different queued job', async () => {
    // Regression test for a race between cancelJobByUserUuid (which mutates the queue
    // directly, synchronously, outside _startNextJob's serialization chain) and
    // _startNextJobInternal's post-await splice: the index a job occupied before the
    // async _hasActiveJobElsewhere check can go stale if something else mutates the
    // queue while that check is in flight.
    let releaseCheck
    getActiveByUserUuidSpy.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          releaseCheck = () => resolve(null)
        })
    )

    class NoOpExecuteJobQueue extends JobQueue {
      executedUuids: ArenaUuid[]

      constructor() {
        super()
        this.executedUuids = []
      }

      protected _executeJob(jobInfo: JobInfo) {
        this.executedUuids.push(jobInfo.uuid)
      }
    }

    const queue = new NoOpExecuteJobQueue()
    const job1 = new Job('SurveyJob', { surveyId: surveyId1, user: user1 })
    const job2 = new Job('SurveyJob', { surveyId: surveyId2, user: user2 })

    queue.enqueue(job1) // starts a traversal that will suspend on job1's delayed check
    queue.enqueue(job2) // queued behind, chained after job1's in-flight traversal

    // let the chain actually reach and suspend on the delayed getActiveByUserUuid call
    await new Promise((resolve) => setImmediate(resolve))

    // cancel job1 while its check is still pending - job1 is not yet "running" (the
    // check hasn't resolved), so this hits cancelJobByUserUuid's queue-splice branch
    await queue.cancelJobByUserUuid(user1.uuid)

    // now let job1's suspended check resolve, and let the traversal run to completion
    releaseCheck()
    await internals(queue)._startNextJobChain

    expect(queue.executedUuids).not.toContain(job1.uuid)
    expect(queue.executedUuids).toContain(job2.uuid)
  })

  test('a job for the same survey is promoted, not failed, when the DB still shows the just-ended local job as active (throttle lag)', async () => {
    // Regression test for _hasActiveJobElsewhere treating a global DB query as truly
    // "elsewhere": onJobEnd() frees local locks synchronously the instant a job's thread
    // posts its terminal update, but the DB write for that same terminal status goes
    // through a 500ms per-job throttle (core/functionsDefer's throttle(), used in
    // jobThreadExecutor.js), so there's a real window where a job has locally ended but
    // its DB row still says 'running'. A same-dyno successor job for the same survey
    // must not be failed for a conflict that already resolved on this exact dyno.
    class NoOpExecuteJobQueue extends JobQueue {
      executedUuids: ArenaUuid[]

      constructor() {
        super()
        this.executedUuids = []
      }

      protected _executeJob(jobInfo: JobInfo) {
        this.executedUuids.push(jobInfo.uuid)
      }
    }

    const queue = new NoOpExecuteJobQueue()
    const job1 = new Job('SurveyJob', { surveyId: surveyId1, user: user1 })
    const job2 = new Job('SurveyJob', { surveyId: surveyId1, user: user2 })

    queue.enqueue(job1)
    await internals(queue)._startNextJobChain // job1 now running

    queue.enqueue(job2)
    await internals(queue)._startNextJobChain // job2 queued, blocked by survey1 (job1 still running)

    // simulate the DB's terminal-status write for job1 still lagging behind (throttled):
    // the row job2's cluster-wide check finds is job1's own, still-stale-'running' row
    getActiveBySurveyIdSpy.mockResolvedValueOnce({ uuid: job1.uuid })

    // job1 ends locally (this is what the real worker thread triggers via onJobUpdate)
    queue.onJobEnd({ uuid: job1.uuid })
    await internals(queue)._startNextJobChain

    // job2 must have been promoted and actually executed, not failed as a false conflict
    expect(queue.executedUuids).toContain(job2.uuid)
    expect(notifyUserSpy).not.toHaveBeenCalledWith(
      user2.uuid,
      expect.anything(),
      expect.objectContaining({ status: jobStatus.failed })
    )
  })

  test('a user with two outstanding jobs (different surveys) does not lose track of either when acting on one', async () => {
    // Regression test for _jobUuidByUserUuid being single-valued: enqueue() used to
    // overwrite a user's single map entry on every enqueue, and onJobEnd/_failQueuedJob/
    // cancelJobByUserUuid unconditionally worked off that single entry - so once a user
    // has two concurrently outstanding jobs (allowed for different surveys), acting on
    // one (ending it, cancelling it) could wipe out or misidentify the bookkeeping for
    // the other, making it invisible to cancelJobByUserUuid/getRunningJobSummaryByUserUuid
    // even though it's still very much outstanding.
    // Note: JobThreadExecutor.cancelActiveJobByUserUuid is deliberately left unmocked
    // here (rather than jest.spyOn, which fails with "Cannot redefine property" against
    // this repo's bundled webpack/babel ESM export interop) - it's a safe no-op in this
    // test since NoOpExecuteJobQueue never registers a real thread for it to find.
    class NoOpExecuteJobQueue extends JobQueue {
      _executeJob() {
        // no-op: don't spawn a real thread
      }
    }

    const queue = new NoOpExecuteJobQueue()
    const jobA = new Job('SurveyJob', { surveyId: surveyId1, user: user1 })
    const jobB = new Job('SurveyJob', { surveyId: surveyId2, user: user1 })

    queue.enqueue(jobA)
    await internals(queue)._startNextJobChain // jobA now running

    queue.enqueue(jobB)
    await internals(queue)._startNextJobChain // jobB queued (different survey; blocked from running by
    // the local per-user guard while jobA is running, but still outstanding)

    // both jobs should be tracked as outstanding for user1
    expect(internals(queue)._jobUuidsByUserUuid[user1.uuid].has(jobA.uuid)).toBe(true)
    expect(internals(queue)._jobUuidsByUserUuid[user1.uuid].has(jobB.uuid)).toBe(true)
    expect(internals(queue)._queue.some((jobInfo) => jobInfo.uuid === jobB.uuid)).toBe(true)

    // cancelling this user's jobs must correctly remove the QUEUED one (jobB) from the
    // queue - with the old single-valued-map bug this would either silently no-op (if
    // the single slot had already been overwritten/cleared) or evict the wrong job
    await queue.cancelJobByUserUuid(user1.uuid)

    expect(internals(queue)._queue.some((jobInfo) => jobInfo.uuid === jobB.uuid)).toBe(false)
    expect(internals(queue)._jobUuidsByUserUuid[user1.uuid].has(jobB.uuid)).toBe(false)
    // jobA (running) is untouched by this call itself - its own cleanup happens later,
    // via onJobEnd, once its thread acknowledges the cancellation - but it must still be
    // tracked, not accidentally swept away by jobB's cancellation
    expect(internals(queue)._jobUuidsByUserUuid[user1.uuid].has(jobA.uuid)).toBe(true)

    // simulate jobA's thread eventually acknowledging its cancellation
    queue.onJobEnd({ uuid: jobA.uuid })
    await internals(queue)._startNextJobChain

    // once jobA is fully gone too, the user's bookkeeping should be cleared entirely (not
    // left holding a stale/orphaned entry from either job)
    expect(internals(queue)._jobUuidsByUserUuid[user1.uuid]).toBeUndefined()
  })

  test('the summary of a queued job does not expose the job params', async () => {
    class NoOpExecuteJobQueue extends JobQueue {
      _executeJob() {
        // no-op: don't spawn a real thread
      }
    }
    const queue = new NoOpExecuteJobQueue()
    const jobA = new Job('SurveyJob', { surveyId: surveyId1, user: user1 })
    const jobB = new Job('SurveyJob', { surveyId: surveyId2, user: user1 })

    queue.enqueue(jobA)
    await internals(queue)._startNextJobChain // jobA running
    queue.enqueue(jobB)
    await internals(queue)._startNextJobChain // jobB queued

    const summary = queue.getJobSummary(jobB.uuid)
    expect(summary.uuid).toBe(jobB.uuid)
    expect(summary.status).toBe(jobStatus.pending)
    expect(summary.ended).toBe(false)
    expect(summary.params).toBeUndefined()

    await queue.destroy()
  })

  test('the summary of a job is the last one received from its thread (with the job result)', async () => {
    class NoOpExecuteJobQueue extends JobQueue {
      _executeJob() {
        // no-op: don't spawn a real thread
      }
    }
    const queue = new NoOpExecuteJobQueue()
    const job = new Job('SurveyJob', { surveyId: surveyId1, user: user2 })

    queue.enqueue(job)
    await internals(queue)._startNextJobChain

    const jobSerialized = {
      uuid: job.uuid,
      userUuid: user2.uuid,
      status: JobStatus.succeeded,
      succeeded: true,
      ended: true,
      result: { surveyId: 10 },
    }
    queue.onJobUpdate(jobSerialized)
    await internals(queue)._startNextJobChain

    const summary = queue.getJobSummary(job.uuid)
    expect(summary.uuid).toBe(job.uuid)
    expect(summary.ended).toBe(true)
    expect(summary.result).toEqual({ surveyId: 10 })
    expect(summary.params).toBeUndefined()

    await queue.destroy()
  })

  test('cancelling a queued survey-scoped job persists a canceled status to the DB', async () => {
    // Regression test: cancelJobByUserUuid's queued-job branch used to only mutate local
    // in-memory state, never writing a terminal status to the job's DB row. That left the
    // row stuck at 'pending' forever (until the stale-job reaper eventually catches it up
    // to an hour later), during which getActiveByUserUuid/getActiveBySurveyId would keep
    // reporting it as the active job and block this user/survey cluster-wide.
    class NoOpExecuteJobQueue extends JobQueue {
      _executeJob() {
        // no-op: don't spawn a real thread
      }
    }

    const queue = new NoOpExecuteJobQueue()
    const jobRunning = new Job('SurveyJob', { surveyId: surveyId1, user: user3 })
    const jobQueued = new Job('SurveyJob', { surveyId: surveyId2, user: user3 })

    queue.enqueue(jobRunning)
    await internals(queue)._startNextJobChain // jobRunning now running

    queue.enqueue(jobQueued)
    await internals(queue)._startNextJobChain // jobQueued stays queued (blocked by the per-user guard)

    updateStatusSpy.mockClear()

    await queue.cancelJobByUserUuid(user3.uuid)

    expect(updateStatusSpy).toHaveBeenCalledWith(
      expect.objectContaining({ uuid: jobQueued.uuid, status: jobStatus.canceled })
    )
  })

  test('cancelling a queued global (no-surveyId) job persists a canceled status to the DB too', async () => {
    // Mirrors 'cancelling a queued survey-scoped job persists a canceled status to the DB' above,
    // but for a global (no-surveyId) job: cancelJobByUserUuid's queued-job branch used to only
    // persist the canceled status when the queued job had a surveyId, leaving a global job's row
    // stuck at 'pending' forever if it was cancelled while still queued.
    class NoOpExecuteJobQueue extends JobQueue {
      _executeJob() {
        // no-op: don't spawn a real thread
      }
    }

    const queue = new NoOpExecuteJobQueue()
    // Occupy the single system-wide "running global job" slot with a different user's global job,
    // so that userGlobalTest's own global job below is forced to stay queued instead of being
    // promoted to running immediately (only one global job runs at a time, cluster-wide per dyno).
    const jobRunningGlobal = new Job('GlobalJob', { user: user1 })
    const jobQueuedGlobal = new Job('GlobalJob', { user: userGlobalTest })

    queue.enqueue(jobRunningGlobal)
    await internals(queue)._startNextJobChain // jobRunningGlobal now running

    queue.enqueue(jobQueuedGlobal)
    await internals(queue)._startNextJobChain // jobQueuedGlobal stays queued (blocked: a global job is already running)

    updateStatusSpy.mockClear()

    await queue.cancelJobByUserUuid(userGlobalTest.uuid)

    expect(updateStatusSpy).toHaveBeenCalledWith({ uuid: jobQueuedGlobal.uuid, status: jobStatus.canceled })
  })

  test('a global job is failed fast when another dyno already has an active job for the same user, and the failure is persisted', async () => {
    // Mirrors 'a job is failed fast when another dyno already has an active job for the same
    // survey' above, but for a global (no-surveyId) job: _failQueuedJob's terminal-status write
    // used to only persist when the failed job had a surveyId, leaving a global job's row stuck
    // at 'pending' forever after a cluster-wide conflict fail. _hasActiveJobElsewhere checks
    // getActiveByUserUuid unconditionally (works the same for global and survey-scoped jobs), so
    // that's the spy used here to simulate the conflict, rather than getActiveBySurveyId.
    getActiveByUserUuidSpy.mockResolvedValueOnce({ uuid: 'other-dyno-job-uuid' })

    const queue = new JobQueue()
    const job = new Job('GlobalJob', { user: userGlobalTest })

    queue.enqueue(job)
    await internals(queue)._startNextJobChain

    expect(notifyUserSpy).toHaveBeenCalledWith(
      userGlobalTest.uuid,
      expect.anything(),
      expect.objectContaining({ status: jobStatus.failed })
    )
    expect(updateStatusSpy).toHaveBeenCalledWith({
      uuid: job.uuid,
      status: jobStatus.failed,
      props: expect.objectContaining({ errors: expect.anything() }),
    })
  })
})
