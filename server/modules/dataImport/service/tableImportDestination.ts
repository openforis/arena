import type { ArenaAnyNodeDef } from '@openforis/arena-core'

import * as NodeDef from '@core/survey/nodeDef'
import SystemError, { StatusCodes } from '@core/systemError'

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
    throw new SystemError(
      'Table import requires both recordUuid and parentNodeUuid',
      {},
      StatusCodes.BAD_REQUEST
    )
  }
  return { recordUuid, parentNodeUuid, nodeDefUuid }
}

type TableImportDestinationContext = {
  tableImportDestination?: TableImportDestination | null
  recordUuid?: string
  parentNodeUuid?: string
  nodeDefUuid?: string
}

/** Resolves destination from the cached value or job context params (inner jobs share context with the parent). */
export const resolveTableImportDestination = (
  context: TableImportDestinationContext
): TableImportDestination | null => {
  if (context.tableImportDestination) {
    return context.tableImportDestination
  }
  const nodeDefUuid = context.nodeDefUuid
  if (!nodeDefUuid) return null
  return parseTableImportDestination({
    recordUuid: context.recordUuid,
    parentNodeUuid: context.parentNodeUuid,
    nodeDefUuid,
  })
}

export const assertTableImportAllowed = ({ nodeDef }: { nodeDef: ArenaAnyNodeDef }) => {
  if (NodeDef.isEnumerate(nodeDef)) {
    throw new SystemError('Table import is not allowed on Enumerate tables', {}, StatusCodes.BAD_REQUEST)
  }
}