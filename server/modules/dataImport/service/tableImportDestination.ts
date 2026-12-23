import type { ArenaAnyNodeDef } from '@openforis/arena-core'

import * as NodeDef from '@core/survey/nodeDef'

export type TableImportDestination = {
  recordUuid: string
  parentNodeUuid: string
  nodeDefUuid: string
}

export const parseTableImportDestination = ({
  recordUuid,
  parentNodeUuid,
  nodeDefUuid,
}: {
  recordUuid?: string
  parentNodeUuid?: string
  nodeDefUuid: string
}): TableImportDestination | null => {
  if (!recordUuid && !parentNodeUuid) return null
  if (!recordUuid || !parentNodeUuid) {
    throw new Error('Table import requires both recordUuid and parentNodeUuid')
  }
  return { recordUuid, parentNodeUuid, nodeDefUuid }
}

export const assertTableImportAllowed = ({ nodeDef }: { nodeDef: ArenaAnyNodeDef }) => {
  if (NodeDef.isEnumerate(nodeDef)) {
    throw new Error('Table import is not allowed on Enumerate tables')
  }
}