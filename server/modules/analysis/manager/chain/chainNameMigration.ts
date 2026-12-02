import type { ArenaChain } from '@openforis/arena-core'

import * as Chain from '@common/analysis/chain'
import { TableChain } from '@common/model/db'
import * as Survey from '@core/survey/survey'
import * as DB from '@server/db'
import type { DbClient } from '@server/db/db'
import * as SurveyRepository from '@server/modules/survey/repository/surveyRepository'
import * as ChainRepository from '../../repository/chain'

/**
 * Sets a unique name, generated from the label in the survey default language, in every chain without a name.
 */
export const migrateChainNames = async (
  { surveyId }: { surveyId: number },
  client: DbClient = DB.client
): Promise<void> => {
  const chains: ArenaChain[] = await ChainRepository.fetchChains({ surveyId }, client)
  const chainsWithoutName = chains.filter((chain) => !Chain.getName(chain))
  if (chainsWithoutName.length === 0) return

  const surveyInfo = await SurveyRepository.fetchSurveyById({ surveyId, draft: true }, client)
  const defaultLang = Survey.getDefaultLanguage(surveyInfo)

  const existingNames = new Set(chains.map(Chain.getName).filter(Boolean))
  // oldest first: the oldest chain gets the name without the numeric suffix
  const chainsToMigrate = [...chainsWithoutName].reverse()
  for (const chain of chainsToMigrate) {
    const name = Chain.generateUniqueName({ startingName: Chain.getLabel(defaultLang)(chain), existingNames })
    existingNames.add(name)
    /* NOSONAR */ await ChainRepository.updateChain(
      {
        surveyId,
        chainUuid: Chain.getUuid(chain),
        fields: { [TableChain.columnSet.props]: { [Chain.keysProps.name]: name } },
      },
      client
    )
  }
}
