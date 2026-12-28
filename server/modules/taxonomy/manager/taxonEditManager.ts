import type {
  ArenaTaxon,
  ArenaTaxonomy,
  ArenaUser,
  ArenaUuid,
  ArenaValidation,
  ArenaVernacularName,
} from '@openforis/arena-core'

import * as ActivityLog from '@common/activityLog/activityLog'
import * as A from '@core/arena'
import * as ItemImage from '@core/survey/itemImage'
import * as Taxon from '@core/survey/taxon'
import * as Taxonomy from '@core/survey/taxonomy'
import * as TaxonVernacularName from '@core/survey/taxonVernacularName'
import SystemError, { StatusCodes } from '@core/systemError'
import { uuidv4 } from '@core/uuid'
import * as Validation from '@core/validation/validation'
import * as ValidationResult from '@core/validation/validationResult'
import { db, DbClient } from '@server/db/db'
import * as ActivityLogRepository from '@server/modules/activityLog/repository/activityLogRepository'
import { markSurveyDraft } from '@server/modules/survey/repository/surveyRepository'
import type { TaxonOrderInfo, VernacularNamesCount } from '../repository/taxonomyRepository'
import * as TaxonomyRepository from '../repository/taxonomyRepository'
import * as TaxonomyValidator from '../taxonomyValidator'

import * as TaxonomyManager from './taxonomyManager'

export const taxaSortByKeys = {
  code: Taxon.propKeys.code,
  scientificName: Taxon.propKeys.scientificName,
} as const

export type TaxaSortBy = (typeof taxaSortByKeys)[keyof typeof taxaSortByKeys]

type TaxonEditResult = { taxon: ArenaTaxon | null; validation: ArenaValidation }

const predefinedCodes = new Set([Taxon.unknownCode, Taxon.unlistedCode])

const isPredefinedCode = (code: string | null | undefined): boolean =>
  predefinedCodes.has(String(code ?? '').toUpperCase())

const throwBadRequest = (key: string, params: Record<string, unknown> = {}): never => {
  throw new SystemError(key, params, StatusCodes.BAD_REQUEST)
}

// ====== VALIDATION

const addFieldError = ({
  validation,
  field,
  key,
  params,
}: {
  validation: ArenaValidation
  field: string
  key: string
  params?: Record<string, unknown>
}) => {
  Validation.setField(field, Validation.newInstance(false, {}, [ValidationResult.newInstance(key, params)]))(validation)
  Validation.setValid(false)(validation)
}

const isFieldValid = (validation: ArenaValidation, field: string) =>
  Validation.isValid(Validation.getFieldValidation(field)(validation))

/**
 * Validates a taxon edited in the taxonomy editor: required fields and uniqueness of code and scientific name.
 */
export const validateTaxon = async (
  { surveyId, taxon, codeChanged = true }: { surveyId: number; taxon: ArenaTaxon; codeChanged?: boolean },
  client: DbClient = db
): Promise<ArenaValidation> => {
  const validation = await TaxonomyValidator.validateTaxon([], taxon)
  const taxonomyUuid = Taxon.getTaxonomyUuid(taxon)
  const taxonUuid = Taxon.getUuid(taxon)
  const code = Taxon.getCode(taxon)
  const scientificName = Taxon.getScientificName(taxon)

  if (isFieldValid(validation, Taxon.propKeys.code)) {
    if (codeChanged && isPredefinedCode(code)) {
      addFieldError({
        validation,
        field: Taxon.propKeys.code,
        key: Validation.messageKeys.taxonomyEdit.codeReserved,
        params: { value: code },
      })
    } else if (await TaxonomyRepository.existsOtherTaxonWithCode({ surveyId, taxonomyUuid, taxonUuid, code }, client)) {
      addFieldError({
        validation,
        field: Taxon.propKeys.code,
        key: Validation.messageKeys.taxonomyEdit.codeInUse,
        params: { value: code },
      })
    }
  }
  if (
    isFieldValid(validation, Taxon.propKeys.scientificName) &&
    (await TaxonomyRepository.existsOtherTaxonWithScientificName(
      { surveyId, taxonomyUuid, taxonUuid, scientificName },
      client
    ))
  ) {
    addFieldError({
      validation,
      field: Taxon.propKeys.scientificName,
      key: Validation.messageKeys.taxonomyEdit.scientificNameInUse,
      params: { value: scientificName },
    })
  }
  return validation
}

// ====== UTILS

const trimOrEmpty = (value: unknown): string => {
  if (A.isNil(value)) return ''
  return typeof value === 'string' ? value.trim() : JSON.stringify(value)
}

// keeps only the extra props defined in the taxonomy, without blank values
const cleanExtraProps = ({
  extra,
  extraPropKeys,
}: {
  extra: Record<string, unknown>
  extraPropKeys: string[]
}): Record<string, unknown> => {
  const result: Record<string, unknown> = {}
  for (const key of extraPropKeys) {
    const value = extra?.[key]
    if (!A.isNil(value) && trimOrEmpty(value) !== '') {
      result[key] = typeof value === 'string' ? value.trim() : value
    }
  }
  return result
}

// vernacular names of the taxonomy languages, keeping the uuids of the existing ones only
const cleanVernacularNames = ({
  vernacularNames,
  vernacularLangCodes,
  existingVernacularNameUuids,
}: {
  vernacularNames: Record<string, ArenaVernacularName[]>
  vernacularLangCodes: string[]
  existingVernacularNameUuids: Set<ArenaUuid>
}): Record<string, ArenaVernacularName[]> => {
  const result: Record<string, ArenaVernacularName[]> = {}
  for (const lang of vernacularLangCodes) {
    const names = (vernacularNames?.[lang] ?? [])
      .map((vernacularName) => {
        const name = trimOrEmpty(TaxonVernacularName.getName(vernacularName))
        const uuid = TaxonVernacularName.getUuid(vernacularName)
        return {
          uuid: uuid && existingVernacularNameUuids.has(uuid) ? uuid : uuidv4(),
          props: { [TaxonVernacularName.keysProps.lang]: lang, [TaxonVernacularName.keysProps.name]: name },
        }
      })
      .filter((vernacularName) => vernacularName.props.name !== '')
    if (names.length > 0) {
      result[lang] = names
    }
  }
  return result
}

const buildTaxonProps = ({
  taxonomy,
  taxonInput,
  code,
}: {
  taxonomy: ArenaTaxonomy
  taxonInput: ArenaTaxon
  code: string
}) => ({
  [Taxon.propKeys.code]: code,
  [Taxon.propKeys.family]: trimOrEmpty(Taxon.getFamily(taxonInput)),
  [Taxon.propKeys.genus]: trimOrEmpty(Taxon.getGenus(taxonInput)),
  [Taxon.propKeys.scientificName]: trimOrEmpty(Taxon.getScientificName(taxonInput)),
  [Taxon.propKeys.extra]: cleanExtraProps({
    extra: Taxon.getExtra(taxonInput) as Record<string, unknown>,
    extraPropKeys: Taxonomy.getExtraPropKeys(taxonomy),
  }),
  [Taxon.propKeys.images]: ItemImage.cleanupImages(Taxon.getImages(taxonInput), {
    maxCount: ItemImage.getMaxCount(taxonomy),
  }),
})

const fetchTaxonomyAndCheckTaxon = async (
  { surveyId, taxonomyUuid, taxonUuid }: { surveyId: number; taxonomyUuid: ArenaUuid; taxonUuid: ArenaUuid },
  client: DbClient
) => {
  const taxonomy = await TaxonomyRepository.fetchTaxonomyByUuid(surveyId, taxonomyUuid, true, client)
  const taxon = await TaxonomyRepository.fetchTaxonWithVernacularNamesByUuid(
    { surveyId, taxonomyUuid, taxonUuid, draft: true },
    client
  )
  if (!taxon) {
    throwBadRequest('taxonomyEdit.taxonNotFound')
  }
  return { taxonomy, taxon }
}

// assigns consecutive positions to the taxa in the specified order, updating only the ones that change
const updatePositions = async (
  { surveyId, taxaOrdered }: { surveyId: number; taxaOrdered: TaxonOrderInfo[] },
  client: DbClient
) => {
  const positions = taxaOrdered
    .map(({ uuid, position }, index) => ({ uuid, position, positionNew: index }))
    .filter(({ position, positionNew }) => position !== positionNew)
    .map(({ uuid, positionNew }) => ({ uuid, position: positionNew }))
  await TaxonomyRepository.updateTaxaPositions({ surveyId, positions }, client)
}

const countTrailingPredefinedTaxa = (taxaOrdered: TaxonOrderInfo[]): number => {
  let count = 0
  for (let index = taxaOrdered.length - 1; index >= 0 && isPredefinedCode(taxaOrdered[index].code); index -= 1) {
    count += 1
  }
  return count
}

const moveInArray = <T>(items: T[], fromIndex: number, toIndex: number): T[] => {
  const result = [...items]
  const [item] = result.splice(fromIndex, 1)
  const toIndexValid = Math.max(0, Math.min(toIndex, result.length))
  result.splice(toIndexValid, 0, item)
  return result
}

const logActivity = (
  { user, surveyId, type, content }: { user: ArenaUser; surveyId: number; type: string; content: object },
  client: DbClient
) => ActivityLogRepository.insert(user, surveyId, type, content, true, client)

// ====== CREATE

/**
 * Inserts a new taxon (with its vernacular names) before the predefined (unknown / unlisted) taxa at the end of the list.
 * Nothing is inserted if the taxon is not valid or if dryRun is true (only validation): the validation is returned.
 */
export const insertTaxon = (
  {
    user,
    surveyId,
    taxon: taxonInput,
    dryRun = false,
  }: { user: ArenaUser; surveyId: number; taxon: ArenaTaxon; dryRun?: boolean },
  client: DbClient = db
): Promise<TaxonEditResult> =>
  client.tx(async (t) => {
    const taxonomyUuid = Taxon.getTaxonomyUuid(taxonInput)
    const taxonomy = await TaxonomyRepository.fetchTaxonomyByUuid(surveyId, taxonomyUuid, true, t)
    const taxon: ArenaTaxon = {
      uuid: uuidv4(),
      taxonomyUuid,
      props: buildTaxonProps({ taxonomy, taxonInput, code: trimOrEmpty(Taxon.getCode(taxonInput)) }),
      vernacularNames: cleanVernacularNames({
        vernacularNames: Taxon.getVernacularNames(taxonInput),
        vernacularLangCodes: Taxonomy.getVernacularLanguageCodes(taxonomy),
        existingVernacularNameUuids: new Set(),
      }),
    } as ArenaTaxon
    const validation = await validateTaxon({ surveyId, taxon }, t)
    if (dryRun || Validation.isNotValid(validation)) {
      return { taxon: null, validation }
    }
    await TaxonomyRepository.insertTaxa({ surveyId, taxa: [taxon], client: t })

    // the new taxon is the last one: move it before the trailing predefined taxa
    const taxaOrdered = await TaxonomyRepository.fetchTaxaOrderInfo({ surveyId, taxonomyUuid }, t)
    const fromIndex = taxaOrdered.findIndex(({ uuid }) => uuid === taxon.uuid)
    const taxaOrderedOthers = taxaOrdered.filter(({ uuid }) => uuid !== taxon.uuid)
    const toIndex = taxaOrderedOthers.length - countTrailingPredefinedTaxa(taxaOrderedOthers)
    await updatePositions({ surveyId, taxaOrdered: moveInArray(taxaOrdered, fromIndex, toIndex) }, t)

    await markSurveyDraft(surveyId, t)
    await logActivity({ user, surveyId, type: ActivityLog.type.taxonInsert, content: taxon }, t)

    return { taxon, validation }
  })

// ====== UPDATE

const checkPublishedVernacularNamesNotDeleted = async (
  { surveyId, deletedUuids }: { surveyId: number; deletedUuids: ArenaUuid[] },
  client: DbClient
): Promise<boolean> => {
  if (deletedUuids.length === 0) return true
  const publishedUuids = await TaxonomyRepository.fetchPublishedVernacularNameUuidsAmong(
    { surveyId, vernacularNameUuids: deletedUuids },
    client
  )
  return publishedUuids.length === 0
}

/**
 * Updates the props and the vernacular names of a taxon.
 * The code of a published taxon and the predefined taxa (unknown / unlisted) cannot be changed.
 * Nothing is updated if the taxon is not valid or if dryRun is true (only validation): the validation is returned.
 */
export const updateTaxon = (
  {
    user,
    surveyId,
    taxon: taxonInput,
    dryRun = false,
  }: { user: ArenaUser; surveyId: number; taxon: ArenaTaxon; dryRun?: boolean },
  client: DbClient = db
): Promise<TaxonEditResult> =>
  client.tx(async (t) => {
    const taxonomyUuid = Taxon.getTaxonomyUuid(taxonInput)
    const taxonUuid = Taxon.getUuid(taxonInput)
    const { taxonomy, taxon: taxonExisting } = await fetchTaxonomyAndCheckTaxon(
      { surveyId, taxonomyUuid, taxonUuid },
      t
    )
    if (Taxon.isUnkOrUnlTaxon(taxonExisting)) {
      throwBadRequest('taxonomyEdit.predefinedTaxonNotEditable')
    }
    const taxonExistingPublished = await TaxonomyRepository.fetchTaxonByUuid(surveyId, taxonUuid, false, t)
    const published = taxonExistingPublished?.published
    const codeExisting = Taxon.getCode(taxonExisting)
    const code = published ? codeExisting : trimOrEmpty(Taxon.getCode(taxonInput))

    const vernacularNamesExisting = Taxon.getVernacularNamesArray(taxonExisting)
    const existingVernacularNameUuids = new Set(vernacularNamesExisting.map(TaxonVernacularName.getUuid))
    const vernacularNames = cleanVernacularNames({
      vernacularNames: Taxon.getVernacularNames(taxonInput),
      vernacularLangCodes: Taxonomy.getVernacularLanguageCodes(taxonomy),
      existingVernacularNameUuids,
    })
    const taxon: ArenaTaxon = {
      ...A.omit([Validation.keys.validation], taxonExisting),
      props: {
        ...A.omit([Taxon.propKeys.index], Taxon.getProps(taxonExisting)),
        ...buildTaxonProps({ taxonomy, taxonInput, code }),
      },
      vernacularNames,
    } as ArenaTaxon

    const validation = await validateTaxon(
      { surveyId, taxon, codeChanged: code.toUpperCase() !== codeExisting.toUpperCase() },
      t
    )
    const keptVernacularNameUuids = new Set(Object.values(vernacularNames).flat().map(TaxonVernacularName.getUuid))
    const deletedVernacularNameUuids = [...existingVernacularNameUuids].filter(
      (uuid) => !keptVernacularNameUuids.has(uuid)
    )
    if (!(await checkPublishedVernacularNamesNotDeleted({ surveyId, deletedUuids: deletedVernacularNameUuids }, t))) {
      addFieldError({
        validation,
        field: Taxon.keys.vernacularNames,
        key: Validation.messageKeys.taxonomyEdit.vernacularNamePublishedDeleted,
      })
    }
    if (dryRun || Validation.isNotValid(validation)) {
      return { taxon: null, validation }
    }
    if (deletedVernacularNameUuids.length > 0) {
      await TaxonomyRepository.deleteDraftVernacularNamesByUuids(surveyId, deletedVernacularNameUuids, t)
    }
    await TaxonomyRepository.updateTaxonAndVernacularNames(surveyId, taxon, t)
    await markSurveyDraft(surveyId, t)
    await logActivity({ user, surveyId, type: ActivityLog.type.taxonUpdate, content: taxon }, t)

    return { taxon, validation }
  })

/**
 * Moves a taxon to the specified index (0 based) in the list of taxa of its taxonomy.
 */
export const moveTaxon = (
  {
    user,
    surveyId,
    taxonomyUuid,
    taxonUuid,
    index,
  }: { user: ArenaUser; surveyId: number; taxonomyUuid: ArenaUuid; taxonUuid: ArenaUuid; index: number },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const taxaOrdered = await TaxonomyRepository.fetchTaxaOrderInfo({ surveyId, taxonomyUuid }, t)
    const fromIndex = taxaOrdered.findIndex(({ uuid }) => uuid === taxonUuid)
    if (fromIndex < 0) {
      throwBadRequest('taxonomyEdit.taxonNotFound')
    }
    await updatePositions({ surveyId, taxaOrdered: moveInArray(taxaOrdered, fromIndex, index) }, t)
    await markSurveyDraft(surveyId, t)
    await logActivity(
      { user, surveyId, type: ActivityLog.type.taxaReorder, content: { uuid: taxonomyUuid, taxonUuid, index } },
      t
    )
  })

const compareByProp = (sortBy: TaxaSortBy) => {
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })
  return (taxonA: TaxonOrderInfo, taxonB: TaxonOrderInfo) =>
    collator.compare(taxonA[sortBy] ?? '', taxonB[sortBy] ?? '')
}

/**
 * Sorts all the taxa of a taxonomy by code or scientific name; the predefined taxa (unknown / unlisted) go last.
 */
export const sortTaxa = (
  {
    user,
    surveyId,
    taxonomyUuid,
    sortBy,
  }: { user: ArenaUser; surveyId: number; taxonomyUuid: ArenaUuid; sortBy: TaxaSortBy },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    if (!Object.values(taxaSortByKeys).includes(sortBy)) {
      throwBadRequest('taxonomyEdit.invalidSortBy', { sortBy })
    }
    const taxaOrdered = await TaxonomyRepository.fetchTaxaOrderInfo({ surveyId, taxonomyUuid }, t)
    const predefinedTaxa = taxaOrdered.filter(({ code }) => isPredefinedCode(code))
    const otherTaxaSorted = taxaOrdered.filter(({ code }) => !isPredefinedCode(code)).sort(compareByProp(sortBy))
    await updatePositions({ surveyId, taxaOrdered: [...otherTaxaSorted, ...predefinedTaxa] }, t)
    await markSurveyDraft(surveyId, t)
    await logActivity(
      { user, surveyId, type: ActivityLog.type.taxaReorder, content: { uuid: taxonomyUuid, sortBy } },
      t
    )
  })

// ====== DELETE

/**
 * Deletes a taxon not published yet (with its vernacular names); predefined taxa cannot be deleted.
 */
export const deleteTaxon = (
  {
    user,
    surveyId,
    taxonomyUuid,
    taxonUuid,
  }: { user: ArenaUser; surveyId: number; taxonomyUuid: ArenaUuid; taxonUuid: ArenaUuid },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const { taxon } = await fetchTaxonomyAndCheckTaxon({ surveyId, taxonomyUuid, taxonUuid }, t)
    if (Taxon.isUnkOrUnlTaxon(taxon)) {
      throwBadRequest('taxonomyEdit.predefinedTaxonNotEditable')
    }
    const taxonPublished = await TaxonomyRepository.fetchTaxonByUuid(surveyId, taxonUuid, false, t)
    if (taxonPublished?.published) {
      throwBadRequest('taxonomyEdit.publishedTaxonNotDeletable')
    }
    await TaxonomyRepository.deleteDraftTaxaByUuids(surveyId, [taxonUuid], t)
    await markSurveyDraft(surveyId, t)
    await logActivity(
      { user, surveyId, type: ActivityLog.type.taxonDelete, content: { uuid: taxonUuid, taxonomyUuid } },
      t
    )
  })

// ====== VERNACULAR NAME LANGUAGES

/**
 * Counts the vernacular names in the specified language: all of them and the published ones.
 */
export const countVernacularNamesByLang = async (
  { surveyId, taxonomyUuid, lang }: { surveyId: number; taxonomyUuid: ArenaUuid; lang: string },
  client: DbClient = db
): Promise<VernacularNamesCount> => {
  const countsByLang = await TaxonomyRepository.countVernacularNamesByLang(
    { surveyId, taxonomyUuid, langs: [lang] },
    client
  )
  return countsByLang[lang] ?? { total: 0, published: 0 }
}

// a removed language cannot be used by published vernacular names; the unpublished ones are deleted only if requested
const checkRemovedLanguages = async (
  {
    surveyId,
    taxonomyUuid,
    langs,
    deleteUnpublishedVernacularNames,
  }: { surveyId: number; taxonomyUuid: ArenaUuid; langs: string[]; deleteUnpublishedVernacularNames: boolean },
  client: DbClient
) => {
  const countsByLang = await TaxonomyRepository.countVernacularNamesByLang({ surveyId, taxonomyUuid, langs }, client)
  for (const [lang, { total, published }] of Object.entries(countsByLang)) {
    if (published > 0) {
      throwBadRequest('taxonomyEdit.vernacularLanguagePublishedInUse', { lang, count: published })
    }
    if (total > 0 && !deleteUnpublishedVernacularNames) {
      throwBadRequest('taxonomyEdit.vernacularLanguageInUse', { lang, count: total })
    }
  }
}

/**
 * Updates the vernacular name languages of a taxonomy (ISO 639-2 codes).
 * A language used by published vernacular names cannot be removed; the unpublished vernacular names of a removed
 * language are deleted with it only if deleteUnpublishedVernacularNames is true.
 */
export const updateVernacularLanguageCodes = (
  {
    user,
    surveyId,
    taxonomyUuid,
    langCodes,
    deleteUnpublishedVernacularNames = false,
  }: {
    user: ArenaUser
    surveyId: number
    taxonomyUuid: ArenaUuid
    langCodes: string[]
    deleteUnpublishedVernacularNames?: boolean
  },
  client: DbClient = db
): Promise<ArenaTaxonomy> =>
  client.tx(async (t) => {
    const langCodesUnique = [...new Set(langCodes ?? [])]
    TaxonomyManager.checkTaxonomyProp(Taxonomy.keysProps.vernacularLanguageCodes, langCodesUnique)
    const taxonomy = await TaxonomyRepository.fetchTaxonomyByUuid(surveyId, taxonomyUuid, true, t)
    const langCodesRemoved = Taxonomy.getVernacularLanguageCodes(taxonomy).filter(
      (lang) => !langCodesUnique.includes(lang)
    )
    if (langCodesRemoved.length > 0) {
      await checkRemovedLanguages(
        { surveyId, taxonomyUuid, langs: langCodesRemoved, deleteUnpublishedVernacularNames },
        t
      )
      await TaxonomyRepository.deleteDraftVernacularNamesByLangs({ surveyId, taxonomyUuid, langs: langCodesRemoved }, t)
    }
    await TaxonomyManager.updateTaxonomyProp(
      user,
      surveyId,
      taxonomyUuid,
      Taxonomy.keysProps.vernacularLanguageCodes,
      langCodesUnique,
      false,
      t
    )
    return TaxonomyRepository.fetchTaxonomyByUuid(surveyId, taxonomyUuid, true, t)
  })
