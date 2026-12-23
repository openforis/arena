import type { ArenaChain, ArenaUser, ArenaUuid } from '@openforis/arena-core'
import { DB } from '@openforis/arena-server'

import * as ActivityLog from '@common/activityLog/activityLog'
import * as Chain from '@common/analysis/chain'
import * as ChainValidator from '@common/analysis/chainValidator'
import { TableChain } from '@common/model/db'
import * as Survey from '@core/survey/survey'
import type { DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'
import * as ActivityLogRepository from '@server/modules/activityLog/repository/activityLogRepository'
import * as ChainManager from '@server/modules/analysis/manager/chain'
import * as ChainRepository from '@server/modules/analysis/repository/chain'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import { markSurveyDraft } from '@server/modules/survey/repository/surveyRepository'

export const validate = async (
  { surveyId, chainUuid, chain: chainParam = null }: { surveyId: number; chainUuid: ArenaUuid; chain?: ArenaChain },
  client: DbClient = DB
) => {
  const chain = chainParam ?? (await ChainManager.fetchChain({ surveyId, chainUuid }, client))
  const survey = await SurveyManager.fetchSurveyAndNodeDefsBySurveyId({ surveyId, draft: true, advanced: true }, client)
  const chains = await ChainManager.fetchChains({ surveyId }, client)
  const defaultLang = Survey.getDefaultLanguage(Survey.getSurveyInfo(survey))
  const validation = await ChainValidator.validateChain({ chain, chains, defaultLang, survey })
  await ChainManager.updateChainValidation({ surveyId, chainUuid: chain.uuid, validation }, client)
  return Chain.assocValidation(validation)(chain)
}

export const update = ({ user, surveyId, chain }: { user: ArenaUser; surveyId: number; chain: ArenaChain }) => {
  const chainUuid = Chain.getUuid(chain)

  return DB.tx(async (t) => {
    const chainDb = await ChainRepository.fetchChain({ surveyId, chainUuid }, t)
    const propsToUpdate = Chain.getPropsDiff(chain)(chainDb)

    if (Chain.keysProps.name in propsToUpdate) {
      const chains = await ChainRepository.fetchChains({ surveyId }, t)
      ChainManager.checkChainNameNotDuplicate({ chain, chains })
    }

    // activity log for each updated prop
    // (updates are collected as functions and run at the end, one at a time: they share the same transaction)
    const updates = Object.entries(propsToUpdate).map(([key, value]) => () => {
      const content = { [ActivityLog.keysContent.uuid]: chainUuid, key, value }
      const type = ActivityLog.type.chainPropUpdate
      return ActivityLogRepository.insert(user, surveyId, type, content, false, t)
    })

    const chainWithValidation = await validate({ surveyId, chainUuid, chain }, t)

    // chain props
    const fields = { [TableChain.columnSet.props]: propsToUpdate }
    const params = { surveyId, chainUuid, dateModified: true, fields }
    updates.push(() => ChainRepository.updateChain(params, t))

    if (Chain.checkChangeRequiresSurveyPublish({ chainPrev: chainDb, chainNext: chainWithValidation })) {
      // mark survey draft
      updates.push(() => markSurveyDraft(surveyId, t))
    }

    await DbUtils.runQueries(t, updates)

    return chainWithValidation
  })
}
