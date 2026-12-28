import { type ArenaAnyNodeDef, type ArenaChain, type ArenaSurvey, ArenaUuid, Objects } from '@openforis/arena-core'

import * as Chain from '@common/analysis/chain'
import { ChainSamplingDesign } from '@common/analysis/chainSamplingDesign'
import { ChainStatisticalAnalysis } from '@common/analysis/chainStatisticalAnalysis'
import { ArrayUtils } from '@core/arrayUtils'
import * as Category from '@core/survey/category'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import SystemError from '@core/systemError'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as ChainManager from '../manager'

const getCycleLabel = (cycleKey: string) => `${Number(cycleKey) + 1}`

const generateSurveySummary = ({ survey, lang }: { survey: ArenaSurvey; lang: string }) => ({
  surveyName: Survey.getName(survey),
  surveyLabel: Survey.getLabel(survey, lang),
  surveyDescription: Survey.getDescription(lang, '')(survey),
})

const getCategoryNameByUuid = ({ survey, categoryUuid }: { survey: ArenaSurvey; categoryUuid: ArenaUuid }) => {
  const category = Survey.getCategoryByUuid(categoryUuid)(survey)
  return Category.getName(category)
}

const generateResultVariableSummary = ({
  survey,
  analysisNodeDef,
  lang,
}: {
  survey: ArenaSurvey
  analysisNodeDef: ArenaAnyNodeDef
  lang: string
}) => {
  const categoryName = NodeDef.isCode(analysisNodeDef)
    ? getCategoryNameByUuid({ survey, categoryUuid: NodeDef.getCategoryUuid(analysisNodeDef) })
    : ''
  const entity = Survey.getNodeDefParent(analysisNodeDef)(survey)

  const result = {
    name: NodeDef.getName(analysisNodeDef),
    entity: NodeDef.getName(entity),
    entityPath: Survey.getNodeDefPath({ nodeDef: entity, separator: '/' })(survey),
    label: NodeDef.getLabel(analysisNodeDef, lang),
    description: NodeDef.getDescription(lang)(analysisNodeDef),
    unit: NodeDef.getUnit(analysisNodeDef),
    areaBased: Boolean(Survey.getNodeDefAreaBasedEstimate(analysisNodeDef)(survey)),
    type: NodeDef.isCode(analysisNodeDef) ? 'C' : 'Q',
    categoryName,
    active: NodeDef.isActive(analysisNodeDef),
  }
  if (NodeDef.isDecimal(analysisNodeDef)) {
    const decimalDigits = NodeDef.getMaxNumberDecimalDigits(analysisNodeDef)
    result['decimalDigits'] = Objects.isEmpty(decimalDigits) ? '' : String(decimalDigits)
  }
  return result
}

const generateCategoryAttributeAncestorsSummary = ({ survey }: { survey: ArenaSurvey }) => {
  const hierarchicalCategories = Survey.getCategoriesArray(survey).filter(Category.isHierarchical)
  if (hierarchicalCategories.length === 0) {
    return {}
  }
  const hierarchicalCategoriesUuids = new Set(hierarchicalCategories.map(Category.getUuid))

  const codeAttributes2ndLevel = Survey.getNodeDefsArray(survey).filter(
    (nodeDef) =>
      NodeDef.isCode(nodeDef) &&
      hierarchicalCategoriesUuids.has(NodeDef.getCategoryUuid(nodeDef)) &&
      !!NodeDef.getParentCodeDefUuid(nodeDef)
  )

  const categoryAttributeAncestors = codeAttributes2ndLevel.map((nodeDef) => ({
    attribute: NodeDef.getName(nodeDef),
    categoryName: getCategoryNameByUuid({
      survey,
      categoryUuid: NodeDef.getCategoryUuid(nodeDef),
    }),
    categoryLevel: Survey.getNodeDefCategoryLevelIndex(nodeDef)(survey) + 1,
    ancestors: Survey.getNodeDefAncestorCodes(nodeDef)(survey).map(NodeDef.getName),
  }))

  ArrayUtils.sortByProps(['categoryName', 'categoryLevel'])(categoryAttributeAncestors)

  return {
    categoryAttributeAncestors,
  }
}

const generateStatisticalAnalysisSummary = ({ survey, chain }: { survey: ArenaSurvey; chain: ArenaChain }) => {
  const statisticalAnalysis = Chain.getStatisticalAnalysis(chain)
  if (ChainStatisticalAnalysis.isEmpty(statisticalAnalysis)) return {}

  const entity = Survey.getNodeDefByUuid(ChainStatisticalAnalysis.getEntityDefUuid(statisticalAnalysis))(survey)
  const dimensions = Survey.getNodeDefsByUuids(ChainStatisticalAnalysis.getDimensionUuids(statisticalAnalysis))(survey)
  const chainSamplingDesign = Chain.getSamplingDesign(chain)
  const samplingStrategySpecified = !!ChainSamplingDesign.getSamplingStrategy(chainSamplingDesign)

  return {
    analysis: {
      entity: NodeDef.getName(entity),
      dimensions: dimensions.map(NodeDef.getName),
      filter: ChainStatisticalAnalysis.getFilter(statisticalAnalysis),
      reportingMethod: ChainStatisticalAnalysis.getReportingMethod(statisticalAnalysis),
      clusteringVariances: ChainStatisticalAnalysis.isClusteringOnlyVariances(statisticalAnalysis),
      nonResponseBiasCorrection: ChainStatisticalAnalysis.isNonResponseBiasCorrection(statisticalAnalysis),
      ...(samplingStrategySpecified ? { pValue: ChainStatisticalAnalysis.getPValue(statisticalAnalysis) } : {}),
      reportingArea: ChainStatisticalAnalysis.getReportingArea(statisticalAnalysis),
    },
  }
}

const generateChainSummary = async ({
  surveyId,
  chainUuid,
  cycle,
  lang: langParam = null,
}: {
  surveyId: number
  chainUuid: ArenaUuid
  cycle: string
  lang?: string
}) => {
  const chain = await ChainManager.fetchChain({ surveyId, chainUuid })
  if (!chain) {
    throw new SystemError('chainNotFound', { chainUuid })
  }

  const survey = await SurveyManager.fetchSurveyAndNodeDefsAndRefDataBySurveyId({
    surveyId,
    cycle,
    draft: true,
    advanced: true,
  })

  const defaultLang = Survey.getDefaultLanguage(Survey.getSurveyInfo(survey))
  const lang = langParam || defaultLang
  const surveySummary = generateSurveySummary({ survey, lang })

  const getNodeDefByUuid = (uuid) => Survey.getNodeDefByUuid(uuid)(survey)

  const chainSamplingDesign = Chain.getSamplingDesign(chain)
  const baseUnitNodeDef = Survey.getBaseUnitNodeDef({ chain })(survey)
  const baseUnitEntityKeys = baseUnitNodeDef
    ? Survey.getNodeDefAncestorsKeyAttributes(baseUnitNodeDef, true)(survey).map(NodeDef.getName)
    : []
  const samplingStrategyIndex = Object.values(ChainSamplingDesign.samplingStrategies).indexOf(
    ChainSamplingDesign.getSamplingStrategy(chainSamplingDesign)
  )
  const samplingStrategySpecified = samplingStrategyIndex >= 0
  const stratumAttributeDef = getNodeDefByUuid(ChainSamplingDesign.getStratumNodeDefUuid(chainSamplingDesign))
  // const postStratificationAttributeDef = getNodeDefByUuid(
  //   ChainSamplingDesign.getPostStratificationAttributeDefUuid(chainSamplingDesign)
  // )
  const phase2JoinEntityDef = getNodeDefByUuid(ChainSamplingDesign.getPhase2JoinEntityUuid(chainSamplingDesign))
  const phase2JoinAttributeDef = getNodeDefByUuid(ChainSamplingDesign.getPhase2JoinAttribute(chainSamplingDesign))
  const clusteringEntityDef = getNodeDefByUuid(ChainSamplingDesign.getClusteringNodeDefUuid(chainSamplingDesign))
  const analysisNodeDefs = Survey.getAnalysisNodeDefs({
    chain,
    showSamplingNodeDefs: true,
    showInactiveResultVariables: true,
  })(survey)

  const getCodeAttributeSummary = (key, codeAttrDef) => ({
    [key]: NodeDef.getName(codeAttrDef),
    [`${key}Category`]:
      codeAttrDef && NodeDef.isCode(codeAttrDef)
        ? getCategoryNameByUuid({ survey, categoryUuid: NodeDef.getCategoryUuid(codeAttrDef) })
        : '',
    [`${key}CategoryLevel`]:
      codeAttrDef && NodeDef.isCode(codeAttrDef) ? Survey.getNodeDefCategoryLevelIndex(codeAttrDef)(survey) + 1 : '',
  })

  const statisticalAnalysisSummary = generateStatisticalAnalysisSummary({ survey, chain })

  return {
    ...surveySummary,
    label: Chain.getLabel(lang, defaultLang)(chain),
    selectedLanguage: lang,
    selectedCycle: getCycleLabel(cycle),
    samplingDesign: Chain.hasSamplingDesign(chain),
    baseUnit: NodeDef.getName(baseUnitNodeDef),
    baseUnitEntityKeys,
    ...(samplingStrategySpecified ? { samplingStrategy: samplingStrategyIndex + 1 } : {}),
    ...(ChainSamplingDesign.isPhase1CategorySelectionEnabled(chainSamplingDesign)
      ? {
          phase1Category: getCategoryNameByUuid({
            survey,
            categoryUuid: ChainSamplingDesign.getPhase1CategoryUuid(chainSamplingDesign),
          }),
        }
      : {}),
    ...(ChainSamplingDesign.isPhase2JoinEntitySelectionEnabled(chainSamplingDesign)
      ? { phase2JoinEntity: NodeDef.getName(phase2JoinEntityDef) }
      : {}),
    ...(ChainSamplingDesign.isPhase2AsSamplingPointDataSelectionEnabled(chainSamplingDesign)
      ? { phase2AsSamplingPointData: ChainSamplingDesign.isPhase2AsSamplingPointData(chainSamplingDesign) }
      : {}),
    ...(ChainSamplingDesign.isPhase1JoinAttributeSelectionEnabled(chainSamplingDesign)
      ? { phase1JoinAttribute: ChainSamplingDesign.getPhase1JoinAttribute(chainSamplingDesign) ?? '' }
      : {}),
    ...(ChainSamplingDesign.isStratificationEnabled(chainSamplingDesign)
      ? getCodeAttributeSummary('stratumAttribute', stratumAttributeDef)
      : {}),
    ...(ChainSamplingDesign.isPhase2JoinAttributeSelectionEnabled(chainSamplingDesign)
      ? getCodeAttributeSummary('phase2JoinAttribute', phase2JoinAttributeDef)
      : {}),
    ...(ChainSamplingDesign.isPostStratificationEnabled(chainSamplingDesign)
      ? { postStratificationAttribute: '' } // not supoprted in R script yet, keep it blank
      : //  getCodeAttributeSummary('postStratificationAttribute', postStratificationAttributeDef)
        {}),
    areaWeightingMethod: ChainSamplingDesign.isAreaWeightingMethod(chainSamplingDesign),
    clusteringEntity: NodeDef.getName(clusteringEntityDef),

    // statistical analysis
    clusteringVariances: statisticalAnalysisSummary.analysis?.clusteringVariances ?? '',
    nonResponseBiasCorrection: statisticalAnalysisSummary.analysis?.nonResponseBiasCorrection ?? '',
    reportingArea: statisticalAnalysisSummary.analysis?.reportingArea ?? '',

    clusteringEntityKeys: clusteringEntityDef
      ? Survey.getNodeDefAncestorsKeyAttributes(clusteringEntityDef, true)(survey).map(NodeDef.getName)
      : null,

    ...generateCategoryAttributeAncestorsSummary({ survey }),
    resultVariables: analysisNodeDefs.map((analysisNodeDef) =>
      generateResultVariableSummary({ survey, analysisNodeDef, lang })
    ),
  }
}

export const ChainSummaryGenerator = {
  generateChainSummary,
}
