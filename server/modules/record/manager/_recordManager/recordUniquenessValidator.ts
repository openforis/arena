import type {
  ArenaAnyNodeDef,
  ArenaRecord,
  ArenaRecordNode,
  ArenaSurvey,
  ArenaUuid,
  ArenaValidation,
} from '@openforis/arena-core'

import * as A from '@core/arena'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as RecordValidation from '@core/record/recordValidation'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as Validation from '@core/validation/validation'
import type { DbClient } from '@server/db/db'
import * as DataViewRepository from '@server/modules/surveyRdb/repository/dataView'

const createNodesRecordUniqueValidation = ({
  nodes,
  unique,
  errorKey,
}: {
  nodes: ArenaRecordNode[]
  unique: boolean
  errorKey: string
}) => {
  const validationAcc = {}
  for (const node of nodes) {
    validationAcc[Node.getUuid(node)] = RecordValidation.newValidationRecordDuplicate({ unique, errorKey })
  }
  return validationAcc
}

const validateRecordKeysUniqueness = async (
  { survey, record }: { survey: ArenaSurvey; record: ArenaRecord },
  tx: DbClient
) => {
  const rootNode = Record.getRootNode(record)
  const nodes = Record.getEntityKeyNodes(survey, rootNode)(record)
  if (nodes.length === 0) return {}

  const unique = await DataViewRepository.isRecordUniqueByKeys({ survey, record }, tx)
  return createNodesRecordUniqueValidation({ nodes, unique, errorKey: Validation.messageKeys.record.keyDuplicate })
}

const validateRecordUniqueNodesUniqueness = async (
  { survey, record }: { survey: ArenaSurvey; record: ArenaRecord },
  tx: DbClient
) => {
  const rootNode = Record.getRootNode(record)
  const nodeDefsUnique = Survey.getNodeDefsRootUnique(survey)
  const nodes = nodeDefsUnique.reduce((nodesAcc, nodeDefUnique) => {
    const nodeUnique = Record.getNodeChildByDefUuid(rootNode, NodeDef.getUuid(nodeDefUnique))(record)
    if (nodeUnique) {
      nodesAcc.push(nodeUnique)
    }
    return nodesAcc
  }, [])
  if (nodes.length === 0) return {}

  const unique = await DataViewRepository.isRecordUniqueByUniqueNodes({ survey, record }, tx)
  return createNodesRecordUniqueValidation({
    nodes,
    unique,
    errorKey: Validation.messageKeys.record.uniqueAttributeDuplicate,
  })
}

export const validateRecordUniqueNodes = async (
  { survey, record }: { survey: ArenaSurvey; record: ArenaRecord },
  tx: DbClient
) => {
  const keysValidation = await validateRecordKeysUniqueness({ survey, record }, tx)
  const uniqueNodesValidation = await validateRecordUniqueNodesUniqueness({ survey, record }, tx)
  return { ...keysValidation, ...uniqueNodesValidation }
}

// Returns an indexed object with recordUuid as key and validation as value
export const validateRecordsUniqueness = async (
  {
    survey,
    cycle,
    nodeDefsUnique,
    nodesUnique,
    recordUuidsExcluded,
    errorKey,
  }: {
    survey: ArenaSurvey
    cycle: string
    nodeDefsUnique: ArenaAnyNodeDef[]
    nodesUnique: ArenaRecordNode[]
    recordUuidsExcluded: ArenaUuid[]
    errorKey: string
  },
  tx: DbClient
): Promise<{ [recordUuid: ArenaUuid]: ArenaValidation }> => {
  const recordsCountRows = await DataViewRepository.fetchRecordsCountByRootNodesValue(
    { survey, cycle, nodeDefs: nodeDefsUnique, nodes: nodesUnique, recordUuidsExcluded },
    tx
  )
  if (A.isEmpty(recordsCountRows)) return {}

  const result: { [recordUuid: ArenaUuid]: ArenaValidation } = {}
  for (const { recordUuid, count, nodesKeyUuids } of recordsCountRows) {
    const unique = Number(count) === 1
    const validationNodesKeyFields = {}
    for (const nodeKeyUuid of nodesKeyUuids) {
      validationNodesKeyFields[nodeKeyUuid] = RecordValidation.newValidationRecordDuplicate({ unique, errorKey })
    }
    result[recordUuid] = Validation.newInstance(unique, validationNodesKeyFields)
  }
  return result
}
