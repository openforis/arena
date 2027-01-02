import type { ArenaAnyNodeDef, ArenaRecord, ArenaRecordNode, ArenaSurvey } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as NodeDef from '@core/survey/nodeDef'
import * as Record from '@core/record/record'
import * as Survey from '@core/survey/survey'

const isDirectTableImportAttribute = (tableDefUuid: string, nodeDef: ArenaAnyNodeDef) => {
  const defUuid = NodeDef.getUuid(nodeDef)
  if (defUuid === tableDefUuid) return false
  return NodeDef.getParentUuid(nodeDef) === tableDefUuid
}

const collectValuesForDefs = ({
  survey,
  tableDefUuid,
  record,
  entity,
  defUuids,
  valuesByDefUuid,
}: {
  survey: ArenaSurvey
  tableDefUuid: string
  record: ArenaRecord
  entity: ArenaRecordNode | null
  defUuids: string[]
  valuesByDefUuid: Record<string, unknown>
}): Record<string, unknown> => {
  const valuesByName: Record<string, unknown> = {}
  for (const nodeDefUuid of defUuids) {
    const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
    if (!nodeDef || !isDirectTableImportAttribute(tableDefUuid, nodeDef)) continue

    const name = NodeDef.getName(nodeDef)
    if (entity) {
      const childNode = Record.getNodeChildByDefUuid(entity, nodeDefUuid)(record)
      valuesByName[name] = childNode ? Node.getValue(childNode) : null
    } else {
      valuesByName[name] = valuesByDefUuid[nodeDefUuid]
    }
  }
  return valuesByName
}

/**
 * Builds incoming row values keyed by attribute name (columns present in the import file).
 */
export const buildIncomingTableImportRowValuesByName = ({
  survey,
  tableDefUuid,
  valuesByDefUuid,
}: {
  survey: ArenaSurvey
  tableDefUuid: string
  valuesByDefUuid: Record<string, unknown>
}): Record<string, unknown> =>
  collectValuesForDefs({
    survey,
    tableDefUuid,
    record: {} as ArenaRecord,
    entity: null,
    defUuids: Object.keys(valuesByDefUuid),
    valuesByDefUuid,
  })

/**
 * Builds existing row values keyed by attribute name for the matched table entity.
 */
export const buildExistingTableImportRowValuesByName = ({
  survey,
  tableDefUuid,
  record,
  entity,
  valuesByDefUuid,
}: {
  survey: ArenaSurvey
  tableDefUuid: string
  record: ArenaRecord
  entity: ArenaRecordNode
  valuesByDefUuid: Record<string, unknown>
}): Record<string, unknown> =>
  collectValuesForDefs({
    survey,
    tableDefUuid,
    record,
    entity,
    defUuids: Object.keys(valuesByDefUuid),
    valuesByDefUuid,
  })