import type { ArenaAnyNodeDef, ArenaSurvey } from '@openforis/arena-core'

import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'

export type TableImportTemplateColumn = {
  header: string
  nodeDef?: ArenaAnyNodeDef
  valueProp?: string
}

/**
 * Keeps export columns for the table entity key and its attributes; drops ancestor key columns.
 */
export const omitAncestorKeyColumns = ({
  survey,
  nodeDefUuid,
  columns,
}: {
  survey: ArenaSurvey
  nodeDefUuid: string
  columns: TableImportTemplateColumn[]
}): TableImportTemplateColumn[] => {
  const tableDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
  const tableUuid = NodeDef.getUuid(tableDef)
  return columns.filter((column) => {
    if (!column.nodeDef) return false
    const defUuid = NodeDef.getUuid(column.nodeDef)
    if (defUuid === tableUuid) return true
    return NodeDef.getParentUuid(column.nodeDef) === tableUuid
  })
}
