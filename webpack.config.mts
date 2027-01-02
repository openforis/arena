import 'dotenv/config'

import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin'
import CopyPlugin from 'copy-webpack-plugin'
import CssMinimizerPlugin from 'css-minimizer-webpack-plugin'
import HtmlWebpackPlugin from 'html-webpack-plugin'
import MiniCssExtractPlugin from 'mini-css-extract-plugin'
import fs from 'node:fs'
import path from 'node:path'
import TerserPlugin from 'terser-webpack-plugin'
import type { Compiler, Configuration, Stats, WebpackPluginInstance } from 'webpack'
import webpack from 'webpack'
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer'
import type { Configuration as DevServerConfiguration } from 'webpack-dev-server'

const isDevelopment = process.env.NODE_ENV !== 'production'
// React Refresh needs the hot module replacement, enabled only by the dev server (devServer.hot)
const isReactRefreshEnabled = isDevelopment && process.argv.includes('serve')

// in production, files not changed keep their name (and stay in the browser cache) across releases;
// contenthash is not compatible with the hot module replacement
const fileNameHash = isDevelopment ? '[fullhash]' : '[contenthash]'

const appVersionFile = path.resolve(import.meta.dirname, '.app-version')

// written by the deploy workflows (no .git in Heroku/Docker builds); takes precedence over a possibly stale APP_VERSION.
// No git fallback in local builds: without a version, surveys are stamped with the latest data migration version.
export const appVersion =
  (fs.existsSync(appVersionFile) ? fs.readFileSync(appVersionFile, 'utf8').trim() : null) || process.env.APP_VERSION

// Remove mini-css-extract-plugin log spam
// See: https://github.com/webpack-contrib/extract-text-webpack-plugin/issues/97
class CleanUpStatsPlugin {
  shouldPickStatChild(child: { name?: string }): boolean {
    return !child.name?.startsWith('mini-css-extract-plugin')
  }

  apply(compiler: Compiler): void {
    compiler.hooks.done.tap('CleanUpStatsPlugin', (stats: Stats) => {
      const { children } = stats.compilation
      if (Array.isArray(children)) {
        stats.compilation.children = children.filter((child) => this.shouldPickStatChild(child))
      }
    })
  }
}

// served by the server when downloaded (yarn mobile-preview:download)
const mobilePreviewUrlDefault = fs.existsSync(path.resolve(import.meta.dirname, 'mobile-preview', 'index.html'))
  ? '/mobile-preview/'
  : undefined

// ==== init plugins
const environment = (process.env.NODE_ENV ?? 'development') as Configuration['mode']

const plugins: WebpackPluginInstance[] = [
  new MiniCssExtractPlugin({
    filename: `styles-${fileNameHash}.css`,
    ignoreOrder: true,
  }),
  new HtmlWebpackPlugin({
    template: './web-resources/index.html',
  }),
  new webpack.DefinePlugin({
    process: {
      env: {
        NODE_ENV: JSON.stringify(environment),
        ALLOW_USER_ACCESS_REQUEST: JSON.stringify(process.env.ALLOW_USER_ACCESS_REQUEST),
        ALLOW_USER_SELF_REGISTRATION: JSON.stringify(process.env.ALLOW_USER_SELF_REGISTRATION),
        APP_VERSION: JSON.stringify(appVersion),
        RECAPTCHA_ENABLED: JSON.stringify(process.env.RECAPTCHA_ENABLED),
        RECAPTCHA_SITE_KEY: JSON.stringify(process.env.RECAPTCHA_SITE_KEY),
        RSTUDIO_DOWNLOAD_SERVER_URL: JSON.stringify(process.env.RSTUDIO_DOWNLOAD_SERVER_URL),
        MOBILE_PREVIEW_URL: JSON.stringify(process.env.MOBILE_PREVIEW_URL ?? mobilePreviewUrlDefault),
        EMAIL_FROM_RESOLVED: JSON.stringify(
          process.env.EMAIL_FROM || process.env.ADMIN_EMAIL || process.env.EMAIL_AUTH_USER
        ),
      },
    },
  }),
  new CleanUpStatsPlugin(),
  // maplibre-gl v6 is ESM-only and loads its worker (and the worker's own maplibre-gl-shared.mjs
  // sibling chunk) at runtime via a URL rather than letting webpack bundle it - see setWorkerUrl()
  // call in EqualEarthBaseLayer.tsx, which must be kept in sync with this destination path.
  new CopyPlugin({
    patterns: [
      {
        from: path.resolve(import.meta.dirname, 'node_modules/maplibre-gl/dist'),
        to: 'maplibre-gl/[name][ext]',
        filter: (resourcePath: string) => /maplibre-gl-(worker|shared)\.mjs$/.test(resourcePath),
      },
    ],
  }),
]

if (isReactRefreshEnabled) {
  plugins.push(new ReactRefreshWebpackPlugin())
}

if (process.env.BUILD_REPORT === 'true') {
  plugins.push(new BundleAnalyzerPlugin())
}

const devServer: DevServerConfiguration = {
  hot: true,
  devMiddleware: {
    index: false, // specify to enable root proxying
  },
  proxy: [
    {
      // Proxy all server-served routes:
      context: ['/img', '/geo', '/mobile-preview', '/analytics.js', '/api', '/auth', '/socket.io'],
      target: 'http://localhost:9090',
    },
    {
      context: ['/socket.io'],
      target: 'ws://localhost:9090',
      ws: true,
    },
    // Proxy root to server to mirror the server routes (goes to /app/home currently);
    // any other path is served index.html by historyApiFallback
    {
      context: (pathname: string) => pathname === '/',
      target: 'http://localhost:9090',
    },
  ],
  compress: false,
  port: 9000,
  historyApiFallback: true,
}

// ====== webpack config
const webPackConfig: Configuration = {
  entry: ['./webapp/Main.tsx'],
  mode: environment,
  devtool: 'source-map',
  // maplibre-gl's own runtime worker-loading code (new Worker(dynamicUrl, ...)) is flagged by
  // webpack as a "critical dependency" since the URL isn't statically analyzable - this is
  // expected: the worker is served separately (see the CopyPlugin config below and
  // EqualEarthBaseLayer.tsx's setWorkerUrl() call), not bundled, so the warning is a false
  // positive that only clutters output and pops the dev-server error overlay.
  ignoreWarnings: [{ module: /maplibre-gl[/\\]dist[/\\]maplibre-gl\.mjs$/, message: /Critical dependency/ }],
  resolve: {
    extensions: [
      '.webpack-loader.js',
      '.web-loader.js',
      '.loader.js',
      '.ts',
      '.tsx',
      '.js',
      '.jsx',
      '.scss',
      '.sass',
      '.css',
    ],
    alias: {
      '@common': path.resolve(import.meta.dirname, 'common/'),
      '@core': path.resolve(import.meta.dirname, 'core/'),
      '@server': path.resolve(import.meta.dirname, 'server/'),
      '@webapp': path.resolve(import.meta.dirname, 'webapp/'),
      '@test': path.resolve(import.meta.dirname, 'test/'),
    },
  },
  output: {
    filename: `bundle-${fileNameHash}.js`,
    path: path.resolve(import.meta.dirname, 'dist'),
    publicPath: '/',
  },
  devServer,
  module: {
    rules: [
      // georaster-layer-for-leaflet's ESM build imports 'georaster-stack/web' without a file extension
      {
        test: /\.m?js$/,
        include: /node_modules[\\/](georaster-layer-for-leaflet|georaster-stack)[\\/]/,
        resolve: { fullySpecified: false },
      },
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'babel-loader',
            options: {
              plugins: isReactRefreshEnabled ? ['react-refresh/babel'] : [],
            },
          },
        ],
      },
      {
        test: /\.(sass|scss|css)$/,
        use: [
          {
            loader: MiniCssExtractPlugin.loader,
          },
          {
            loader: 'css-loader',
            options: {
              url: {
                // Don't handle /img/ urls
                filter: (url: string) => !url.includes('/img/'),
              },
              import: {
                filter: () => true,
              },
            },
          },
          'sass-loader',
        ],
      },
      {
        test: /\.(jpe?g|png|gif|svg)$/i,
        loader: 'file-loader',
      },
    ],
  },
  plugins,
  optimization: {
    minimizer: [
      new TerserPlugin({
        parallel: true,
        extractComments: false,
        terserOptions: {
          compress: true,
          format: { comments: false },
        },
      }),
      new CssMinimizerPlugin(),
    ],
  },
}

export default webPackConfig
