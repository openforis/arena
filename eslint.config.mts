import pluginTypeScript from '@typescript-eslint/eslint-plugin'
import parserTypeScript from '@typescript-eslint/parser'
import type { ESLint } from 'eslint'
import { defineConfig } from 'eslint/config'
import configPrettier from 'eslint-config-prettier'
import pluginJest from 'eslint-plugin-jest'
import pluginPlaywright from 'eslint-plugin-playwright'
import pluginPrettier from 'eslint-plugin-prettier'
import pluginReact from 'eslint-plugin-react'
import pluginReactHooks from 'eslint-plugin-react-hooks'
import pluginSimpleImportSort from 'eslint-plugin-simple-import-sort'
import globals from 'globals'

// the rule types of these plugins don't match ESLint 10's yet
const pluginTypeScriptCompat = pluginTypeScript as unknown as ESLint.Plugin
const pluginReactHooksCompat = pluginReactHooks as unknown as ESLint.Plugin

// the UI languages other than English are loaded when used (core/i18n/languageLoaders.ts): a static import would
// load them in every server thread and put them back in the main bundle of the webapp
const i18nResourcesRestriction = {
  group: ['@core/i18n/resources/*', '!@core/i18n/resources/en', '!@core/i18n/resources/en/*'],
  message: 'Only English is always loaded: the other languages are loaded by core/i18n/languageLoaders.',
}

const webappI18nFactoryRestriction = {
  name: '@core/i18n/i18nFactory',
  message: 'Use @webapp/store/system/i18n/i18nInstance.',
}

// the UI library is used only through the wrapper components, so that replacing it means changing only them
const uiLibraryRestriction = {
  group: ['@mui/*', 'mui-*', '@emotion/*'],
  message:
    'Use the wrapper components in webapp/components (generic primitives in @webapp/components/ui, icons with AppIcon); wrap the missing ones there.',
}

const uiLibraryWrapperFiles = [
  'webapp/theme/**',
  'webapp/components/ui/**',
  'webapp/components/AppIcon/**',
  'webapp/components/Accordion/**',
  'webapp/components/Alert.tsx',
  'webapp/components/Carousel/**',
  'webapp/components/DataGrid/**',
  'webapp/components/Link/**',
  'webapp/components/Modal.tsx',
  'webapp/components/ProgressBar.tsx',
  'webapp/components/Spinner.tsx',
  'webapp/components/Stepper/**',
  'webapp/components/Tabs/**',
  'webapp/components/TooltipNew/**',
  'webapp/components/TreeView/**',
  'webapp/components/buttons/**',
  'webapp/components/form/ButtonGroup.tsx',
  'webapp/components/form/Checkbox.tsx',
  'webapp/components/form/Chip.tsx',
  'webapp/components/form/ColorInput.tsx',
  'webapp/components/form/DateTimeInput/**',
  'webapp/components/form/Input/Input.tsx',
  'webapp/components/form/RadioButton.tsx',
  'webapp/components/form/RadioButtonGroup.tsx',
  'webapp/components/form/SimpleTextInput.tsx',
  'webapp/components/form/Switch/**',
]

// UUIDs are typed with ArenaUuid (an alias of string): variables, parameters and properties
const uuidStringTypeSelector = [
  'Identifier[name=/(^u|U)uids?$/] > TSTypeAnnotation',
  ':matches(TSPropertySignature, PropertyDefinition)[key.name=/(^u|U)uids?$/] > TSTypeAnnotation',
]
  .flatMap((annotation) =>
    ['', ' > TSUnionType', ' > TSArrayType'].map((type) => `${annotation}${type} > TSStringKeyword`)
  )
  .join(', ')

export default defineConfig([
  // 1. TypeScript Configuration
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      parser: parserTypeScript,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        // automatic JSX runtime: JSX does not use React, so an unused `import React` is reported
        jsxPragma: null,
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      '@typescript-eslint': pluginTypeScriptCompat,
    },
    rules: {
      ...pluginTypeScript.configs.recommended.rules,
      'no-console': 'warn',
      'no-unused-vars': 'off',
      'prefer-const': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'off', // Allow 'any' type (can be relaxed later if needed)
      'no-restricted-syntax': [
        'error',
        { selector: uuidStringTypeSelector, message: 'Use ArenaUuid (@openforis/arena-core) as type of the UUIDs.' },
      ],
    },
  },

  // 2. Imports order (groups separated by a blank line, alphabetical inside each group)
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
    plugins: {
      'simple-import-sort': pluginSimpleImportSort,
    },
    rules: {
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            // side-effect imports (stylesheets, dotenv/config, polyfills): their order matters, they are not sorted
            [String.raw`^\u0000`],
            // external packages, react first
            ['^react$', '^react-dom', String.raw`^@?\w`],
            // Open Foris packages (arena-core, arena-server...)
            ['^@openforis/'],
            // project modules out of the current folder
            ['^@(common|core|server|test|webapp)(/.*)?$', String.raw`^\.\.`],
            // modules in the same folder
            [String.raw`^\.`],
          ],
        },
      ],
    },
  },

  // 3. React and React Hooks Configuration
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
    plugins: {
      react: pluginReact,
      'react-hooks': pluginReactHooksCompat,
    },
    settings: {
      // shortcut: 'detect' crashes on ESLint 10, restore it when eslint-plugin-react supports ESLint 10
      react: { version: '19.3' },
    },
    rules: {
      // Recommended React rules
      ...pluginReact.configs.recommended.rules,
      // Recommended React Hooks rules
      ...pluginReactHooks.configs.recommended.rules,

      'react/display-name': 'off',

      // React 17+ Obsolete Rules
      'react/jsx-uses-react': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'warn',
    },
  },

  {
    files: ['webapp/**/*.ts', 'webapp/**/*.tsx', 'common/**/*.ts', 'core/**/*.ts', 'server/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [i18nResourcesRestriction],
        },
      ],
    },
  },
  {
    files: ['webapp/**/*.ts', 'webapp/**/*.tsx'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [webappI18nFactoryRestriction],
          patterns: [i18nResourcesRestriction, uiLibraryRestriction],
        },
      ],
    },
  },
  // the only modules using the UI library (MUI) directly: the wrapper components and the theme
  {
    files: uiLibraryWrapperFiles,
    rules: {
      'no-restricted-imports': [
        'error',
        { paths: [webappI18nFactoryRestriction], patterns: [i18nResourcesRestriction] },
      ],
    },
  },

  // --- TESTING CONFIGURATIONS (APPLIES ONLY TO TEST FILES) ---

  // 4. Jest (Unit/Integration Tests) Configuration
  {
    // Apply this to files matching Jest naming convention
    files: ['test/**/*.ts', 'test/**/*.mts', '**/*.test.ts', '**/*.spec.ts'],
    // e2e tests run with Playwright Test (see below)
    ignores: ['test/e2e/**'],
    plugins: {
      jest: pluginJest,
    },
    languageOptions: {
      // Add Jest environment globals (describe, test, expect, etc.)
      globals: {
        ...globals.jest,
      },
    },
    rules: {
      // Recommended Jest rules (e.g., no-focused-tests)
      ...pluginJest.configs.recommended.rules,
      'jest/prefer-to-be': 'warn', // Example Jest rule
      'jest/no-focused-tests': 'error',
      'jest/no-export': 'off',
      // helpers performing assertions
      'jest/expect-expect': ['warn', { assertFunctionNames: ['expect', 'expectSystemError', 'expectSystemErrorKey'] }],
    },
  },

  // 5. Playwright Test (E2E Tests) Configuration
  {
    ...pluginPlaywright.configs['flat/recommended'],
    files: ['test/e2e/**/*.ts'],
    rules: {
      ...pluginPlaywright.configs['flat/recommended'].rules,
      // Playwright fixtures receive a `use` callback that is not a React hook
      'react-hooks/rules-of-hooks': 'off',
      // helpers performing assertions
      'playwright/expect-expect': [
        'warn',
        { assertFunctionNames: ['expectReportMessages', 'publishSurvey', 'validateAndImport'] },
      ],
    },
  },

  // --- FINAL FORMATTING & IGNORE ---

  // 6. Prettier Integration (Must be the LAST configuration)
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
    plugins: {
      prettier: pluginPrettier,
    },
    // Extends the config that turns off formatting rules
    ...configPrettier,
    rules: {
      // Runs Prettier and flags any formatting conflict as an ESLint error
      'prettier/prettier': 'error',
    },
  },

  // 7. Ignore Configuration
  {
    ignores: [
      'node_modules/',
      '.yarn/',
      'dist/',
      'build/',
      '.cache/',
      'coverage/', // Ignore test coverage directories
    ],
  },
])
