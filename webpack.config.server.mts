import * as path from 'node:path'
import webpack, { type Configuration } from 'webpack'
import nodeExternals from 'webpack-node-externals'

import mainConfig, { appVersion } from './webpack.config.mts'

const nodeEnv = process.env.NODE_ENV
const arenaRoot = process.env.ARENA_ROOT || import.meta.dirname
const arenaDist = process.env.ARENA_DIST || path.resolve(import.meta.dirname, 'dist')
const isProduction = nodeEnv === 'production'

// Common plugins
const plugins = [
  new webpack.DefinePlugin({
    'process.env.NODE_ENV': JSON.stringify(nodeEnv),
    'process.env.ARENA_ROOT': JSON.stringify(arenaRoot),
    'process.env.ARENA_DIST': JSON.stringify(arenaDist),
    __APP_VERSION__: JSON.stringify(appVersion ?? ''),
  }),
  ...(isProduction ? [] : [new webpack.HotModuleReplacementPlugin()]),
]

const entry = (entryPath: string): string[] => [
  ...(isProduction ? [] : ['webpack/hot/poll?1000']),
  path.resolve(path.join(import.meta.dirname, entryPath)),
]

const serverConfig: Configuration = {
  mode: 'development',
  devtool: isProduction ? false : 'source-map',
  externals: [
    nodeExternals({ allowlist: ['webpack/hot/poll?1000'] }),
    // 'worker_threads',
  ],
  name: 'server',
  plugins,
  target: 'node',
  entry: {
    server: entry('server/server.ts'),
    jobThread: entry('server/job/jobThread.ts'),
    recordsUpdateThread: entry('server/modules/record/service/update/thread/recordsUpdateThread.ts'),
  },
  output: {
    publicPath: 'dist/',
    path: path.resolve(import.meta.dirname, './'),
    filename: 'dist/[id].js',
    // LibraryTarget: 'commonjs2',
    hotUpdateChunkFilename: 'dist/hot-update-[id].js',
    hotUpdateMainFilename: 'dist/hot-update-[fullhash].json',
  },
  resolve: {
    extensions: ['.webpack-loader.js', '.web-loader.js', '.loader.js', '.ts', '.tsx', '.js', '.jsx'],
    modules: [path.resolve(import.meta.dirname, 'node_modules')],
    alias: mainConfig.resolve?.alias,
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /(node_modules|bower_components)/,
        use: [{ loader: 'babel-loader', options: { cacheDirectory: true } }],
      },
    ],
  },
  node: {
    global: false,
    __filename: true,
    __dirname: true,
  },
  stats: 'errors-only',
}

export default serverConfig
