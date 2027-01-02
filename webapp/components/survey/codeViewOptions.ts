import type { ArenaAnyNodeDef, ArenaUuid } from '@openforis/arena-core'

import { ColumnNodeDef } from '@common/model/db'
import * as NodeDef from '@core/survey/nodeDef'
import type { ButtonMenuItem } from '@webapp/components/buttons'

/**
 * How the values of code and taxon attributes are shown: codes, labels (or scientific names) or both.
 */
export type CodeViewOptions = {
  codesVisible: boolean
  codeLabelsVisible: boolean
}

export type CodeViewByNodeDefUuid = Record<ArenaUuid, CodeViewOptions>

export type CodeViewSettings = {
  // options of the View menu
  codeView: CodeViewOptions | null
  // options of the single attributes: they win over the View menu
  codeViewByNodeDefUuid: CodeViewByNodeDefUuid
}

// codes are short: when shown alone they need less space than the other values
const codeOnlyColumnWidthRatio = 0.75

export const hasCodeAndLabel = (nodeDef: ArenaAnyNodeDef): boolean =>
  NodeDef.isCode(nodeDef) || NodeDef.isTaxon(nodeDef)

/**
 * Returns the options to use for a node def: its own ones or, by default, the ones of the View menu.
 */
export const getNodeDefCodeView = ({
  nodeDef,
  settings,
}: {
  nodeDef: ArenaAnyNodeDef
  settings: CodeViewSettings
}): CodeViewOptions | null => settings.codeViewByNodeDefUuid[NodeDef.getUuid(nodeDef)] ?? settings.codeView

/**
 * Sets the options of a single node def, or removes them (null) to follow the View menu again.
 */
export const assocNodeDefCodeView =
  ({ nodeDefUuid, codeView }: { nodeDefUuid: ArenaUuid; codeView: CodeViewOptions | null }) =>
  (codeViewByNodeDefUuid: CodeViewByNodeDefUuid): CodeViewByNodeDefUuid => {
    const updated = { ...codeViewByNodeDefUuid }
    if (codeView) updated[nodeDefUuid] = codeView
    else delete updated[nodeDefUuid]
    return updated
  }

/**
 * Returns the data view columns of a node def to show according to the view options.
 */
export const getVisibleColumnNames = ({
  nodeDef,
  codesVisible,
  codeLabelsVisible,
}: CodeViewOptions & { nodeDef: ArenaAnyNodeDef }): string[] => {
  const columnNames = ColumnNodeDef.getColumnNames(nodeDef)
  if (!hasCodeAndLabel(nodeDef)) return columnNames
  const codeColumnName = ColumnNodeDef.getColumnName(nodeDef)
  return columnNames.filter((columnName) => (columnName === codeColumnName ? codesVisible : codeLabelsVisible))
}

/**
 * Returns the width of the visible columns of a node def, as number of standard columns.
 */
export const getVisibleColumnsWidthRatio = (params: CodeViewOptions & { nodeDef: ArenaAnyNodeDef }): number =>
  hasCodeAndLabel(params.nodeDef) && !params.codeLabelsVisible
    ? codeOnlyColumnWidthRatio
    : getVisibleColumnNames(params).length

/**
 * Creates the menu items to show or hide codes and labels: at least one of them is always visible.
 */
export const createCodeViewMenuItems = ({
  codesVisible,
  codeLabelsVisible,
  onChange,
}: CodeViewOptions & { onChange: (options: CodeViewOptions) => void }): ButtonMenuItem[] => [
  {
    key: 'codes',
    checked: codesVisible,
    disabled: codesVisible && !codeLabelsVisible,
    label: 'dataView:dataQuery.showCodes',
    onClick: () => onChange({ codesVisible: !codesVisible, codeLabelsVisible }),
  },
  {
    key: 'codeLabels',
    checked: codeLabelsVisible,
    disabled: codeLabelsVisible && !codesVisible,
    label: 'dataView:dataQuery.showCodeLabels',
    onClick: () => onChange({ codesVisible, codeLabelsVisible: !codeLabelsVisible }),
  },
]
