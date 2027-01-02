import * as Node from '@core/record/node'
import SystemError, { StatusCodes } from '@core/systemError'
import { isUuid } from '@core/uuid'
import * as RecordManager from '../manager/recordManager'
import * as NodeRepository from '../repository/nodeRepository'

import { NodesBatchMessageKeys } from './update/nodesBatch/nodesBatchTypes'

/**
 * Refuses node uuids that are not immediate children of the given table entity in the record.
 */
export const assertTableRowNodeUuidsInRecord = async ({
  surveyId,
  recordUuid,
  nodeDefUuid,
  nodeUuids,
}: {
  surveyId: number
  recordUuid: string
  nodeDefUuid: string
  nodeUuids: string[]
}) => {
  for (const nodeUuid of nodeUuids) {
    if (!isUuid(nodeUuid)) {
      throw new SystemError(
        NodesBatchMessageKeys.invalidRequest,
        { reason: 'invalidNodeUuid' },
        StatusCodes.BAD_REQUEST
      )
    }
    const nodeRecordUuid = await NodeRepository.fetchNodeRecordUuid(surveyId, nodeUuid)
    if (!nodeRecordUuid || nodeRecordUuid !== recordUuid) {
      throw new SystemError(NodesBatchMessageKeys.nodeNotInRecord, { recordUuid }, StatusCodes.BAD_REQUEST)
    }
    const node = await RecordManager.fetchNodeByUuid(surveyId, nodeUuid)
    if (!node || Node.getNodeDefUuid(node) !== nodeDefUuid) {
      throw new SystemError(NodesBatchMessageKeys.invalidRequest, { reason: 'nodeNotInTable' }, StatusCodes.BAD_REQUEST)
    }
  }
}
