# Webapp conventions

How the React code in `webapp/` is written today. The general rules (TypeScript for new code, JSDoc,
`for...of`, no hard-coded colors, cognitive complexity) are in [CLAUDE.md](../CLAUDE.md) "Coding Conventions"
and are not repeated here. A lot of older JavaScript code predates these conventions: follow them in new
code. The notes below explain the differences you will find in older code.

## Folder structure

```text
webapp/
  Main.tsx          entry point: store, theme, router, <Arena />
  app/              application wiring: Arena/ (root component and routes), modules and their paths
                    (appModules.ts), web socket, errors middleware
  layouts/          the frames the screens are rendered in, one per area of the app:
    AppLayout/      logged-in users: header, side bar, job monitor, service errors
    GuestLayout/    login, password reset and access request
    NoHeaderLayout/ full screen pages (e.g. a record opened in a new tab)
  views/            the screens, one folder per route (Designer, Data, Analysis, Users, Login, ...)
  components/       components shared by several screens (guest/ for the guest screens)
  store/            Redux store, one folder per feature area
  service/          API clients, browser storage
  ai/, charts/, theme/, style/, utils/, model/, types/
```

- A layout decides which screens it shows (`AppLayout.tsx` lazy-loads them, `ModuleSwitch` picks one by path);
  screens don't know which layout hosts them.
- `views/` stays flat: a screen's subscreens and parts live in its own folder
  (`views/Data/Records/`, `views/Home/SurveyCompare/`), not in a nested `views/` folder.
- Code used by a single screen stays in its folder; move it to `components/` when a second screen needs it.

## Files and folders

- New components are `.tsx`, hooks and helpers are `.ts`.
- Component files use PascalCase and the component's name (`ContributorsCard.tsx` exports `ContributorsCard`),
  like the folder of a component; other files (hooks, helpers, constants) and grouping folders (`form/`,
  `expression/`) use camelCase.
- A component with its own subcomponents, hooks or stylesheet gets a folder with the same name and an
  `index.ts` that re-exports its public parts (`export { SurveyCompare } from './SurveyCompare'`). Small
  single-file components can sit directly in the parent folder (`webapp/components/buttons/ButtonSplit.tsx`).
- Subcomponents, hooks (`useXxx.ts`) and pure helpers (camelCase `.ts`) stay next to the component that uses
  them. `webapp/views/Home/SurveyCompare/` is a typical example. Pure helpers are easy to unit test
  in `test/unit/tests/` (e.g. `systemLogLines.test.ts`).
- Prefer named exports (`export const SurveyCompare = ...`), re-exported by name in `index.ts`. Only views
  loaded with `React.lazy` (`webapp/layouts/AppLayout/AppLayout.tsx`) need a default export. Older code (and the
  dashboard) also uses default exports in other places.

## Components

- Write function components with hooks. There are no class components left in `webapp/`.
- Type the props with TypeScript instead of `propTypes`. Put default values in the destructuring, not in
  `defaultProps`:

```tsx
import './JobsHeader.scss'

import classNames from 'classnames'

import { Button } from '@webapp/components/buttons'
import { useI18n } from '@webapp/store/system'

type Props = {
  onRefresh: () => void
  highlighted?: boolean
}

/**
 * Header of the jobs list.
 *
 * @param props - The component props.
 * @returns The header element.
 */
export const JobsHeader = ({ onRefresh, highlighted = false }: Props) => {
  const i18n = useI18n()

  return (
    <div className={classNames('jobs-header', { 'jobs-header--highlighted': highlighted })}>
      <h2 className="jobs-header__title">{i18n.t('jobMonitorView:title')}</h2>
      <Button label="common.refresh" onClick={onRefresh} />
    </div>
  )
}
```

- React 19 ignores `propTypes` and the `defaultProps` of function components. Only ESLint
  (`react/prop-types`) still checks the `propTypes` in old `.js` files. Drop them when converting a file to
  TypeScript.
- The JSX runtime is automatic. Import only what you use from `react`
  (`import { useState, type ReactNode } from 'react'`), and add `import React` only when the code uses `React.`.
- Imports are grouped and sorted as described in CLAUDE.md "Imports order" (enforced by lint): the stylesheet
  comes first, as a side-effect import.
- Read domain objects with the `core` functional modules (`Survey.getNodeDefByUuid(uuid)(survey)`,
  `NodeDef.getLabel(nodeDef, lang)`). Take their types from `@openforis/arena-core` (see CLAUDE.md).
- Test ids come from `webapp/utils/testId/index.js`. House components take a `testId` prop and plain
  elements take `data-testid`. E2E specs find them with `page.getByTestId(TestId...)`.

## Styling

- Put the stylesheet `ComponentName.scss` next to the component and import it first
  (`import './ContributorsCard.scss'`). Get the theme variables with `@use '~@webapp/style/vars' as *;`.
- Class names are kebab-case and BEM-like:
  - block: the component name, prefixed with the parent block or area when nested (`.survey-compare`,
    `.dashboard-contributors-card`)
  - element: `.survey-compare__summary`
  - modifier: `.survey-compare__summary--identical`
  - build conditional classes with `classnames`:
    ``classNames('button-split', `button-split--${variant}`, className)``
- `sx` is fine in components built from the generic primitives (`Box`, `Card`... of `@webapp/components/ui`), e.g.
  `webapp/views/Dashboard/components/DashboardKpiCard.tsx`.
- Never hard-code colors: use the theme tokens described in CLAUDE.md "Colors and themes".

## UI texts (i18n)

- Every UI text goes through i18next. The texts are in `core/i18n/resources/<lang>/<namespace>.ts`, and
  each namespace is registered in `core/i18n/resources/<lang>/index.ts`. Missing texts fall back to English.
  Recent PRs add new keys to every language, and big features get their own namespace (e.g. `systemLogsView.ts`).
- The default `common` namespace (`common.ts`) holds only texts shared by several views: generic labels
  (`common.*`), the app layout (`appModules`, `header`, `sidebar`), shared components (`confirm`, `dropzone`,
  `itemsTable`, `itemImages`, `importTemplate`, `extraProp`, `nodeDefsTypes`, `geo`, `files`, `surveyDefsLoader`),
  `urls`/`links` and the `expression` and `record` messages of `core`. Texts of a single view or area go in that
  area's namespace: e.g. `analysis` (chain view), `map` (map view and workspace), `category`, `taxonomy`, `ai` (AI
  features), `aiAssistant`, `expressionEditor`, `helpView`, `surveysView`, `recordView`.
- In every namespace file the top-level keys are sorted alphabetically (in `common.ts`, the `common` group comes first):
  add a new key in its place.
- Only English is always loaded: the other languages are separate chunks, loaded the first time they are used, in
  the webapp (`webapp/store/system/i18n/i18nInstance.ts`, downloaded by the browser) and in the server
  (`createI18nAsync(lang)` in `core/i18n/i18nFactory.ts`, so the job threads load only the languages they use).
  So no code imports `core/i18n/resources/<lang>` statically, except English (ESLint rule), and the webapp uses its
  own instance, not `i18nFactory`. A new language is added to `core/i18n/uiLanguages.ts`,
  `core/i18n/languageLoaders.ts` and `test/unit/utils/i18nResources.ts` (a unit test checks they match).
- Emails are sent only in English (`Mailer.sendEmail`), whatever the language of the user.
- Keys look like `namespace:path.to.key` (`'dataView:dataMatrixExport.preview'`). A key without a namespace
  is looked up in `common` (`'common.refresh'`). For parameters, write `{{name}}` in the text and call
  `i18n.t(key, { name })`.
- In components, translate with `useI18n()` (`i18n.t(key, params)`) or `useI18nT()` (returns `t`). Both come
  from `@webapp/store/system`.
- House components translate their text props, so pass them the key, not the translated text. To show text
  that is not a key, set `labelIsI18nKey={false}` (`Button`, `ButtonMenu`) or pass an element instead of a
  string (`FormItem`, `Checkbox`):

  ```tsx
  <FormItem label="usersView:userGroup.readableGroups" info="usersView:userGroup.readableGroupsInfo">
    ...
  </FormItem>
  <Button label="common.refresh" onClick={refresh} />
  ```

- Survey labels (node defs, categories...) are not i18n keys. Read them in the survey language, e.g.
  `NodeDef.getLabel(nodeDef, lang)` with `lang = useSurveyPreferredLang()`, or `useNodeDefLabel(nodeDef)`.

## Global state (Redux)

- Each slice in `webapp/store/` exports its hooks and actions from its `index.js`.
- Read state through the slice hooks, not `useSelector` in components. If the hook you need doesn't exist,
  add it to the slice. Some examples:
  - `useSurvey`, `useSurveyInfo`, `useSurveyId`, `useSurveyPreferredLang` (`@webapp/store/survey`)
  - `useUser` and the `useAuthCan*` permission hooks (`@webapp/store/user`)
  - `useRecord` (`@webapp/store/ui/record`)
- Change state with `useDispatch()` and the slice actions (`SurveyActions`, `JobActions` from
  `@webapp/store/app`, `NotificationActions` and `DialogConfirmActions` from `@webapp/store/ui`). The hooks in
  `webapp/components/hooks` wrap the common cases: `useConfirm`, `useConfirmAsync`, `useConfirmDelete`,
  `useNotifyInfo`, `useNotifyWarning`, `useNotifyError`.
- Redux is for state that is shared across views or kept while navigating (survey, user, record being edited,
  Data Explorer query...). New views keep their own state local (see the next section).

## Local state

New components keep their view state in React:

- Use `useState` in the component. Group related values in one typed object when they change together, e.g.
  `useState<CompareState>(initialState)` in `webapp/views/Home/SurveyCompare/SurveyCompare.tsx`.
- When the logic grows, move it to a hook next to the component that returns state and callbacks
  (`webapp/views/SystemLogs/useSystemLogStream.ts`,
  `webapp/views/JobsMonitor/useJobsMonitor.ts`). Move pure computations to plain `.ts` modules.
- To share state with nested subcomponents, use a React context with a `useXxxContext` hook
  (`webapp/views/Dashboard/RecordsSummaryContext.tsx`) instead of passing `state`/`setState` down.

**State remembered in the browser.** Don't call `localStorage` directly: define one item per key with
`createLocalStorageItem` (`webapp/service/storage/localStorageItem.ts`: type, default value, validation, JSON or
plain string format) and expose it with a hook built on `useLocalStorageItem`, e.g. `useThemePreference`
(`webapp/theme/`), `useIsSidebarOpened` (`webapp/service/storage/sidebar/`) or `useAssistantPanelWidths`. The item
handles a blocked or full storage (the value then lasts for the page session) and notifies every component using the
key, also of changes made in other browser tabs; code outside React uses its `get` and `set`. The AI stores
(`webapp/ai/storage/resilientStorage.ts`) keep their own wrapper: their keys are per user and they shrink their
values when the storage is full.

**Older `store/` folder pattern.** Components written around 2020 (e.g.
`webapp/components/survey/CategoryDetails/`) keep their state in a `store/` subfolder:

- `useLocalState` holds the state with `useState`. In some components this hook is named after the
  component instead (e.g. `useNodeDefDetails`).
- `State` (`store/state/`: `keys`, `create`, `read`, `update`) provides immutable getters and updaters
  (`State.create`, `State.getXxx`, `State.assocXxx`).
- `store/actions/` holds one `useXxx({ setState })` hook per action. `useActions({ setState })` gathers them
  in a single object.
- The component passes `state` and `setState` to its subcomponents, which call `useActions` themselves.

Don't use this pattern in new components. When you add a feature to a component that already uses it, add
the action to its `store/actions/` and register it in `useActions`, as was done for
`webapp/components/survey/CategoryDetails/store/actions/category/useGenerateSamplingPointDataWhisp.ts`.

## Server calls

- Each request is a function in `webapp/service/api/<area>/index.(js|ts)`, re-exported from
  `webapp/service/api/index.js`. Components and hooks call it through `import * as API from '@webapp/service/api'`.
  Write new functions in TypeScript with typed parameters (e.g. `webapp/service/api/surveyCompare/index.ts`).
  Older components call `axios` directly or use `useAsyncGetRequest`.
- The axios interceptor in `webapp/app/appErrorsMiddleware.js` catches failed requests, and
  `webapp/layouts/AppLayout/ServiceErrors` shows them, so you don't need to catch errors just to display them. To
  handle an error yourself, set `errorHandledLocally: true` in the request config (see `fetchSurveyFile` in
  `webapp/service/api/survey/index.js`).
- Long operations run as server jobs. The API function returns the job, and
  `dispatch(JobActions.showJobMonitor({ job, onComplete }))` (`@webapp/store/app`) shows its progress, e.g.
  `webapp/components/DataQuery/DataQueryExportModal/DataMatrixExportForm.tsx`.

## Routing

- The app uses React Router 8: import its hooks from `react-router` (`useNavigate`, `useParams`).
- Paths are declared as modules in `webapp/app/appModules.js`. Build URLs with `appModuleUri(module)`, e.g.
  `navigate(appModuleUri(userModules.userNew))`.
- Each area renders its pages with `ModuleSwitch` (`webapp/components/ModuleSwitch.tsx`), e.g.
  `webapp/views/SystemAdmin/SystemAdmin.tsx`. `webapp/layouts/AppLayout/AppLayout.tsx` lazy-loads the top-level
  areas.
- A new page needs the module in `appModules.js` and a route in the parent `ModuleSwitch`. If it appears in the
  side bar, it also needs an entry in `webapp/layouts/AppLayout/SideBar/Modules/utils.ts` and a label
  `appModules.<key>` in `core/i18n/resources/<lang>/common.ts`.

## House components

Never import the UI library (`@mui/*`: MUI, MUI X, Material icons) outside the wrapper components, so that
replacing it one day means changing only them; the ESLint `no-restricted-imports` rule enforces it (the wrapper
files are listed in `uiLibraryWrapperFiles` of `eslint.config.mts`, together with `webapp/theme`).

- Use the house components below first.
- For layout and for what they don't cover, use the generic primitives of `@webapp/components/ui` (`Box`,
  `Typography`, `Card`, `Collapse`, `IconButton`, `TooltipBase`, `Menu`, `List*`, `Dialog*`, `Popper`, `Drawer`,
  `TableBase*`, `useIsScreenSmallerThan`...): thin wrappers of the MUI components, with library-neutral names (a
  `Base` suffix where a house component already has the name, e.g. `TooltipBase` and `TooltipNew`).
- If a component is missing, wrap it: in `webapp/components/ui` when it's a plain primitive, otherwise as a house
  component with its own props; then add the file to `uiLibraryWrapperFiles` if it isn't in `webapp/components/ui`.
- Library types are re-exported by their wrappers too (e.g. `DataGridColumn` from `webapp/components/DataGrid`).

- Buttons (`webapp/components/buttons`): `Button` is MUI-based and its `label` and `title` are i18n keys. The
  folder also has presets (`ButtonSave`, `ButtonDelete`, `ButtonIcon*`...), menus (`ButtonMenu`,
  `ButtonSplit`) and file upload buttons (`UploadButton`, `OpenFileUploadDialogButton`).
- Icons: `AppIcon` (`webapp/components/AppIcon`, `name` and `size` in px, default 16), currently backed by
  Material icons; buttons and menu items take `iconName` / `iconEndName` / `iconSize`. Add missing icons to
  `iconComponents.ts`, by semantic name (never import `@mui/icons-material` elsewhere); `SvgIcon` draws custom
  paths. Style them with `.app-icon` / `.app-icon--<name>`; `appIconMarkup`
  gives the HTML for code outside React (d3 charts, Leaflet markers).
- Form inputs and their building blocks (`webapp/components/form`, exported by its `index.ts`): `Dropdown`,
  `Checkbox`, `RadioButton` (alone, or the items of `RadioButtonGroup`), `Switch`, `Slider`, `ButtonGroup`,
  `TextInput`, `ColorInput`, `DateInput` / `TimeInput`, `Fieldset`... `FormItem` (a label with an optional info
  tooltip) is in `webapp/components/form/Input`. New form inputs go there too.
- Dialogs: `Modal` with `ModalBody`/`ModalFooter` (`webapp/components/Modal.tsx`), `ResizableModal`,
  `PanelRight`. For confirmations and notifications use the hooks listed under "Global state".
- Resizable side panels: `Split` (`webapp/components/Split.js`). Style any other resize handle with the
  `%pane-resize-handle` placeholder (`webapp/style/_layoutMixins.scss`), as the map rail panels do, so that every
  handle looks the same.
- Lists:
  - `DataGrid` (`webapp/components/DataGrid`, based on MUI X) for rows already loaded, e.g.
    `webapp/views/JobsMonitor/JobsMonitor.tsx`
  - `Table` (`webapp/components/Table`) loads its pages from `moduleApiUri` and `moduleApiUri/count`, and keeps
    paging, sorting and search in the URL, e.g. `webapp/views/Message/MessageList.tsx`
  - Both have the same look: change it in the table variables of `webapp/style/_vars.scss` (used by
    `webapp/style/table.scss`) and in the `MuiDataGrid` overrides of `webapp/theme/createArenaTheme.ts` together.
  - Both behave the same way. `onRowOpen(item)` opens (views or edits) the item of a row: a click opens it, or a
    double click when the rows can be selected (`selectable` in `Table`, `checkboxSelection` in `DataGrid`), where
    a click selects the row. Enter opens the row; in `Table`, Space selects it (or opens it if the table is not
    selectable).
    Pass `isRowOpenable(item)` when some rows cannot be opened: they do nothing on click and don't look clickable.
    Clicks on the buttons and inputs inside a row don't select or open it.
  - Row action buttons are the last columns, in this order: the other actions (download, show on map...), then
    view/edit (`ButtonIconEditOrView`, or `ButtonIconEdit`), then delete (`ButtonIconDelete`). Tables whose rows
    open an item show the view/edit button too, so that it can also be opened without knowing about the row click.
    In a `DataGrid`, `rowActionColumns` (`webapp/components/DataGrid`) builds the download, show on map, edit and
    delete columns in this order.
  - Expandable rows (`expandableRows` and `rowExpandedComponent` in `Table`) have the expand/collapse toggle
    (`ButtonIconExpandToggle`) in the first column, only in the rows that can be expanded (`isRowExpandable`). The
    expanded panel is as tall as its content (up to 300px, then it scrolls).
- Generic hooks are in `webapp/components/hooks`, and many components are re-exported by
  `webapp/components/index.js`.
