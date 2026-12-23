type AnyFn = (...args: any[]) => any

/**
 * Optimized internal one-arity curry function.
 *
 * @private
 * @returns {Function} The curried function.
 */
export const _curry1 = (fn: AnyFn) =>
  function f1(this: unknown, _a?: unknown): any {
    return arguments.length === 0 ? f1 : fn.apply(this, arguments)
  }
