import type { Response as ExpressResponse, Router } from 'express'

import { ExportFileNameGenerator } from '@common/dataExport/exportFileNameGenerator'
import { DataImportTemplateTypes } from '@core/dataImport'
import { FileFormats } from '@core/fileFormats'
import * as ItemImage from '@core/survey/itemImage'
import SystemError, { StatusCodes } from '@core/systemError'
import { storeUploadedFileForJob } from '@server/modules/file/service/requestChunkedFileProcessor'
import * as ObjectUtils from '../../../../core/objectUtils'
import * as Taxon from '../../../../core/survey/taxon'
import * as Taxonomy from '../../../../core/survey/taxonomy'
import { jobToJSON } from '../../../job/jobUtils'
import * as Request from '../../../utils/request'
import * as Response from '../../../utils/response'
import { sendRouteError } from '../../../utils/sendRouteError'
import * as AuthMiddleware from '../../auth/authApiMiddleware'
import * as SurveyService from '../../survey/service/surveyService'
import * as TaxonomyService from '../service/taxonomyService'

const sendTaxonomies = async (res: ExpressResponse, surveyId: number, draft: boolean, validate: boolean) => {
  const taxonomies = await TaxonomyService.fetchTaxonomiesBySurveyId({ surveyId, draft, validate })

  res.json({ taxonomies: ObjectUtils.toUuidIndexedObj(taxonomies) })
}

// props edited by the taxonomy editor: extra props and vernacular languages are updated through dedicated routes or import
const taxonomyUpdatablePropKeys = [Taxonomy.keysProps.name, Taxonomy.keysProps.descriptions, ItemImage.settingsPropKey]

// the request params parser turns "true" and "false" into booleans
const toSearchText = (search: unknown): string | null => {
  if (typeof search === 'string') return search
  if (typeof search === 'boolean' || typeof search === 'number') return String(search)
  return null
}

export const init = (app: Router) => {
  // ====== CREATE
  app.post('/survey/:surveyId/taxonomies', AuthMiddleware.requireSurveyEditPermission, async (req, res) => {
    try {
      const { surveyId } = Request.getParams(req)
      const user = Request.getUser(req)
      const taxonomyReq = Request.getBody(req)

      const taxonomy = await TaxonomyService.insertTaxonomy({ user, surveyId, taxonomy: taxonomyReq })

      res.json({ taxonomy })
    } catch (error) {
      // sendRouteError: keeps the error key (e.g. name duplicate), the error middleware is not reached by next(error)
      sendRouteError({ res, error, context: 'taxonomy insert' })
    }
  })

  app.post(
    '/survey/:surveyId/taxonomies/clone-from-survey',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      const { surveyId } = Request.getParams(req)
      const user = Request.getUser(req)
      const { sourceSurveyId } = Request.getBody(req)
      const sourceTaxonomyUuid = Request.getRequiredParam(req, 'sourceTaxonomyUuid')

      const taxonomy = await TaxonomyService.cloneTaxonomyFromSurvey({
        user,
        sourceSurveyId,
        sourceTaxonomyUuid,
        targetSurveyId: surveyId,
      })
      res.json({ taxonomy })
    }
  )

  app.post(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/taxa',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, dryRun = false } = Request.getParams(req)
      const user = Request.getUser(req)
      const taxon = { ...Request.getJsonParam(req, 'taxon', {}), [Taxon.keys.taxonomyUuid]: taxonomyUuid }

      const result = await TaxonomyService.insertTaxon({ user, surveyId, taxon, dryRun })

      res.json(result)
    }
  )

  // ====== READ

  app.get('/survey/:surveyId/taxonomies', AuthMiddleware.requireSurveyViewPermission, async (req, res) => {
    const { surveyId, offset, limit, draft, validate, search } = Request.getParams(req)
    const list = await TaxonomyService.fetchTaxonomiesBySurveyId({
      surveyId,
      draft,
      validate,
      includeHasItemImages: true,
      offset,
      limit,
      search,
    })
    res.json({ list })
  })

  app.get('/survey/:surveyId/taxonomies/count', AuthMiddleware.requireSurveyViewPermission, async (req, res) => {
    const { surveyId } = Request.getParams(req)
    const count = await TaxonomyService.countTaxonomiesBySurveyId({ surveyId })
    res.json({ count })
  })

  app.get(
    '/survey/:surveyId/taxonomies/:taxonomyUuid',
    AuthMiddleware.requireSurveyViewPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, draft, validate } = Request.getParams(req)

      const taxonomy = await TaxonomyService.fetchTaxonomyByUuid(surveyId, taxonomyUuid, draft, validate)

      res.json({ taxonomy })
    }
  )

  app.get(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/taxa/count',
    AuthMiddleware.requireSurveyViewPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, draft, search } = Request.getParams(req)

      const count = await TaxonomyService.countTaxa({ surveyId, taxonomyUuid, draft, search: toSearchText(search) })

      res.json({ count })
    }
  )

  app.get(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/taxa',
    AuthMiddleware.requireSurveyViewPermission,
    async (req, res) => {
      const {
        surveyId,
        taxonomyUuid,
        filterProp,
        filterValue,
        draft,
        limit = 20,
        offset = 0,
        includeUnlUnk = false,
        includeVerancularNameIfSingle = false,
        search,
        vernacularNamesPublished = false,
      } = Request.getParams(req)

      const commonParams = {
        surveyId,
        taxonomyUuid,
        draft,
        filterValue,
        includeUnlUnk,
        includeVerancularNameIfSingle,
      }
      let list
      if (filterProp) {
        if (filterProp === Taxon.keys.vernacularName) {
          list = await TaxonomyService.findTaxaByVernacularName(commonParams)
        } else if (filterProp === Taxon.propKeys.code) {
          list = await TaxonomyService.findTaxaByCode(commonParams)
        } else {
          list = await TaxonomyService.findTaxaByScientificName(commonParams)
        }
      } else {
        list = await TaxonomyService.fetchTaxaWithVernacularNames({
          ...commonParams,
          limit,
          offset,
          search: toSearchText(search),
          vernacularNamesPublished,
        })
      }

      res.json({ list })
    }
  )

  app.get(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/taxon',
    AuthMiddleware.requireSurveyViewPermission,
    async (req, res) => {
      const { surveyId, taxonUuid, vernacularNameUuid, draft } = Request.getParams(req)

      const taxon = vernacularNameUuid
        ? await TaxonomyService.fetchTaxonVernacularNameByUuid(surveyId, vernacularNameUuid, draft)
        : await TaxonomyService.fetchTaxonByUuid(surveyId, taxonUuid, draft)

      res.json({ taxon })
    }
  )

  app.get(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/export',
    AuthMiddleware.requireSurveyViewPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, draft, fileFormat = FileFormats.xlsx } = Request.getParams(req)

      const [survey, taxonomy] = await Promise.all([
        SurveyService.fetchSurveyById({ surveyId, draft }),
        TaxonomyService.fetchTaxonomyByUuid(surveyId, taxonomyUuid, draft),
      ])
      const fileName = ExportFileNameGenerator.generate({
        survey,
        fileType: 'Taxonomy',
        itemName: Taxonomy.getName(taxonomy),
        fileFormat,
      })
      Response.setContentTypeFile({ res, fileName, fileFormat })

      await TaxonomyService.exportTaxa({ surveyId, taxonomyUuid, draft, outputStream: res, fileFormat })
    }
  )

  app.get(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/import-template/',
    AuthMiddleware.requireSurveyViewPermission,
    async (req, res) => {
      const {
        surveyId,
        taxonomyUuid,
        draft = true,
        fileFormat = FileFormats.csv,
        templateType = DataImportTemplateTypes.generic,
        withImages = false,
      } = Request.getParams(req)

      await TaxonomyService.exportTaxaImportTemplate({
        surveyId,
        taxonomyUuid,
        draft,
        res,
        fileFormat,
        templateType,
        withImages,
      })
    }
  )

  app.get(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/vernacular-languages/:lang/names-count',
    AuthMiddleware.requireSurveyViewPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, lang } = Request.getParams(req)

      const count = await TaxonomyService.countVernacularNamesByLang({ surveyId, taxonomyUuid, lang })

      res.json(count)
    }
  )

  // ====== UPDATE

  app.put(
    '/survey/:surveyId/taxonomies/:taxonomyUuid',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      try {
        const { surveyId, taxonomyUuid, value: valueParam } = Request.getParams(req)
        const key = Request.getUpdatablePropKey(req, taxonomyUpdatablePropKeys)
        const value = key === ItemImage.settingsPropKey ? ItemImage.cleanupSettings(valueParam) : valueParam
        const user = Request.getUser(req)

        await TaxonomyService.updateTaxonomyProp(user, surveyId, taxonomyUuid, key, value)

        await sendTaxonomies(res, surveyId, true, true)
      } catch (error) {
        sendRouteError({ res, error, context: 'taxonomy prop update' })
      }
    }
  )

  // declared before the routes with a taxon uuid
  app.put(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/taxa/sort',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, sortBy } = Request.getParams(req)
      const user = Request.getUser(req)

      await TaxonomyService.sortTaxa({ user, surveyId, taxonomyUuid, sortBy })

      Response.sendOk(res)
    }
  )

  app.put(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/taxa/:taxonUuid',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, taxonUuid, dryRun = false } = Request.getParams(req)
      const user = Request.getUser(req)
      const taxon = {
        ...Request.getJsonParam(req, 'taxon', {}),
        [Taxon.keys.uuid]: taxonUuid,
        [Taxon.keys.taxonomyUuid]: taxonomyUuid,
      }

      const result = await TaxonomyService.updateTaxon({ user, surveyId, taxon, dryRun })

      res.json(result)
    }
  )

  app.put(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/taxa/:taxonUuid/move',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, taxonUuid } = Request.getParams(req)
      // index 0 is valid: getRequiredIntegerParam would reject it
      const index = Request.getIntegerParam(req, 'index')
      if (index === null || index < 0) {
        throw new SystemError('appErrors:paramMustBeInteger', { param: 'index' }, StatusCodes.BAD_REQUEST)
      }
      const user = Request.getUser(req)

      await TaxonomyService.moveTaxon({ user, surveyId, taxonomyUuid, taxonUuid, index })

      Response.sendOk(res)
    }
  )

  app.post(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/upload',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, fileFormat } = Request.getParams(req)
      const user = Request.getUser(req)
      const inputFileId = await storeUploadedFileForJob(req)

      const job = TaxonomyService.importTaxonomy({
        user,
        surveyId,
        taxonomyUuid,
        inputFileId,
        fileFormat,
      })

      res.json({ job: jobToJSON(job) })
    }
  )

  app.put(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/vernacular-languages',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, deleteUnpublishedVernacularNames = false } = Request.getParams(req)
      const langCodes = Request.getJsonParam(req, 'langCodes', [])
      const user = Request.getUser(req)

      const taxonomy = await TaxonomyService.updateVernacularLanguageCodes({
        user,
        surveyId,
        taxonomyUuid,
        langCodes,
        deleteUnpublishedVernacularNames,
      })

      res.json({ taxonomy })
    }
  )

  app.put(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/extradef',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, propName, deleted } = Request.getParams(req)
      const extraPropDef = Request.getJsonParam(req, 'extraPropDef')
      const user = Request.getUser(req)

      const taxonomy = await TaxonomyService.updateTaxonomyExtraPropDef({
        user,
        surveyId,
        taxonomyUuid,
        propName,
        extraPropDef,
        deleted,
      })

      res.json({ taxonomy })
    }
  )

  // ====== DELETE

  app.delete(
    '/survey/:surveyId/taxonomies/:taxonomyUuid/taxa/:taxonUuid',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, taxonUuid } = Request.getParams(req)
      const user = Request.getUser(req)

      await TaxonomyService.deleteTaxon({ user, surveyId, taxonomyUuid, taxonUuid })

      Response.sendOk(res)
    }
  )

  app.delete(
    '/survey/:surveyId/taxonomies/:taxonomyUuid',
    AuthMiddleware.requireSurveyEditPermission,
    async (req, res) => {
      const { surveyId, taxonomyUuid, onlyIfEmpty = false } = Request.getParams(req)
      const user = Request.getUser(req)

      await TaxonomyService.deleteTaxonomy({ user, surveyId, taxonomyUuid, onlyIfEmpty })

      await sendTaxonomies(res, surveyId, true, true)
    }
  )
}
