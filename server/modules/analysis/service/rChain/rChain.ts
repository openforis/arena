import type { ArenaAnyNodeDef, ArenaChain, ArenaNodeDefEntity, ArenaSurvey } from '@openforis/arena-core'

import * as Chain from '@common/analysis/chain'
import { SamplingNodeDefs } from '@common/analysis/samplingNodeDefs'
import * as ObjectUtils from '@core/objectUtils'
import * as ProcessUtils from '@core/processUtils'
import * as StringUtils from '@core/stringUtils'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as CategoryManager from '@server/modules/category/manager/categoryManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as SurveyRdbManager from '@server/modules/surveyRdb/manager/surveyRdbManager'
import * as TaxonomyService from '@server/modules/taxonomy/service/taxonomyService'
import * as FileUtils from '@server/utils/file/fileUtils'
import * as AnalysisManager from '../../manager'

import { getChainDirPath } from './rChainDir'
import RFile, { padStart } from './rFile'
import { FileChainSummaryJson } from './rFile/fileChainSummaryJson'
import {
  ListCategories,
  ListTaxonomies,
  RFileCalculateResults,
  RFileClose,
  RFileInit,
  RFileLogin,
  RFilePersistResults,
  RFilePersistUserScripts,
  RFileReadData,
  RFileStatisticalAnalysis,
} from './rFile/system'
import { RFileCommon, RFileCommonEnd } from './rFile/user'
import { dfVar, NA, setVar } from './rFunctions'

const FILE_R_PROFILE = FileUtils.join(__dirname, 'rFile', '.Rprofile')
const FILE_R_STUDIO_PROJECT = FileUtils.join(__dirname, 'rFile', 'r_studio_project.Rproj')

class RChain {
  static readonly dirNames = { user: 'user', system: 'system', sampling: 'sampling' }
  _analysisNodeDefs: ArenaAnyNodeDef[]
  _chain: ArenaChain
  _chainUuid: string
  _cycle: string
  _dir: string
  _dirNames: { user: string; system: string; sampling: string }
  _dirResults: string
  _dirSampling: string
  _dirSystem: string
  _dirUser: string
  _entities: ArenaNodeDefEntity[]
  _entitiesWithActiveQuantitativeVariables: ArenaNodeDefEntity[]
  _fileArena: string | null
  _fileCalculateResults: RFile | null
  _fileChainSummaryJsonPath: string | null
  _fileClose: RFile | null
  _fileCommon: RFile | null
  _fileCommonEnd: RFile | null
  _fileInit: RFile | null
  _fileLogin: RFile | null
  _filePersistResults: RFile | null
  _filePersistUserScripts: RFile | null
  _fileRProfile: string | null
  _fileRStudioProject: string | null
  _fileReadData: RFile | null
  _fileStatisticalAnalysis: RFile | null
  _listCategories: ListCategories | null
  _listTaxonomies: ListTaxonomies | null
  _serverUrl: string
  _survey: ArenaSurvey
  _surveyId: number
  _token: string

  constructor({ surveyId, cycle, chainUuid, serverUrl, token }) {
    this._surveyId = surveyId
    this._survey = null
    this._cycle = cycle
    this._chainUuid = chainUuid
    this._chain = null
    this._serverUrl = serverUrl
    this._token = token

    this._dirNames = RChain.dirNames
    this._dir = null
    this._dirUser = null
    this._dirSampling = null
    this._dirSystem = null
    this._dirResults = null

    // Root files
    this._fileArena = null
    this._fileRStudioProject = null
    this._fileChainSummaryJsonPath = null
    // System files
    this._fileInit = null
    this._fileLogin = null
    this._fileReadData = null
    this._fileCalculateResults = null
    this._filePersistResults = null
    this._filePersistUserScripts = null
    this._fileStatisticalAnalysis = null
    this._fileCommonEnd = null
    this._fileClose = null
    // User files
    this._fileCommon = null

    // Categories
    this._listCategories = null

    // Taxonomies
    this._listTaxonomies = null

    this._entities = []
    this._analysisNodeDefs = []
    this._entitiesWithActiveQuantitativeVariables = []
  }

  get surveyId() {
    return this._surveyId
  }

  get survey() {
    return this._survey
  }

  get chainUuid() {
    return this._chainUuid
  }

  get chain() {
    return this._chain
  }

  get serverUrl() {
    let url = this._serverUrl
    if (url.startsWith('http://') && !url.startsWith('http://localhost')) {
      url = url.replace('http://', 'https://')
    }
    url = StringUtils.appendIfMissing('/')(url)
    return url
  }

  get token() {
    return this._token
  }

  get cycle() {
    return this._cycle
  }

  get dirNames() {
    return this._dirNames
  }

  get dir() {
    return this._dir
  }

  get dirSystem() {
    return this._dirSystem
  }

  get dirUser() {
    return this._dirUser
  }

  get dirSampling() {
    return this._dirSampling
  }

  get dirResults() {
    return this._dirResults
  }

  get fileArena() {
    return this._fileArena
  }

  get fileChainSummaryJsonPath() {
    return this._fileChainSummaryJsonPath
  }

  get listCategories() {
    return this._listCategories
  }

  get listTaxonomies() {
    return this._listTaxonomies
  }

  get entities() {
    return this._entities
  }

  get entitiesWithActiveQuantitativeVariables() {
    return this._entitiesWithActiveQuantitativeVariables
  }

  get analysisNodeDefs() {
    return this._analysisNodeDefs
  }

  async _initEntities() {
    const { chain, cycle, survey } = this

    const allAnalysisEntities = Survey.getAnalysisEntities({ chain })(survey)
    const entityDefs = cycle ? allAnalysisEntities.filter(NodeDef.isInCycle(cycle)) : allAnalysisEntities

    this._entities = Chain.isIncludeEntitiesWithoutData(chain)
      ? entityDefs
      : await SurveyRdbManager.filterEntitiesWithData({ survey, cycle, entityDefs })
  }

  async _initSurveyAndChain() {
    this._survey = await SurveyManager.fetchSurveyAndNodeDefsBySurveyId({
      surveyId: this.surveyId,
      cycle: this.cycle,
      advanced: true,
      draft: true,
    })
    this._survey = Survey.initAndAssocNodeDefsIndex(this._survey)

    const categories = await CategoryManager.fetchCategoriesAndLevelsBySurveyId({ surveyId: this.surveyId })
    const taxonomies = await TaxonomyService.fetchTaxonomiesBySurveyId({ surveyId: this.surveyId })

    this._survey = Survey.assocCategories(categories)(this.survey)
    this._survey = Survey.assocTaxonomies(ObjectUtils.toUuidIndexedObj(taxonomies))(this.survey)
    this._chain = await AnalysisManager.fetchChain({
      surveyId: this.surveyId,
      chainUuid: this.chainUuid,
      includeScript: true,
    })
    this._listCategories = new ListCategories(this)
    this._listTaxonomies = new ListTaxonomies(this)
    await this._initEntities()
  }

  async _initDirs() {
    // Init dirs
    const surveyInfo = Survey.getSurveyInfo(this.survey)
    const surveyName = Survey.getName(surveyInfo)
    const chainLabel = Chain.getLabel(Survey.getDefaultLanguage(surveyInfo))(this.chain)
    this._dir = getChainDirPath({
      outputDir: ProcessUtils.ENV.analysisOutputDir,
      surveyName,
      chainName: Chain.getName(this.chain),
      chainLabel,
      chainUuid: Chain.getUuid(this.chain),
    })
    await FileUtils.rmdir(this._dir)
    await FileUtils.mkdir(this._dir)

    this._dirSystem = FileUtils.join(this._dir, this.dirNames.system)
    this._dirUser = FileUtils.join(this._dir, this.dirNames.user)
    this._dirSampling = FileUtils.join(this._dir, this.dirNames.sampling)
    this._dirResults = FileUtils.join(this.dirNames.system, 'results')
    await Promise.all([
      FileUtils.mkdir(this._dirSystem),
      FileUtils.mkdir(this._dirUser),
      FileUtils.mkdir(this._dirSampling),
    ])
  }

  async _initFiles() {
    // Init root files
    this._fileArena = FileUtils.join(this._dir, 'arena.R')
    this._fileRProfile = FileUtils.join(this._dir, '.Rprofile')
    this._fileRStudioProject = FileUtils.join(this._dir, 'r_studio_project.Rproj')
    this._fileChainSummaryJsonPath = await FileChainSummaryJson.initFile({
      dir: this.dir,
      surveyId: this.surveyId,
      chainUuid: this.chainUuid,
      cycle: this.cycle,
    })

    await Promise.all([
      FileUtils.appendFile(this._fileArena),
      FileUtils.copyFile(FILE_R_PROFILE, this._fileRProfile),
      FileUtils.copyFile(FILE_R_STUDIO_PROJECT, this._fileRStudioProject),
    ])

    // Init system files
    this._fileInit = await new RFileInit(this).init()
    this._fileLogin = await new RFileLogin(this).init()
    this._fileReadData = await new RFileReadData(this).init()

    // Init user files
    this._fileCommon = await new RFileCommon(this).init()
  }

  async _initNodeDefFile({ nodeDef, index, path }) {
    const parentEntity = Survey.getNodeDefByUuid(NodeDef.getParentUuid(nodeDef))(this.survey)
    const entityName = NodeDef.getName(parentEntity)
    const attributeName = NodeDef.getName(nodeDef)
    const fileIndex = padStart(
      Number((index || index === 0) && !Number.isNaN(index) ? index : NodeDef.getChainIndex(nodeDef)) + 1
    )

    let prefix = `-${entityName}`
    let attributeNameInFile = attributeName
    if (NodeDef.isBaseUnit(nodeDef)) {
      prefix = '-base-unit'
    }

    if (NodeDef.isSampling(nodeDef) && !NodeDef.isAreaBasedEstimatedOf(nodeDef) && !NodeDef.isBaseUnit(nodeDef)) {
      prefix = ''
      attributeNameInFile = attributeNameInFile.replace(`${entityName}_`, `${entityName}-`)
    }

    const fileName = `${fileIndex}${prefix}-${attributeNameInFile}`

    const rFile = new RFile(this, path, fileName)

    await rFile.init()

    const script = NodeDef.getPropOrDraftAdvanced(NodeDef.keysPropsAdvanced.script)(nodeDef)

    const content = StringUtils.isBlank(script) ? setVar(dfVar(entityName, attributeName), NA) : script

    await rFile.appendContent(content)
  }

  async _initAnalysisNodeDefsFiles() {
    const { chain, survey, entities } = this

    this._analysisNodeDefs = Survey.getAnalysisNodeDefs({ chain })(survey).filter((nodeDef) =>
      // get only analysis node defs in entities with data
      entities.find((entityDef) => NodeDef.getParentUuid(nodeDef) === NodeDef.getUuid(entityDef))
    )

    const baseUnitNodeDef = Survey.getBaseUnitNodeDef({ chain })(survey)

    this._entitiesWithActiveQuantitativeVariables = entities.filter(
      (entityDef) =>
        // always include base unit entity
        NodeDef.isEqual(entityDef)(baseUnitNodeDef) ||
        this._analysisNodeDefs.some(
          (analysisNodeDef) =>
            NodeDef.isActive(analysisNodeDef) &&
            !NodeDef.isSampling(analysisNodeDef) &&
            NodeDef.getParentUuid(analysisNodeDef) === NodeDef.getUuid(entityDef)
        )
    )

    if (this._analysisNodeDefs.length > 0) {
      const samplingPath = this.dirSampling
      await FileUtils.mkdir(samplingPath)

      const samplingDefs = SamplingNodeDefs.getSamplingDefsInEntities({
        survey,
        chain,
        entities: this.entitiesWithActiveQuantitativeVariables,
        analysisNodeDefs: this.analysisNodeDefs,
      })

      for (let index = 0; index < samplingDefs.length; index++) {
        const nodeDef = samplingDefs[index]
        await this._initNodeDefFile({ nodeDef, index: index - 1, path: samplingPath }) // NOSONAR
      }

      const entityPath = this.dirUser
      await FileUtils.mkdir(entityPath)

      const nonSamplingDefs = this._analysisNodeDefs.filter((_nodeDef) => !NodeDef.isSampling(_nodeDef))
      for (let index = 0; index < nonSamplingDefs.length; index++) {
        const nodeDef = nonSamplingDefs[index]
        await this._initNodeDefFile({ nodeDef, index, path: entityPath }) // NOSONAR
        const areaBasedEstimated = Survey.getNodeDefAreaBasedEstimate(nodeDef)(this.survey)

        // at this moment we dont like to have the areaBasedEstimated files
        const DO_WE_LIKE_THE_AREA_BASED_ESTIMATED_FILES = false
        if (areaBasedEstimated && DO_WE_LIKE_THE_AREA_BASED_ESTIMATED_FILES) {
          /* NOSONAR */ await this._initNodeDefFile({
            nodeDef: areaBasedEstimated,
            path: entityPath,
            index,
          })
        }
      }
    }
  }

  async _initFilesClosing() {
    const resultsBackFromRStudio = Chain.isResultsBackFromRStudio(this.chain)

    this._fileCalculateResults = await new RFileCalculateResults(this).init()
    this._filePersistResults = await new RFilePersistResults(this).init(!resultsBackFromRStudio)
    this._fileStatisticalAnalysis = await new RFileStatisticalAnalysis(this).init()
    this._fileCommonEnd = await new RFileCommonEnd(this).init()
    this._filePersistUserScripts = await new RFilePersistUserScripts(this).init()
    this._fileClose = await new RFileClose(this).init() // Check if we should remove this
  }

  async init() {
    await this._initSurveyAndChain()
    await this._initDirs()
    await this._initFiles()
    await this._initAnalysisNodeDefsFiles()
    await this._initFilesClosing()

    return this
  }
}

export default RChain
