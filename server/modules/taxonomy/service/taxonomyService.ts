import type { Response as ExpressResponse } from 'express'
import type { Writable } from 'node:stream'

import type { ArenaUser, ArenaUuid } from '@openforis/arena-core'
import { Authorizer } from '@openforis/arena-core'

import { ExportFileNameGenerator } from '@common/dataExport/exportFileNameGenerator'
import { DataImportTemplateTypes } from '@core/dataImport'
import type { DataImportTemplateType } from '@core/dataImport/dataImportTemplateTypes'
import { FileFormats } from '@core/fileFormats'
import * as NumberUtils from '@core/numberUtils'
import * as ItemImage from '@core/survey/itemImage'
import * as Survey from '@core/survey/survey'
import * as Taxonomy from '@core/survey/taxonomy'
import * as User from '@core/user/user'
import * as DbUtils from '@server/db/dbUtils'
import * as JobManager from '@server/job/jobManager'
import * as ItemImagesImportTemplate from '@server/modules/survey/manager/itemImagesImportTemplate'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as FlatDataWriter from '@server/utils/file/flatDataWriter'
import * as Response from '@server/utils/response'
import UnauthorizedError from '@server/utils/unauthorizedError'
import * as TaxonEditManager from '../manager/taxonEditManager'
import { TaxonomyImportTemplateGenerator } from '../manager/taxonomyImportTemplateGenerator'
import * as TaxonomyManager from '../manager/taxonomyManager'

import TaxonomyImportJob from './taxonomyImportJob'

export const {
  // Create
  insertTaxonomy,

  // Read
  fetchTaxonomyByUuid,
  fetchTaxonomiesBySurveyId,
  countTaxonomiesBySurveyId,
  countTaxaBySurveyId,
  countTaxaByTaxonomyUuid,
  countTaxa,
  findTaxaByCode,
  findTaxaByScientificName,
  findTaxaByCodeOrScientificName,
  findTaxaByVernacularName,
  fetchTaxaWithVernacularNames,
  fetchTaxonByUuid,
  fetchTaxonVernacularNameByUuid,

  // Update
  updateTaxonomyProp,
  updateTaxonomyExtraPropDef,
  // Delete

  deleteTaxonomy,
} = TaxonomyManager

export const {
  insertTaxon,
  updateTaxon,
  moveTaxon,
  sortTaxa,
  deleteTaxon,
  updateVernacularLanguageCodes,
  countVernacularNamesByLang,
} = TaxonEditManager

/**
 * Validates that the given value is a positive integer survey id.
 * @param {!object} params - Parameters object.
 * @param {number|string} params.surveyId - The value to validate.
 * @param {!string} params.paramName - The name of the parameter, used in the error message.
 * @returns {number} The survey id, converted to a number.
 * @throws {Error} If the value is not a positive integer.
 */
const _validateSurveyId = ({ surveyId, paramName }: { surveyId: number; paramName: string }) => {
  if (!NumberUtils.isInteger(surveyId) || Number(surveyId) <= 0) {
    throw new Error(`${paramName} must be a positive integer`)
  }
  return Number(surveyId)
}

/**
 * Clones a taxonomy from another survey into the given survey, after validating the survey ids
 * and checking that the user is allowed to view the source survey.
 * @param {!object} params - Parameters object.
 * @param {!object} params.user - The user performing this operation.
 * @param {!number} params.sourceSurveyId - The id of the survey the taxonomy is cloned from.
 * @param {!string} params.sourceTaxonomyUuid - The uuid of the taxonomy to clone.
 * @param {!number} params.targetSurveyId - The id of the survey the taxonomy is cloned into.
 * @returns {Promise<Taxonomy>} The cloned taxonomy.
 * @throws {UnauthorizedError} If the user is not allowed to view the source survey.
 */
export const cloneTaxonomyFromSurvey = async ({
  user,
  sourceSurveyId,
  sourceTaxonomyUuid,
  targetSurveyId,
}: {
  user: ArenaUser
  sourceSurveyId: number
  sourceTaxonomyUuid: ArenaUuid
  targetSurveyId: number
}) => {
  const sourceSurveyIdValidated = _validateSurveyId({ surveyId: sourceSurveyId, paramName: 'sourceSurveyId' })
  const targetSurveyIdValidated = _validateSurveyId({ surveyId: targetSurveyId, paramName: 'targetSurveyId' })

  const sourceSurvey = await SurveyManager.fetchSurveyById({ surveyId: sourceSurveyIdValidated })
  const sourceSurveyInfo = Survey.getSurveyInfo(sourceSurvey)
  if (!Authorizer.canViewSurvey(user, sourceSurveyInfo)) {
    throw new UnauthorizedError(User.getName(user))
  }

  return TaxonomyManager.cloneTaxonomyFromSurvey({
    user,
    sourceSurveyId: sourceSurveyIdValidated,
    sourceTaxonomyUuid,
    targetSurveyId: targetSurveyIdValidated,
  })
}

export const exportTaxa = async ({
  surveyId,
  taxonomyUuid,
  outputStream,
  fileFormat,
  draft = false,
}: {
  surveyId: number
  taxonomyUuid: ArenaUuid
  outputStream: Writable
  fileFormat: string
  draft?: boolean
}) => {
  const { taxonomy, taxaStream: taxaQueryStream } = await TaxonomyManager.fetchTaxaWithVernacularNamesStream(
    surveyId,
    taxonomyUuid,
    draft
  )
  const vernacularLangCodes = Taxonomy.getVernacularLanguageCodes(taxonomy)
  const extraPropKeys = Taxonomy.getExtraPropKeys(taxonomy)

  const fields = ['code', 'family', 'genus', 'scientific_name', ...vernacularLangCodes, ...extraPropKeys]

  await DbUtils.stream({
    queryStream: taxaQueryStream,
    processor: (dbStream) =>
      FlatDataWriter.writeItemsStreamToStream({ stream: dbStream, outputStream, fields, fileFormat }),
  })
}

export const exportTaxaImportTemplate = async ({
  surveyId,
  taxonomyUuid,
  draft,
  res,
  fileFormat,
  templateType,
  withImages = false,
}: {
  surveyId: number
  taxonomyUuid: ArenaUuid
  draft: boolean
  res: ExpressResponse
  fileFormat: string
  templateType: DataImportTemplateType
  withImages?: boolean
}) => {
  const [survey, taxonomy] = await Promise.all([
    SurveyManager.fetchSurveyById({ surveyId, draft }),
    TaxonomyManager.fetchTaxonomyByUuid(surveyId, taxonomyUuid, draft),
  ])
  const templateData = TaxonomyImportTemplateGenerator.generateTemplate({ taxonomy, templateType })
  const generic = templateType === DataImportTemplateTypes.generic
  const fileType = `TaxonomyImport${generic ? 'Generic' : ''}`
  const itemName = Taxonomy.getName(taxonomy)
  if (withImages) {
    const { rows, imageFiles } = ItemImagesImportTemplate.addImageColumns({
      rows: templateData,
      count: generic ? ItemImage.maxCountDefault : ItemImage.getMaxCount(taxonomy),
      langs: Survey.getLanguages(Survey.getSurveyInfo(survey)) as string[],
      examples: ItemImagesImportTemplate.exampleImages.taxa,
      getRowName: (row) => row.code as string,
    })
    const tableFileName = ExportFileNameGenerator.generate({ survey, fileType, itemName, fileFormat })
    await ItemImagesImportTemplate.sendTemplateZip({
      res,
      zipFileName: ExportFileNameGenerator.generate({ survey, fileType, itemName, fileFormat: FileFormats.zip }),
      tableFileName: tableFileName.slice(0, tableFileName.lastIndexOf('.')),
      fileFormat,
      rows,
      imageFiles,
    })
    return
  }
  const fileName = ExportFileNameGenerator.generate({ survey, fileType, itemName, fileFormat })
  Response.setContentTypeFile({ res, fileName, fileFormat })
  await FlatDataWriter.writeItemsToStream({ outputStream: res, fileFormat, items: templateData })
}

export const importTaxonomy = ({
  user,
  surveyId,
  taxonomyUuid,
  inputFileId,
  fileFormat,
}: {
  user: ArenaUser
  surveyId: number
  taxonomyUuid: ArenaUuid
  inputFileId: string
  fileFormat: string
}) => {
  const job = new TaxonomyImportJob({
    user,
    surveyId,
    taxonomyUuid,
    inputFileId,
    fileFormat,
  })

  JobManager.enqueueJob(job)

  return job
}
