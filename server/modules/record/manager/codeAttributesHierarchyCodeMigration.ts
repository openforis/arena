import type { ArenaUuid } from '@openforis/arena-core'

import { Schemata } from '@common/model/db'
import * as NodeDef from '@core/survey/nodeDef'
import { db, type DbClient } from '@server/db/db'
import * as NodeRepository from '../repository/nodeRepository'

type DependentCodeDef = { uuid: ArenaUuid; parentCodeDefUuid: ArenaUuid }

const fetchDependentCodeDefs = ({ surveyId }: { surveyId: number }, client: DbClient): Promise<DependentCodeDef[]> =>
  client.map(
    `SELECT uuid, props ->> '${NodeDef.propKeys.parentCodeDefUuid}' AS parent_code_def_uuid
    FROM ${Schemata.getSchemaSurvey(surveyId)}.node_def
    WHERE type = '${NodeDef.nodeDefType.code}' AND props ->> '${NodeDef.propKeys.parentCodeDefUuid}' IS NOT NULL`,
    [],
    (row) => ({ uuid: row.uuid, parentCodeDefUuid: row.parent_code_def_uuid })
  )

// parents first: every def is processed after its parent code def (an invalid cycle doesn't loop)
const sortParentsFirst = (defs: DependentCodeDef[]): DependentCodeDef[] => {
  const defByUuid = new Map(defs.map((def) => [def.uuid, def]))
  const sorted: DependentCodeDef[] = []
  const visited = new Set<string>()
  const visit = (def: DependentCodeDef, visiting: Set<string>) => {
    if (visited.has(def.uuid) || visiting.has(def.uuid)) return
    visiting.add(def.uuid)
    const parentDef = defByUuid.get(def.parentCodeDefUuid)
    if (parentDef) visit(parentDef, visiting)
    visited.add(def.uuid)
    sorted.push(def)
  }
  for (const def of defs) {
    visit(def, new Set())
  }
  return sorted
}

/**
 * Recomputes the broken meta.hCode (ancestor code attribute node uuids) of the dependent code attributes:
 * the Collect import stored category item uuids or codes in it.
 */
export const migrateCodeAttributesHierarchyCode = async (
  { surveyId }: { surveyId: number },
  client: DbClient = db
): Promise<void> => {
  const defs = await fetchDependentCodeDefs({ surveyId }, client)
  const dependentDefUuids = new Set(defs.map((def) => def.uuid))
  for (const { uuid: nodeDefUuid, parentCodeDefUuid } of sortParentsFirst(defs)) {
    // sequential: a def reads the hCode of its parent code attributes, fixed before it
    /* NOSONAR */ await NodeRepository.updateCodeAttributesHierarchyCode(
      { surveyId, nodeDefUuid, parentCodeDefUuid, parentCodeDefHasParent: dependentDefUuids.has(parentCodeDefUuid) },
      client
    )
  }
}
