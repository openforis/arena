import type { ArenaTaxon, ArenaTaxonomy, ArenaUser } from '@openforis/arena-core'

import * as A from '@core/arena'
import * as ObjectUtils from '@core/objectUtils'
import type { ItemImage } from '@core/survey/itemImage'
import * as Taxon from '@core/survey/taxon'
import * as Taxonomy from '@core/survey/taxonomy'
import SystemError from '@core/systemError'
import * as Validation from '@core/validation/validation'
import BatchPersister from '@server/db/batchPersister'
import type { DbClient } from '@server/db/db'

import { TaxonComparator } from './taxonComparator'
import * as TaxonomyManager from './taxonomyManager'

const createPredefinedTaxa = (taxonomy: ArenaTaxonomy) => [
  Taxon.newTaxon({
    taxonomyUuid: Taxonomy.getUuid(taxonomy),
    code: Taxon.unknownCode,
    family: 'Unknown',
    genus: 'Unknown',
    scientificName: 'Unknown',
  }),
  Taxon.newTaxon({
    taxonomyUuid: Taxonomy.getUuid(taxonomy),
    code: Taxon.unlistedCode,
    family: 'Unlisted',
    genus: 'Unlisted',
    scientificName: 'Unlisted',
  }),
]

const predefinedCodes = new Set([Taxon.unknownCode, Taxon.unlistedCode])

export default class TaxonomyImportManager {
  batchPersisterInsert: BatchPersister<ArenaTaxon>
  batchPersisterUpdate: BatchPersister<ArenaTaxon>
  existingTaxa: ArenaTaxon[]
  existingTaxaByCode: { [code: string]: ArenaTaxon }
  existingTaxaByScientificName: { [scientificName: string]: ArenaTaxon }
  extraPropsDefs: Record<string, Record<string, unknown>>
  // images of the taxa deleted before the import (draft taxonomy), by code
  imagesByCode: Record<string, ItemImage[]>
  insertedCodes: Set<string>
  insertedScientificNames: Set<string>
  seenCodes: Set<string>
  surveyId: number
  taxonomy: ArenaTaxonomy
  tx: DbClient
  user: ArenaUser
  vernacularLanguageCodes: string[]

  constructor({ user, surveyId, taxonomy, vernacularLanguageCodes, extraPropsDefs, imagesByCode = {}, tx }) {
    this.user = user
    this.imagesByCode = imagesByCode
    this.surveyId = surveyId
    this.taxonomy = taxonomy
    this.vernacularLanguageCodes = vernacularLanguageCodes
    this.extraPropsDefs = extraPropsDefs
    this.tx = tx

    this.batchPersisterInsert = new BatchPersister((taxa) =>
      TaxonomyManager.insertTaxa({ user: this.user, surveyId: this.surveyId, taxa, client: this.tx })
    )
    this.batchPersisterUpdate = new BatchPersister((items) =>
      TaxonomyManager.updateTaxa(this.user, this.surveyId, items, this.tx)
    )
    this.insertedCodes = new Set() // Inserted taxa codes
    this.insertedScientificNames = new Set() // Inserted taxa scientific names
    this.seenCodes = new Set() // All codes seen in the imported file
    this.existingTaxa = [] // Existing taxa (in their current order)
    this.existingTaxaByCode = {} // Existing taxa (indexed by code)
    this.existingTaxaByScientificName = {} // Existing taxa (indexed by scientific name)
  }

  async init() {
    if (this.taxonomy && Taxonomy.isPublished(this.taxonomy)) {
      // Taxa deleted before import for draft taxonomies
      const taxa = await TaxonomyManager.fetchTaxaWithVernacularNames(
        {
          surveyId: this.surveyId,
          taxonomyUuid: Taxonomy.getUuid(this.taxonomy),
          draft: true,
        },
        this.tx
      )

      this.existingTaxa = taxa
      this.existingTaxaByCode = ObjectUtils.toIndexedObj(taxa, `${Taxon.keys.props}.${Taxon.propKeys.code}`)
      this.existingTaxaByScientificName = ObjectUtils.toIndexedObj(
        taxa,
        `${Taxon.keys.props}.${Taxon.propKeys.scientificName}`
      )
    }
  }

  async updateExistingTaxonWithSameCodeIfAny(taxon) {
    const taxonExisting = this.existingTaxaByCode[Taxon.getCode(taxon)]
    if (!taxonExisting) {
      return false
    }
    // Update existing item
    const taxonUpdated = Taxon.mergeProps(taxon)(taxonExisting)
    if (!TaxonComparator.isTaxonEqual(taxonExisting)(taxonUpdated)) {
      await this.batchPersisterUpdate.addItem(A.omit([Validation.keys.validation], taxonUpdated))
    }
    return true
  }

  checkTaxonCodeHasNotChanged(taxon) {
    const scientificName = Taxon.getScientificName(taxon)
    const taxonWithSameScientificName = this.existingTaxaByScientificName[scientificName]
    if (taxonWithSameScientificName) {
      const oldCode = Taxon.getCode(taxonWithSameScientificName)
      const newCode = Taxon.getCode(taxon)
      if (oldCode !== newCode) {
        return {
          key: Validation.messageKeys.taxonomyEdit.codeChangedAfterPublishing,
          params: {
            oldCode,
            newCode,
            scientificName,
          },
        }
      }
    }
    return null
  }

  async addTaxonToUpdateBuffer(taxon) {
    const code = Taxon.getCode(taxon)

    if (await this.updateExistingTaxonWithSameCodeIfAny(taxon)) {
      this.seenCodes.add(code)
      return { success: true }
    }

    const error = this.checkTaxonCodeHasNotChanged(taxon)
    if (error) {
      return { success: false, error }
    }

    // Insert new one
    // images read from the import file (ZIP) take precedence over the ones of the deleted taxon with the same code
    const images = this.imagesByCode[code]
    const keepImages = images && !(Taxon.propKeys.images in Taxon.getProps(taxon))
    const taxonToInsert = keepImages ? Taxon.setProp(Taxon.propKeys.images, images)(taxon) : taxon
    await this.batchPersisterInsert.addItem(A.omit([Validation.keys.validation], taxonToInsert))

    this.insertedCodes.add(code)
    this.seenCodes.add(code)
    this.insertedScientificNames.add(Taxon.getScientificName(taxon))

    return { success: true }
  }

  // the taxa keep their relative order, after the ones in the file (positions from 0 to seenCodes.size - 1)
  async moveAfterImportedTaxa(taxa) {
    let position = this.seenCodes.size
    for (const taxon of taxa) {
      if (Taxon.getPosition(taxon) !== position) {
        const taxonMoved = Taxon.setProp(Taxon.propKeys.position, position)(taxon)
        // predefined taxa are merged later with the existing ones: they must keep the new position
        this.existingTaxaByCode[Taxon.getCode(taxon)] = taxonMoved
        await this.batchPersisterUpdate.addItem(taxonMoved) // NOSONAR
      }
      position += 1
    }
  }

  async finalizeImport() {
    const { user, surveyId } = this

    // published taxa absent from the imported file (computed before adding predefined taxa)
    const taxaNotInFile = this.existingTaxa.filter((taxon) => !this.seenCodes.has(Taxon.getCode(taxon)))
    await this.moveAfterImportedTaxa(taxaNotInFile)
    const missingPublishedCodes = taxaNotInFile.map(Taxon.getCode).filter((code) => !predefinedCodes.has(code))

    // Insert predefined taxa (UNL - UNK)
    const predefinedTaxaToInsert = A.pipe(
      createPredefinedTaxa,
      A.filter((taxon) => !this.insertedCodes.has(Taxon.getCode(taxon)))
    )(this.taxonomy)

    for (const predefinedTaxon of predefinedTaxaToInsert) {
      const scientificName = Taxon.getScientificName(predefinedTaxon)
      if (this.insertedScientificNames.has(scientificName)) {
        throw new SystemError('validationErrors:taxonomyImportJob.reservedScientificName', {
          scientificName,
        })
      }
    }

    // one at a time: adding a taxon can run queries in the import transaction and flush the update buffer
    for (const predefinedTaxon of predefinedTaxaToInsert) {
      await this.addTaxonToUpdateBuffer(predefinedTaxon) // NOSONAR
    }

    await this.batchPersisterInsert.flush()
    await this.batchPersisterUpdate.flush()

    // Set vernacular lang codes in taxonomy
    await TaxonomyManager.updateTaxonomyProp(
      user,
      surveyId,
      Taxonomy.getUuid(this.taxonomy),
      Taxonomy.keysProps.vernacularLanguageCodes,
      this.vernacularLanguageCodes,
      true,
      this.tx
    )

    // cleanup extra props defs (remove originalHeader prop)
    const extraPropsDefsCleaned = Object.entries(this.extraPropsDefs).reduce((extraPropsDefsAcc, [key, extraProp]) => {
      const extraPropProps = { ...extraProp }
      delete extraPropProps['originalHeader']
      extraPropsDefsAcc[key] = extraPropProps
      return extraPropsDefsAcc
    }, {})

    await TaxonomyManager.updateTaxonomyProp(
      user,
      surveyId,
      Taxonomy.getUuid(this.taxonomy),
      Taxonomy.keysProps.extraPropsDefs,
      extraPropsDefsCleaned,
      true,
      this.tx
    )

    return { missingPublishedCodes }
  }
}
