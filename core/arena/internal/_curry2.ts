import { _curry1 } from './_curry1'

type AnyFn = (...args: any[]) => any

/**
 * Optimized internal two-arity curry function: the most used getters are based on it.
 *
 * @private
 * @returns {Function} The curried function.
 */
export const _curry2 = (fn: AnyFn) =>
  function f2(a?: unknown, b?: unknown): any {
    switch (arguments.length) {
      case 0:
        return f2

      case 1:
        return _curry1((_b) => fn(a, _b))

      default:
        return fn(a, b)
    }
  }
