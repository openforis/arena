# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Open Foris Arena is a cloud-based platform for storing and processing data collected in field inventories or questionnaires. It provides multilingual data entry forms, multi-cycle data management, data quality assurance with validation, and integrated statistical analysis with RStudio Server.

**Key technologies:**

- Node.js 24.24.0
- React 19 (frontend)
- Express (backend)
- PostgreSQL with PostGIS
- Redux Toolkit for state management
- Webpack for bundling

## Code Architecture

### Directory Structure

The codebase is organized into four main directories with path aliases configured:

- **`common/`** (`@common/*`) - Shared constants, enums, and type definitions used by both client and server
  - API routes definitions (`apiRoutes/`)
  - Job types and constants (`job/`)
  - Data import types (`dataImport/`)
  - WebSocket event definitions (`webSocket/`)

- **`core/`** (`@core/*`) - Shared business logic and domain models (isomorphic code)
  - **`survey/`** - Survey domain model (survey structure, node definitions, categories, taxonomies)
  - **`record/`** - Record domain model (data records, nodes, validation)
  - **`user/`** - User domain model
  - **`auth/`** - Authentication/authorization model
  - Utility modules (date, string, array, object utils)
  - Expression parser for survey expressions

- **`server/`** (`@server/*`) - Backend server code
  - **`modules/`** - Feature modules organized by domain (survey, record, user, category, taxonomy, etc.)
    - Each module typically has: `api/`, `service/`, `repository/` subdirectories
  - **`db/`** - Database layer with pg-promise
  - **`system/`** - Server initialization, clustering, schedulers
  - **`job/`** - Background job processing

- **`webapp/`** (`@webapp/*`) - React frontend application
  - **`views/`** - Main view components (App, Home, Designer, Data, Analysis, Users)
  - **`components/`** - Reusable UI components
  - **`store/`** - Redux store slices and actions
  - **`service/`** - API client services
  - **`utils/`** - Frontend utility functions

### Key Architectural Patterns

**Domain Model in `core/`:**
The `core/` directory contains pure domain logic that can run on both client and server. Domain objects (Survey, Record, NodeDef, etc.) are immutable and manipulated through functional utilities:

```javascript
import * as Survey from '@core/survey/survey'
import * as NodeDef from '@core/survey/nodeDef'

// Example: Add a node definition to a survey
const surveyUpdated = Survey.assocNodeDef({ nodeDef })(survey)
```

**Module Organization:**
Server modules follow a layered architecture:

- `api/` - Express route handlers
- `service/` - Business logic orchestration
- `repository/` - Database queries and persistence
- `manager/` - Higher-level coordination across services

**State Management:**
Frontend uses a Redux store in `webapp/store/` (created with Redux Toolkit's `configureStore`). Each feature area (survey, record, user, etc.) has its own folder with actions, reducer, state and hooks; only `dataExplorer` uses `createSlice`. See `docs/webapp-conventions.md`.

**Database:**

- PostgreSQL accessed via pg-promise
- Migrations live in `@openforis/arena-server` (`src/db/dbMigrator/migration/`)
- JSONB columns extensively used for flexible schema (props, meta, validation)

### Documentation

Developer docs are in `docs/` (index: `docs/README.md`): architecture, record editing flow, analysis chains, webapp conventions. Read the relevant one before changing those areas, and update it in the same PR when the behavior it describes changes. `docs/superpowers/` holds dated design specs and plans: a record of past decisions, not maintained.

**User manual:** `docs/user-manual/arena-user-manual-en.docx`, with French (`-fr`) and Spanish (`-es`) translations (Open Foris Arena User Manual, see `docs/user-manual/README.md`). Update it in the same PR as every user-facing change (new features, changed labels, menus or screens), in all three languages, with screenshots of the current UI, then run `yarn ai:docs:update` and commit `webapp/ai/help/handbook-*.json` (the copy the Help assistant searches; a unit test fails when it is out of date). The PDFs are not committed: the User manual workflow attaches them to every release.

## Common Development Commands

### Development

```bash
# Install dependencies
yarn install

# Start development server (both client and server with hot reload)
yarn watch
# This starts webpack dev server on port 9000 (proxies to backend on 9090)
# and node-dev with inspect mode for the server

# Run only the server in dev mode
yarn dev:server

# Run only the client dev server
yarn client:dev-server
```

### Building

```bash
# Build for production (builds both client and server)
yarn build

# Build client only (development)
yarn build-dev

# Build client only (production)
yarn build-prod

# Build server only (production)
yarn build:server:prod

# Build server only (development)
yarn build:server:dev
```

### Testing

```bash
# Run all tests (unit + e2e + integration)
yarn test

# Run unit tests only
yarn test:unit

# Run e2e tests only (Playwright Test; needs a running server, see test/e2e/README.md)
yarn test:e2e

# Run integration tests
yarn test:integration

# Run e2e tests in UI mode / debug mode
yarn test:e2e:ui
yarn test:e2e:debug

# Generate e2e test code with Playwright codegen
yarn test:e2e:codegen
```

### Linting

```bash
# Lint and fix (runs via lint-staged on pre-commit)
# Targets: {common,core,server,test,webapp}/**/*.{ts,tsx,mts}
npx eslint --cache --fix path/to/file.ts
```

### Database

```bash
# Run database migrations only (without starting server)
yarn server:migrate
```

### Docker

```bash
# Build and run with Docker
docker build -t openforis/arena .
docker run --env-file ./arena.env --network="host" openforis/arena:latest

# Run test suite in Docker
yarn test:docker
```

## Development Workflow

### Running a Single Test File

For e2e tests:

```bash
yarn test:e2e specs/yourTest.spec.ts
```

For unit tests (after building):

```bash
yarn build:test:unit
jest dist/__tests__/bundle.unit.js
```

### Adding a New Survey Node Definition Type

When adding a new node definition type or modifying the survey schema:

1. Update domain model in `core/survey/nodeDef*` (`nodeDef.ts`, `nodeDefLayout.ts`, ...)
2. Update database repository in `server/modules/nodeDef/repository/`
3. Update API endpoints in `server/modules/nodeDef/api/`
4. Update React components in `webapp/views/Designer/`
5. Update Redux slice in `webapp/store/survey/`

### Working with Database Migrations

Database migrations (`public` schema and per-survey schemas) live in `@openforis/arena-server` (`src/db/dbMigrator/migration/`): adding one means releasing a new arena-server version. The server runs them on startup; survey schemas are migrated in the background by `AllSurveysDataMigrationJob`.

## Coding Conventions

**TypeScript only:**
The codebase is TypeScript only (`.ts` / `.tsx`; `.mts` / `.cts` for the ESM / CommonJS tool configs, e.g. `webpack.config.mts`, `babel.config.cts`): `tsconfig.json` and the ESLint config cover only TypeScript files. Run `yarn typecheck` to verify types.

**File and folder names:**
camelCase for every module that is not a React component, also when it exports a class (`dataImportJob.ts` exports `DataImportJob`, `jobQueue.ts`, `itemsCache.ts`), and for folders grouping modules (`dataImportJob/`, `form/`). PascalCase only for React component files and the folders named after a component (`ContributorsCard.tsx`, `ExpansionPanel/`); see `docs/webapp-conventions.md`. Hooks are `useXxx.ts`.

**TypeScript version:**
TypeScript 7 (native) is used for `tsc`, installed as the `@typescript/native` alias; the `typescript` package is an alias of `@typescript/typescript6` because typescript-eslint still needs the TypeScript 6 JavaScript API.

**Types from `@openforis/arena-core`:**
Most domain types are (or should be) defined in `@openforis/arena-core` (e.g. `ArenaSurvey`, `ArenaNodeDef`, `ArenaRecord`, `ArenaRecordNode`, `ArenaCategory`, `ArenaTaxonomy`, `ArenaUser`). Import them from there instead of redefining them locally. If a needed domain type is missing, point it out rather than creating a local duplicate. All arena-core types are `Arena`-prefixed (`ArenaSurvey`, `ArenaNodeDef`, `ArenaNodeDefEntity`, `ArenaRecord`, `ArenaRecordNode`, `ArenaValidation`, ...), so they don't clash with the `core/` module namespaces: import them without `as` renames. Use `ArenaAnyNodeDef` for a node def of any type.

**UUIDs:**
Use `ArenaUuid` (from `@openforis/arena-core`, an alias of `string`) for every field, parameter, return value, map key or collection item holding a UUID (`uuid`, `nodeDefUuid`, `Record<ArenaUuid, ...>`, `Set<ArenaUuid>`, ...). ESLint (`no-restricted-syntax`) reports the variables, parameters and properties named `...Uuid` / `...Uuids` typed as `string`.

**Single `@openforis/arena-core` version:**
`@openforis/arena-core` is a direct dependency and a dependency of `@openforis/arena-server`: both must resolve to the same version (one copy), otherwise the services registered by arena-server in the `ServiceRegistry` singleton are not visible to arena. When updating either package, align the arena-core version range with the one required by arena-server and run `yarn dedupe @openforis/arena-core`; the CI `build` job fails if `yarn.lock` resolves more than one arena-core version.

**Cognitive complexity:**
Keep the cognitive complexity of every function at 15 or below (SonarCloud rule). Split complex logic into small helper functions, use early returns, and avoid deeply nested conditions/loops.

**UI library only through wrapper components:**
Never import `@mui/*` (MUI, MUI X, Material icons) outside the wrapper components, so that the UI library can be
replaced by changing only them: use the house components in `webapp/components` (`Button`, `Modal`, `Checkbox`,
`DataGrid`, `AppIcon`...), the generic primitives in `@webapp/components/ui` (`Box`, `Typography`, `IconButton`,
`TooltipBase`, `Menu`, `Dialog`...), and wrap any missing component there. ESLint (`no-restricted-imports`) enforces
it: the files allowed to use MUI are listed in `uiLibraryWrapperFiles` of `eslint.config.mts`. See
`docs/webapp-conventions.md` ("House components").

**Colors and themes:**
Never hard-code colors. Use the semantic theme tokens (Material Design 3 naming: `primary`, `onPrimary`, `primaryContainer`, `secondary`, `background`, `surface`, `onSurface`, `outline`, `error`, ...):

- SCSS: `$colorPrimary`, `$colorOnSurface`, ... from `webapp/style/_vars.scss`; for transparency or lighter/darker variants use `with-alpha()`, `tint()`, `shade()` (not `rgba()` / `color.adjust()`, which don't work with CSS variables).
- JS/TS (inline styles, `sx`, charts): `themeColors` from `@webapp/theme/tokens`.
- Token values per theme (light/dark) are defined in `webapp/style/themes.scss` and mirrored in `webapp/theme/tokens.ts` (used by the MUI theme): keep them in sync.

**Imports order:**
Imports go in groups separated by a blank line, sorted alphabetically inside each group (`simple-import-sort/imports` ESLint rule, fixed by `eslint --fix`):

1. side-effect imports (`import './Component.scss'`, `import 'dotenv/config'`): kept in the written order, because it matters
2. external packages, `react` and `react-dom` first
3. Open Foris packages (`@openforis/arena-core`, `@openforis/arena-server`, ...)
4. project modules out of the current folder (`@common/*`, `@core/*`, `@server/*`, `@test/*`, `@webapp/*`, `../*`)
5. modules in the same folder (`./*`)

**Loops:**
Prefer `for...of` loops over `Array.prototype.forEach`.

**Comments:**
Keep comments short and to the point (JSDoc descriptions included): one line when possible, explaining the "why" rather than restating the code. The same applies to replies on GitHub PR findings.

## Pull Requests

**Branch names:**
Give new branches a meaningful, possibly short name describing the change (e.g. `dashboard-activity-log-env-visibility`).

**No Claude attribution:**
Never add a `Co-Authored-By: Claude` trailer, a "Generated with Claude Code" line, a `Claude-Session` line or a session link to commits, pull requests, PR/issue comments, reviews or code comments.

**Assignee:**
Assign every PR you open to the GitHub user you are working for.

After creating a PR, subscribe to its activity and wait for the automated checks and reviews to complete, then keep watching the GitHub findings (comments, review threads, failing checks) and address every one:

- Fetch them with `gh` (e.g. `gh pr view <PR#> --comments`, `gh api repos/openforis/arena/pulls/<PR#>/comments` for inline review comments, `gh pr checks <PR#>` for the checks status).
- Fix every finding that can reasonably be solved, and push the fixes to the PR branch.
- Reply to each finding on GitHub: explain how it was fixed (referencing the commit), or why it was not fixed (false positive, out of scope, etc.).
- Keep watching until the checks are green.

## Important Notes

**Path Aliases:**
All imports use path aliases defined in `tsconfig.json` and webpack config:

- `@common/*` → `./common/*`
- `@core/*` → `./core/*`
- `@server/*` → `./server/*`
- `@webapp/*` → `./webapp/*`
- `@test/*` → `./test/*`

**Hot Reload:**
When using `yarn watch`, the webpack dev server runs on port 9000 and proxies API/auth requests to the backend server on port 9090. Both client and server support hot reload.

**Console Logging:**
The ESLint config has `"no-console": "error"`. Use the `log4js` logger from `@server/log/log` on the server side instead of console.log.

**JSDoc:**
Exported functions have a JSDoc description ending with a period. Add `@param` / `@returns` only when they say something the name and the TypeScript type don't: never `@param surveyId - The survey id.`, `@param params - Parameters.`, `@param client - The database client.` or `@returns The result.`.

**Immutability:**
Core domain objects are treated as immutable. Use Ramda or the provided utility functions for updates rather than mutating objects directly.

**Survey vs Record:**

- **Survey** = the form definition/schema (node definitions, categories, taxonomies)
- **Record** = an instance of collected data following a survey schema

**Background Jobs:**
Long-running operations use the job system in `server/job/`. Jobs are persisted to database and can be monitored via WebSocket.

## Testing Notes

**E2E Tests:**

- Playwright Test (`@playwright/test`), written in TypeScript: specs in `test/e2e/specs/`, see `test/e2e/README.md`
- Every spec is isolated: it prepares its data with the fixtures in `test/e2e/fixtures/` (per-worker test user,
  logged-in browser context, REST API client, sample survey inserted in the DB with the `test/utils` builders)
- Shared UI helpers in `test/e2e/helpers/`

**Integration Tests:**

- Located in `test/integration/`
- Require database connection
- Bundled via webpack before running with Jest

**Unit Tests:**

- Located in `test/unit/`
- Bundled via webpack before running with Jest
