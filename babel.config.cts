import type { ConfigAPI, InputOptions } from '@babel/core'

// CommonJS (.cts): Babel loads its config synchronously (babel-jest), and Node doesn't have to guess the module type
module.exports = function babelConfig(api: ConfigAPI): InputOptions {
  // the config depends only on NODE_ENV and on the platform (babel-loader tells the one webpack builds for): cache it
  // per value
  api.cache.using(() => process.env.NODE_ENV)
  const isWeb = api.caller((caller) => (caller as { target?: string } | undefined)?.target === 'web')

  return {
    presets: [
      // webapp: the browsers in package.json (browserslist)
      ['@babel/preset-env', isWeb ? {} : { targets: { node: '24' } }],
      // Babel 8 keeps imports without the `type` keyword by default: they would load the imported modules at runtime
      ['@babel/preset-typescript', { onlyRemoveTypeImports: false }],
    ],
    // JSX syntax would otherwise also apply to .ts files, where it breaks generics like <T>(x: T) => x
    overrides: [{ exclude: /\.ts$/, presets: [['@babel/preset-react', { runtime: 'automatic' }]] }],
  }
}
