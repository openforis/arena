/**
 * Work done on an object used as a map. Unlike the time elapsed, it is always the same
 * and does not depend on the machine running the tests.
 */
export type WorkCounter = {
  // values read
  reads: number
  // times that all the keys have been visited (e.g. spread, Object.keys, Object.values)
  fullVisits: number
}

/**
 * Wraps the object in a proxy counting the work done on it.
 */
export const countWork = <T extends object>(obj: T): { proxy: T; counter: WorkCounter } => {
  const counter: WorkCounter = { reads: 0, fullVisits: 0 }
  const proxy = new Proxy(obj, {
    get(target, key, receiver) {
      counter.reads += 1
      return Reflect.get(target, key, receiver)
    },
    ownKeys(target) {
      counter.fullVisits += 1
      return Reflect.ownKeys(target)
    },
  })
  return { proxy, counter }
}
