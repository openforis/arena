import type { Response as ExpressResponse } from 'express'
import { PassThrough, Readable } from 'node:stream'
import { finished } from 'node:stream/promises'

import { sendStream } from '@server/utils/response'

const newFailingStream = () =>
  new Readable({
    read() {
      this.push('partial content')
      this.destroy(new Error('connection reset'))
    },
  })

describe('Response.sendStream', () => {
  it('sends the stream content and calls onEnd', async () => {
    const res = new PassThrough()
    const onEnd = jest.fn()
    sendStream({ res: res as unknown as ExpressResponse, stream: Readable.from(['a', 'b']), onEnd })
    const chunks: string[] = []
    res.on('data', (chunk) => chunks.push(String(chunk)))
    await finished(res)
    expect(chunks.join('')).toBe('ab')
    await new Promise(setImmediate)
    expect(onEnd).toHaveBeenCalledTimes(1)
  })

  it('closes the response when the stream fails, without an unhandled error', async () => {
    const res = new PassThrough()
    const onEnd = jest.fn()
    sendStream({ res: res as unknown as ExpressResponse, stream: newFailingStream(), onEnd })
    res.resume()
    await expect(finished(res)).rejects.toThrow()
    expect(res.destroyed).toBe(true)
    await new Promise(setImmediate)
    expect(onEnd).not.toHaveBeenCalled()
  })

  it('logs an onEnd error instead of rejecting', async () => {
    const res = new PassThrough()
    const onEnd = jest.fn().mockRejectedValue(new Error('file already deleted'))
    const onUnhandledRejection = jest.fn()
    process.on('unhandledRejection', onUnhandledRejection)
    try {
      sendStream({ res: res as unknown as ExpressResponse, stream: Readable.from(['a']), onEnd })
      res.resume()
      await finished(res)
      await new Promise((resolve) => setTimeout(resolve, 10))
      expect(onEnd).toHaveBeenCalledTimes(1)
      expect(onUnhandledRejection).not.toHaveBeenCalled()
    } finally {
      process.off('unhandledRejection', onUnhandledRejection)
    }
  })
})
