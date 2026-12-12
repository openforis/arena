import { runWithClusterLock } from '@openforis/arena-server'

describe('scheduler cluster lock', () => {
  test('second concurrent call with the same lock name is skipped', async () => {
    const lockName = 'test-scheduler-lock-concurrent'
    let runCount = 0

    // the first call holds the lock until the second one has tried to get it
    // (with fn resolving at once, the lock could be released before the second call tries)
    let notifyLockAcquired: () => void = () => {}
    const lockAcquired = new Promise<void>((resolve) => {
      notifyLockAcquired = resolve
    })
    let releaseLock: () => void = () => {}
    const lockReleased = new Promise<void>((resolve) => {
      releaseLock = resolve
    })

    const firstCall = runWithClusterLock({
      lockName,
      fn: async () => {
        runCount += 1
        notifyLockAcquired()
        await lockReleased
      },
    })
    await lockAcquired

    const secondCallResult = await runWithClusterLock({
      lockName,
      fn: () => {
        runCount += 1
        return Promise.resolve()
      },
    })
    releaseLock()
    const firstCallResult = await firstCall

    expect(runCount).toBe(1)
    expect(firstCallResult).toBe(true)
    expect(secondCallResult).toBe(false)
  })
})
