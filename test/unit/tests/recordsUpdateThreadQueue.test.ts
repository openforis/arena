import { SystemError } from '@openforis/arena-core'

import { RecordsUpdateThread } from '../../../server/modules/record/service/update/thread/recordsUpdateThread'
import Thread from '../../../server/threads/thread'

class TestThread extends RecordsUpdateThread {
  posted: any[] = []
  processed: string[] = []
  errorsByType: Record<string, Error> = {}

  postMessage(msg: any) {
    this.posted.push(msg)
  }

  async processMessage(msg: any) {
    this.processed.push(msg.type)
    const error = this.errorsByType[msg.type]
    if (error) throw error
  }
}

describe('RecordsUpdateThread queue', () => {
  test.each([
    ['unexpected error', new Error('db down'), Thread.messageTypes.error],
    ['SystemError', new SystemError('record.lockTimeout'), 'applicationError'],
  ])('a %s does not stop the messages queued behind it', async (_label, error, postedType) => {
    const thread = new TestThread({})
    thread.errorsByType = { first: error }
    thread.queue.enqueue({ type: 'first', user: { uuid: 'u1' } })
    thread.queue.enqueue({ type: 'second' })

    await thread.processNext()

    expect(thread.processed).toEqual(['first', 'second'])
    expect(thread.posted.map((msg) => msg.type)).toEqual([postedType])
    expect(thread.processing).toBe(false)
  })
})
