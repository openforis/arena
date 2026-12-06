import * as v8 from 'node:v8'

import * as Log from '@server/log/log'
import Thread from '@server/threads/thread'

import type Job from './job'
import * as JobCreator from './jobCreator'
import { startJobEnsuringEndNotification } from './jobRunner'
import { jobThreadMessageTypes, jobToJSON } from './jobUtils'

const logger = Log.getLogger('JobThread')

const heapSamplingInterval = 5000
const toMB = (bytes: number): string => (bytes / 1024 ** 2).toFixed(1)

class JobThread extends Thread {
  private job: Job
  private jobEndNotified: boolean
  // cancel requested while the job modules were being loaded
  private pendingCancelOptions: { canceledByAdmin?: boolean } | null = null
  private heapUsedPeak = 0
  private heapSamplingTimer: NodeJS.Timeout | null = null

  async createJob(): Promise<void> {
    const { jobType, jobParams, jobUuid } = this.params

    this.startHeapSampling()
    this.job = await JobCreator.createJob(jobType, jobParams, jobUuid)
    this.jobEndNotified = false

    this.job.onEvent(() => this.sendJobToParentThread())
    if (this.pendingCancelOptions) {
      // a canceled job doesn't start
      await this.job.cancel(this.pendingCancelOptions)
    }
    void startJobEnsuringEndNotification({
      job: this.job,
      isEndNotified: () => this.jobEndNotified,
      notifyJob: () => this.sendJobToParentThread(),
      logger,
    })
  }

  async onMessage(msg: Record<string, any>): Promise<void> {
    switch (msg.type) {
      case jobThreadMessageTypes.fetchJob:
        if (this.job) this.sendJobToParentThread()
        break
      case jobThreadMessageTypes.cancelJob: {
        const cancelOptions = { canceledByAdmin: msg.canceledByAdmin }
        if (this.job) {
          await this.job.cancel(cancelOptions)
        } else {
          this.pendingCancelOptions = cancelOptions
        }
        break
      }
      default:
        logger.error(`Skipping unknown message type: ${msg.type}`)
    }
  }

  sendJobToParentThread(): void {
    const jobSerialized = jobToJSON(this.job)
    this.postMessage(jobSerialized)
    if (jobSerialized.ended) {
      this.jobEndNotified = true
      this.logHeapUsage()
    }
  }

  private sampleHeapUsed(): void {
    this.heapUsedPeak = Math.max(this.heapUsedPeak, v8.getHeapStatistics().used_heap_size)
  }

  private startHeapSampling(): void {
    this.sampleHeapUsed()
    this.heapSamplingTimer = setInterval(() => this.sampleHeapUsed(), heapSamplingInterval)
    this.heapSamplingTimer.unref()
  }

  // used to size JOB_THREAD_MAX_OLD_SPACE_SIZE and JOB_QUEUE_CONCURRENCY
  private logHeapUsage(): void {
    if (this.heapSamplingTimer) clearInterval(this.heapSamplingTimer)
    this.sampleHeapUsed()
    const { used_heap_size, heap_size_limit } = v8.getHeapStatistics()
    logger.info(
      `job ${this.job.type} (${this.job.uuid}) ended: heap used ${toMB(used_heap_size)} MB, ` +
        `peak (sampled) ${toMB(this.heapUsedPeak)} MB, limit ${toMB(heap_size_limit)} MB`
    )
  }
}

const thread = new JobThread()
thread.createJob().catch((error) => {
  // the job queue marks the job as failed when the thread exits without notifying its end
  logger.error(`Error creating job ${thread.params.jobType}: ${error.stack ?? error}`)
  process.exit(1)
})
