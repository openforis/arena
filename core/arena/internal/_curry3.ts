import { _curry1 } from './_curry1'
import { _curry2 } from './_curry2'

type AnyFn = (...args: any[]) => any

/**
 * Optimized internal three-arity curry function: the most used getters are based on it.
 *
 * @private
 * @returns {Function} The curried function.
 */
export const _curry3 = (fn: AnyFn) =>
  function f3(a?: unknown, b?: unknown, c?: unknown): any {
    switch (arguments.length) {
      case 0:
        return f3

      case 1:
        return _curry2((_b, _c) => fn(a, _b, _c))

      case 2:
        return _curry1((_c) => fn(a, b, _c))

      default:
        return fn(a, b, c)
    }
  }
