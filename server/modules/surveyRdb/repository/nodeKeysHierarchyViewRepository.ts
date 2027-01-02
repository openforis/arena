import type { ArenaSurvey } from '@openforis/arena-core'

import * as NodeKeys from '@core/record/nodeKeys'
import * as Survey from '@core/survey/survey'
import { db, DbClient } from '@server/db/db'
import * as NodeHierarchyDisaggregatedView from '../schemaRdb/nodeHierarchyDisaggregatedView'
import * as NodeKeysHierarchyView from '../schemaRdb/nodeKeysHierarchyView'
import * as NodeKeysView from '../schemaRdb/nodeKeysView'

import { createNodeHierarchyDisaggregatedViewBySurveyId } from './nodeHierarchyDisaggregatedViewRepository'

// ====== CREATE

const _createNodeKeysHierarchyView = async ({ surveyId }: { surveyId: number }, client: DbClient) => {
  await client.query(`
    CREATE VIEW ${NodeKeysHierarchyView.getNameWithSchema(surveyId)} AS (
      SELECT
        h.${NodeHierarchyDisaggregatedView.columns.nodeId} AS ${NodeKeysHierarchyView.columns.nodeId},
        h.${NodeHierarchyDisaggregatedView.columns.nodeUuid} AS ${NodeKeysHierarchyView.columns.nodeUuid},
        h.${NodeHierarchyDisaggregatedView.columns.nodeDefUuid} AS ${NodeKeysHierarchyView.columns.nodeDefUuid},
        h.${NodeHierarchyDisaggregatedView.columns.recordUuid} AS ${NodeKeysHierarchyView.columns.recordUuid},
        k_s.${NodeKeysView.columns.keys} AS ${NodeKeysHierarchyView.columns.keysSelf},
        jsonb_agg(
          jsonb_build_object(
            '${NodeKeys.keys.nodeDefUuid}', h.${NodeHierarchyDisaggregatedView.columns.nodeDefAncestorUuid}, 
            '${NodeKeys.keys.nodeUuid}', h.${NodeHierarchyDisaggregatedView.columns.nodeAncestorUuid}, 
            '${NodeKeys.keys.nodeId}', h.${NodeHierarchyDisaggregatedView.columns.nodeAncestorId}, 
            '${NodeKeys.keys.recordUuid}', h.${NodeHierarchyDisaggregatedView.columns.recordUuid}, 
            '${NodeKeys.keys.keys}', k_h.${NodeKeysView.columns.keys} 
          ) 
          ORDER BY h.${NodeHierarchyDisaggregatedView.columns.nodeAncestorId} 
        ) AS ${NodeKeysHierarchyView.columns.keysHierarchy}
      FROM
        ${NodeHierarchyDisaggregatedView.getNameWithSchema(surveyId)} h
        -- Join to get keys for every ancestor
      LEFT OUTER JOIN
        ${NodeKeysView.getNameWithSchema(surveyId)} k_h
      ON
        k_h.${NodeKeysView.columns.nodeUuid} = h.${NodeHierarchyDisaggregatedView.columns.nodeAncestorUuid}
        -- Join to get keys for itself if it's an entity
      LEFT OUTER JOIN
        ${NodeKeysView.getNameWithSchema(surveyId)} k_s
      ON
        k_s.${NodeKeysView.columns.nodeUuid} = h.${NodeHierarchyDisaggregatedView.columns.nodeUuid}
      GROUP BY
        1,2,3,4,5
    )`)
}

export const createNodeKeysHierarchyView = async (survey: ArenaSurvey, client: DbClient = db) =>
  _createNodeKeysHierarchyView({ surveyId: Survey.getId(survey) }, client)

/**
 * Creates the node hierarchy views when the RDB has the node keys view but not them: they read the node table, so
 * they are dropped when a survey schema migration rebuilds it.
 */
export const createNodeHierarchyViewsIfMissing = async ({ surveyId }: { surveyId: number }, client: DbClient = db) => {
  const { keysViewExists, hierarchyViewExists, keysHierarchyViewExists } = await client.one(
    `SELECT
      to_regclass($1) IS NOT NULL AS "keysViewExists",
      to_regclass($2) IS NOT NULL AS "hierarchyViewExists",
      to_regclass($3) IS NOT NULL AS "keysHierarchyViewExists"`,
    [
      NodeKeysView.getNameWithSchema(surveyId),
      NodeHierarchyDisaggregatedView.getNameWithSchema(surveyId),
      NodeKeysHierarchyView.getNameWithSchema(surveyId),
    ]
  )
  if (!keysViewExists) return
  if (!hierarchyViewExists) {
    await createNodeHierarchyDisaggregatedViewBySurveyId({ surveyId }, client)
  }
  if (!keysHierarchyViewExists) {
    await _createNodeKeysHierarchyView({ surveyId }, client)
  }
}
