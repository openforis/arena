import type { ArenaTaxonomy } from '@openforis/arena-core'

import * as ActivityLog from '@common/activityLog/activityLog'
import { languageCodesISO639part2 } from '@core/app/languages'
import * as A from '@core/arena'
import * as StringUtils from '@core/stringUtils'
import type { ItemImage } from '@core/survey/itemImage'
import * as Taxon from '@core/survey/taxon'
import * as Taxonomy from '@core/survey/taxonomy'
import SystemError from '@core/systemError'
import * as Validation from '@core/validation/validation'
import * as Validator from '@core/validation/validator'
import Job from '@server/job/job'
import * as ActivityLogManager from '@server/modules/activityLog/manager/activityLogManager'
import * as FlatDataReader from '@server/utils/file/flatDataReader'
import TaxonomyImportManager from '../manager/taxonomyImportManager'
import * as TaxonomyManager from '../manager/taxonomyManager'

import TaxonCSVParser from './taxonCSVParser'

const requiredColumns = Taxonomy.requiredColumnNames
const fixedColumns = new Set(Taxonomy.fixedColumnNames)

const filterExtraPropsColumns = (columns: string[]) =>
  columns.filter((column) => !fixedColumns.has(column) && !languageCodesISO639part2.includes(column))

export default class TaxonomyImportJob extends Job {
  static readonly type = 'TaxonomyImportJob'
  currentRow: number
  extraPropsDefs: Record<string, Record<string, unknown>> | null
  fileFormat: string
  flatDataReader: FlatDataReader.FlatDataReader
  missingPublishedTaxaCodes: string[]
  taxonCSVParser: TaxonCSVParser
  taxonomy: ArenaTaxonomy
  taxonomyImportManager: TaxonomyImportManager
  taxonImagesByCode: Record<string, ItemImage[]> = {}
  taxonomyUuid: string
  vernacularLanguageCodes: string[]

  static readonly maxMissingPublishedTaxaCodesPreview = 10

  constructor(params) {
    super(TaxonomyImportJob.type, params)

    const { taxonomyUuid, fileFormat } = params

    this.taxonomyUuid = taxonomyUuid
    this.fileFormat = fileFormat

    this.flatDataReader = null
    this.taxonomyImportManager = null // To be initialized in onHeaders
    this.vernacularLanguageCodes = null
    this.extraPropsDefs = null
    this.taxonCSVParser = null
    this.currentRow = 0
    this.missingPublishedTaxaCodes = []
  }

  // 2. delete old draft taxa (only if taxonomy is not published); images are not in the import file: keep them by code
  async _deleteDraftTaxaKeepingImages() {
    const { user, surveyId, taxonomyUuid, tx } = this
    const taxa = await TaxonomyManager.fetchTaxaWithVernacularNames({ surveyId, taxonomyUuid, draft: true }, tx)
    for (const taxon of taxa) {
      const images = Taxon.getImages(taxon)
      if (images.length > 0) this.taxonImagesByCode[Taxon.getCode(taxon)] = images
    }
    this.logDebug('delete old draft taxa')
    await TaxonomyManager.deleteDraftTaxaByTaxonomyUuid(user, surveyId, taxonomyUuid, tx)
  }

  async execute() {
    const { fileFormat, user, surveyId, taxonomyUuid, tx } = this
    // set in onStart when the file is passed by id (inputFileId)
    const { filePath } = this.context

    this.logDebug(`starting taxonomy import on survey ${surveyId}, taxonomy ${taxonomyUuid}`)

    await ActivityLogManager.insert(
      user,
      surveyId,
      ActivityLog.type.taxonomyTaxaImport,
      { uuid: taxonomyUuid },
      false,
      tx
    )

    // 1. load taxonomy

    this.taxonomy = await TaxonomyManager.fetchTaxonomyByUuid(surveyId, taxonomyUuid, true, false, tx)

    if (!Taxonomy.isPublished(this.taxonomy)) {
      await this._deleteDraftTaxaKeepingImages()
    }

    // 3. start CSV row parsing
    this.logDebug('start CSV file parsing')

    this.flatDataReader = FlatDataReader.createReaderFromFile({
      filePath,
      fileFormat,
      onHeaders: (headers) => this._onHeaders(headers),
      onRow: (row) => this._onRow(row),
      onTotalChange: (total) => {
        this.total = total
      },
    })
    await this.flatDataReader.start()

    this.logDebug(`CSV file processed, ${this.processed} rows processed`)

    // 4. finalize import
    if (this.isRunning()) {
      if (this.hasErrors()) {
        this.logDebug(`${A.keys(this.errors).length} errors found`)
        await this.setStatusFailed()
      } else {
        this.logDebug('no errors found, finalizing import')
        try {
          const { missingPublishedCodes } = await this.taxonomyImportManager.finalizeImport()
          this.missingPublishedTaxaCodes = missingPublishedCodes
        } catch (error) {
          if (error instanceof SystemError) {
            const { key, params } = error
            this.addError({
              [Taxon.propKeys.scientificName]: {
                valid: false,
                errors: [{ key, params }],
              },
            })
            await this.setStatusFailed()
          } else {
            throw error
          }
        }
      }
    }
  }

  async generateResult() {
    const result = await super.generateResult()
    const { missingPublishedTaxaCodes } = this
    if (missingPublishedTaxaCodes.length > 0) {
      result.missingPublishedTaxaCodes = missingPublishedTaxaCodes.slice(
        0,
        TaxonomyImportJob.maxMissingPublishedTaxaCodesPreview
      )
      result.missingPublishedTaxaCodesTotal = missingPublishedTaxaCodes.length
    }
    return result
  }

  async cancel() {
    await super.cancel()

    if (this.flatDataReader) {
      this.flatDataReader.cancel()
    }
  }

  async _onHeaders(headers) {
    const validHeaders = this._validateHeaders(headers)
    if (validHeaders) {
      // vernacular lang codes
      this.vernacularLanguageCodes = A.innerJoin((a, b) => a === b, languageCodesISO639part2, headers)
      // extra prop defs
      const extraPropsColumns = filterExtraPropsColumns(headers)

      this.extraPropsDefs = extraPropsColumns.reduce((extraPropsAcc, header, index) => {
        const extraPropNameNormalized = StringUtils.normalizeName(header)
        return {
          ...extraPropsAcc,
          [extraPropNameNormalized]: { key: extraPropNameNormalized, originalHeader: header, index },
        }
      }, {})
      this.taxonomyImportManager = new TaxonomyImportManager({
        user: this.user,
        surveyId: this.surveyId,
        taxonomy: this.taxonomy,
        vernacularLanguageCodes: this.vernacularLanguageCodes,
        extraPropsDefs: this.extraPropsDefs,
        imagesByCode: this.taxonImagesByCode,
        tx: this.tx,
      })
      await this.taxonomyImportManager.init()

      this.taxonCSVParser = new TaxonCSVParser({
        taxonomyUuid: this.taxonomyUuid,
        vernacularLanguageCodes: this.vernacularLanguageCodes,
        extraPropsDefs: this.extraPropsDefs,
      })
    } else {
      this.logDebug('invalid headers, setting status to "failed"')
      this.flatDataReader.cancel()
      await this.setStatusFailed()
    }
  }

  async _onRow(row) {
    this.currentRow += 1
    const taxon = await this.taxonCSVParser.parseTaxon(row)

    if (Validation.isObjValid(taxon)) {
      await this.addTaxonToUpdateBuffer(taxon)
    } else {
      this.addError(A.pipe(Validation.getValidation, Validation.getFieldValidations)(taxon))
    }

    this.incrementProcessedItems()
  }

  async addTaxonToUpdateBuffer(taxon) {
    const { error } = await this.taxonomyImportManager.addTaxonToUpdateBuffer(taxon)
    if (error) {
      const { params: errorParams } = error
      const errorUpdated = { ...error, params: { ...errorParams, currentRow: this.currentRow } }
      this.addError({
        [Taxon.propKeys.code]: {
          valid: false,
          errors: [errorUpdated],
        },
      })
    }
  }

  _addHeaderError({ key, params }) {
    this.addError({
      all: {
        valid: false,
        errors: [{ key, params }],
      },
    })
  }

  _validateHeaders(columns) {
    let valid = true
    const missingColumns = A.difference(requiredColumns, columns)
    if (!A.isEmpty(missingColumns)) {
      this._addHeaderError({
        key: Validation.messageKeys.taxonomyImportJob.missingRequiredColumns,
        params: { columns: A.join(', ', missingColumns) },
      })
      valid = false
    }

    // validate extra props column names (normalized) uniqueness
    const extraPropsColumns = filterExtraPropsColumns(columns)
    const extraPropsColumnsNormalized: string[] = extraPropsColumns.map((column) => StringUtils.normalizeName(column))
    if (extraPropsColumns.length !== new Set(extraPropsColumnsNormalized).size) {
      const duplicateColumns = Array.from(
        new Set(extraPropsColumnsNormalized.filter((item, index, arr) => arr.indexOf(item) !== index))
      ).join(', ')

      this._addHeaderError({
        key: Validation.messageKeys.taxonomyImportJob.duplicateExtraPropsColumns,
        params: { duplicateColumns },
      })
      valid = false
    }

    // validate extra prop cannot be keyword
    extraPropsColumnsNormalized.forEach((columnName) => {
      if (Validator.isKeyword(columnName)) {
        this._addHeaderError({
          key: Validation.messageKeys.taxonomyImportJob.invalidExtraPropColumn,
          params: { columnName },
        })
        valid = false
      }
    })

    return valid
  }
}
