import type { ArenaChain, ArenaUuid } from '@openforis/arena-core'

import * as Chain from '@common/analysis/chain'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import { uuidv4 } from '@core/uuid'
import * as Validation from '@core/validation/validation'
import * as AnalysisManager from '@server/modules/analysis/manager'
import * as ChainRepository from '@server/modules/analysis/repository/chain'
import * as AnalysisService from '@server/modules/analysis/service'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

const { nodeDefType } = NodeDef

const insertChainWithoutName = async ({ surveyId, label }: { surveyId: number; label: string }) => {
  const uuid = uuidv4()
  await ChainRepository.insertChain({
    surveyId,
    chain: { uuid, props: { labels: { en: label } } } as unknown as ArenaChain,
  })
  return uuid
}

const fetchChainName = async ({ surveyId, chainUuid }: { surveyId: number; chainUuid: ArenaUuid }) =>
  Chain.getName(await ChainRepository.fetchChain({ surveyId, chainUuid }))

const buildSurvey = (rootName: string) =>
  SB.survey(getContextUser(), SB.entity(rootName, SB.attribute(`${rootName}_id`, nodeDefType.integer).key()))

describe('Chain name', () => {
  let sourceSurvey
  let targetSurvey

  beforeAll(async () => {
    sourceSurvey = await buildSurvey('cluster_chain_name_src').buildAndStore()
    targetSurvey = await buildSurvey('cluster_chain_name_tgt').buildAndStore()
  })

  afterAll(async () => {
    if (sourceSurvey) await SurveyManager.deleteSurvey(Survey.getId(sourceSurvey))
    if (targetSurvey) await SurveyManager.deleteSurvey(Survey.getId(targetSurvey))
  })

  test('migration generates unique names from the labels of the chains without a name', async () => {
    const surveyId = Survey.getId(sourceSurvey)
    const volumeUuid = await insertChainWithoutName({ surveyId, label: 'Volume' })
    const volumeAgainUuid = await insertChainWithoutName({ surveyId, label: 'Volume!' })
    const noLabelUuid = await insertChainWithoutName({ surveyId, label: '' })

    await AnalysisManager.migrateChainNames({ surveyId })

    const names = await Promise.all(
      [volumeUuid, volumeAgainUuid, noLabelUuid].map((chainUuid) => fetchChainName({ surveyId, chainUuid }))
    )
    expect(new Set(names.slice(0, 2))).toEqual(new Set(['volume', 'volume_1']))
    expect(names[2]).toBe('chain')

    // idempotent: names are not changed by a second run
    await AnalysisManager.migrateChainNames({ surveyId })
    const namesAfterSecondRun = await Promise.all(
      [volumeUuid, volumeAgainUuid, noLabelUuid].map((chainUuid) => fetchChainName({ surveyId, chainUuid }))
    )
    expect(namesAfterSecondRun).toEqual(names)
  })

  test('a chain is created with the given name, unique in the survey', async () => {
    const user = getContextUser()
    const surveyId = Survey.getId(targetSurvey)

    const chain = await AnalysisManager.create({ user, surveyId, name: 'volume' })
    expect(Chain.getName(chain)).toBe('volume')
    expect(Validation.isValid(Validation.getFieldValidation(Chain.keysProps.name)(Chain.getValidation(chain)))).toBe(
      true
    )

    await expect(AnalysisManager.create({ user, surveyId, name: 'volume' })).rejects.toThrow()
  })

  test('a chain cannot be renamed with the name of another chain', async () => {
    const user = getContextUser()
    const surveyId = Survey.getId(targetSurvey)

    const chain = await AnalysisManager.create({ user, surveyId, name: 'biomass' })

    await expect(AnalysisService.update({ user, surveyId, chain: Chain.assocName('volume')(chain) })).rejects.toThrow()

    const chainUpdated = await AnalysisService.update({ user, surveyId, chain: Chain.assocName('biomass_2')(chain) })
    expect(Chain.getName(chainUpdated)).toBe('biomass_2')
  })

  test('a cloned chain gets a suffix when its name is used in the target survey', async () => {
    const user = getContextUser()
    const sourceSurveyId = Survey.getId(sourceSurvey)
    const sourceChains = await ChainRepository.fetchChains({ surveyId: sourceSurveyId })
    const sourceChain = sourceChains.find((chain) => Chain.getName(chain) === 'volume')

    const clonedChain = await AnalysisManager.cloneChainFromSurvey({
      user,
      surveyId: Survey.getId(targetSurvey),
      sourceSurveyId,
      sourceChainUuid: Chain.getUuid(sourceChain),
    })

    expect(Chain.getName(clonedChain)).toBe('volume_1')
  })
})
