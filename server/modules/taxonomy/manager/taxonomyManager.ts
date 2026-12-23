import type { ArenaTaxon, ArenaTaxonomy, ArenaUser, ArenaUuid } from '@openforis/arena-core'

import * as ActivityLog from '@common/activityLog/activityLog'
import { languageCodesISO639part2 } from '@core/app/languages'
import * as A from '@core/arena'
import * as ObjectUtils from '@core/objectUtils'
import * as StringUtils from '@core/stringUtils'
import { checkCloneFromSurveyDuplicate } from '@core/survey/cloneFromSurveyDuplicateCheck'
import type { ExtraPropDefItem } from '@core/survey/extraPropDef'
import { ExtraPropDef } from '@core/survey/extraPropDef'
import { ExtraPropDefsUpdater } from '@core/survey/extraPropDefsUpdater'
import { checkMetaItemNameNotDuplicate } from '@core/survey/metaItemNameValidator'
import * as Taxon from '@core/survey/taxon'
import * as Taxonomy from '@core/survey/taxonomy'
import SystemError, { StatusCodes } from '@core/systemError'
import * as Validation from '@core/validation/validation'
import * as Validator from '@core/validation/validator'
import { db, DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'
import * as ActivityLogRepository from '@server/modules/activityLog/repository/activityLogRepository'
import { markSurveyDraft } from '@server/modules/survey/repository/surveyRepository'
import {
  publishSurveySchemaTableProps,
  unpublishSurveySchemaTableProps,
} from '@server/modules/survey/repository/surveySchemaRepositoryUtils'
import * as TaxonomyRepository from '../repository/taxonomyRepository'
import * as TaxonomyValidator from '../taxonomyValidator'

// vernacular language codes and extra prop names are used as export column names and in expressions:
// check them before saving

/**
 * Throws a bad request error if the prop value contains vernacular language codes not in the ISO 639-2 list
 * or invalid names (taxonomy name or extra prop names).
 * @param {!string} key - The key of the taxonomy prop.
 * @param {unknown} value - The value of the taxonomy prop.
 */
export const checkTaxonomyProp = (key: string, value: unknown) => {
  if (key === Taxonomy.keysProps.vernacularLanguageCodes) {
    const langsInvalid = [value ?? []]
      .flat()
      .filter((lang) => !languageCodesISO639part2.includes(lang as string))
      .map((lang) => (typeof lang === 'string' ? lang : JSON.stringify(lang)))
    if (langsInvalid.length > 0) {
      throw new SystemError('survey.languageCodeInvalid', { lang: langsInvalid.join(', ') }, StatusCodes.BAD_REQUEST)
    }
  } else if (key === Taxonomy.keysProps.name) {
    Validator.checkNamesAreValid([value])
  } else if (key === Taxonomy.keysProps.extraPropsDefs) {
    Validator.checkNamesAreValid(Object.keys(value ?? {}))
  }
}

/**
 * Throws a bad request error if the taxonomy has invalid vernacular language codes or extra prop names.
 * @param {!object} taxonomy - The taxonomy to check.
 */
export const checkTaxonomy = (taxonomy: ArenaTaxonomy) => {
  for (const [key, value] of ObjectUtils.getPropsAndPropsDraftEntries(taxonomy)) {
    checkTaxonomyProp(key, value)
  }
}

/**
 * Throws a bad request error if another taxonomy in the survey has the same (draft) name; blank names are not checked.
 */
export const checkTaxonomyNameNotDuplicate = async (
  { surveyId, taxonomyUuid, name }: { surveyId: number; taxonomyUuid: ArenaUuid; name: unknown },
  client: DbClient = db
): Promise<void> => {
  // blank names are not checked: no need to fetch the items
  if (typeof name !== 'string' || StringUtils.isBlank(name)) return
  const taxonomies = await TaxonomyRepository.fetchTaxonomiesBySurveyId({ surveyId, draft: true }, client)
  checkMetaItemNameNotDuplicate({
    items: taxonomies,
    getName: Taxonomy.getName,
    name,
    uuid: taxonomyUuid,
    errorKey: Validation.messageKeys.taxonomyImport.nameDuplicate,
  })
}

/**.
 * ====== CREATE
 *
 * @param root0
 * @param root0.user
 * @param root0.surveyId
 * @param root0.taxonomy
 * @param root0.addLogs
 * @param root0.system
 * @param root0.backup
 * @param client
 */
export const insertTaxonomy = async (
  {
    user,
    surveyId,
    taxonomy,
    addLogs = true,
    system = false,
    backup = false,
  }: {
    user: ArenaUser
    surveyId: number
    taxonomy: ArenaTaxonomy
    addLogs?: boolean
    system?: boolean
    backup?: boolean
  },
  client: DbClient = db
) => {
  // async: an invalid taxonomy must reject, not throw
  checkTaxonomy(taxonomy)
  return await client.tx(async (t) => {
    if (!backup) {
      // a backup restores a whole survey: its names were already checked in the source survey
      await checkTaxonomyNameNotDuplicate(
        { surveyId, taxonomyUuid: Taxonomy.getUuid(taxonomy), name: Taxonomy.getName(taxonomy) },
        t
      )
    }
    const [taxonomyInserted] = await DbUtils.runQueries(t, [
      () => TaxonomyRepository.insertTaxonomy({ surveyId, taxonomy, backup }, t),
      ...(addLogs
        ? [() => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.taxonomyCreate, taxonomy, system, t)]
        : []),
    ])
    return validateTaxonomy(surveyId, [], taxonomyInserted, true, t)
  })
}

export const insertTaxa = ({
  user,
  surveyId,
  taxa,
  addLogs = true,
  backup = false,
  client = db,
}: {
  user: ArenaUser
  surveyId: number
  taxa: ArenaTaxon[]
  addLogs?: boolean
  backup?: boolean
  client?: DbClient
}) =>
  client.tx((t) =>
    DbUtils.runQueries(t, [
      () => TaxonomyRepository.insertTaxa({ surveyId, taxa, backup, client: t }),
      ...(addLogs
        ? [
            () =>
              ActivityLogRepository.insertMany(
                user,
                surveyId,
                taxa.map((taxon) => ActivityLog.newActivity(ActivityLog.type.taxonInsert, taxon, true)),
                t
              ),
          ]
        : []),
    ])
  )

/**
 * Clones a taxonomy (taxa and vernacular names included) from another survey into the given survey.
 * Taxonomy, taxon and vernacular name uuids are preserved: each survey lives in its own db schema,
 * so there is no risk of uuid collision. Taxa and vernacular names are cloned with a single
 * INSERT...SELECT statement per table, entirely on the db side, to avoid loading potentially large
 * taxa collections into memory.
 * @param {!object} params - The parameters.
 * @param {!object} params.user - The user performing this operation.
 * @param {!number} params.sourceSurveyId - The id of the survey the taxonomy is cloned from.
 * @param {!string} params.sourceTaxonomyUuid - The uuid of the taxonomy to clone.
 * @param {!number} params.targetSurveyId - The id of the survey the taxonomy is cloned into.
 * @returns {Promise<Taxonomy>} - The cloned taxonomy.
 */
export const cloneTaxonomyFromSurvey = (
  {
    user,
    sourceSurveyId,
    sourceTaxonomyUuid,
    targetSurveyId,
  }: { user: ArenaUser; sourceSurveyId: number; sourceTaxonomyUuid: ArenaUuid; targetSurveyId: number },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const sourceTaxonomy = await TaxonomyRepository.fetchTaxonomyByUuid(sourceSurveyId, sourceTaxonomyUuid, true, t)
    if (!sourceTaxonomy) {
      throw new Error(`Taxonomy with uuid ${sourceTaxonomyUuid} not found in survey ${sourceSurveyId}`)
    }
    const taxonomyName = Taxonomy.getName(sourceTaxonomy)

    const targetTaxonomies = await TaxonomyRepository.fetchTaxonomiesBySurveyId(
      { surveyId: targetSurveyId, draft: true },
      t
    )

    const duplicateCheck = checkCloneFromSurveyDuplicate({
      targetSurveyItems: targetTaxonomies,
      sourceItem: sourceTaxonomy,
      getUuid: Taxonomy.getUuid,
      getName: Taxonomy.getName,
      uuidDuplicateErrorKey: 'validationErrors:taxonomyImport.uuidDuplicate',
      nameDuplicateErrorKey: 'validationErrors:taxonomyImport.nameDuplicate',
    })
    if (duplicateCheck) {
      throw new SystemError(duplicateCheck.key, duplicateCheck.params)
    }

    await TaxonomyRepository.cloneTaxonomyFromSurvey(
      { sourceSurveyId, targetSurveyId, taxonomyUuid: sourceTaxonomyUuid },
      t
    )

    const logContent = {
      [ActivityLog.keysContent.uuid]: sourceTaxonomyUuid,
      [ActivityLog.keysContent.taxonomyName]: taxonomyName,
    }
    await DbUtils.runQueries(t, [
      () => markSurveyDraft(targetSurveyId, t),
      () => ActivityLogRepository.insert(user, targetSurveyId, ActivityLog.type.taxonomyCreate, logContent, false, t),
    ])

    const taxonomyCloned = await TaxonomyRepository.fetchTaxonomyByUuid(targetSurveyId, sourceTaxonomyUuid, true, t)
    return validateTaxonomy(targetSurveyId, [], taxonomyCloned, true, t)
  })

/**.
 * ====== READ
 *
 * @param root0
 * @param root0.surveyId
 * @param root0.draft
 * @param root0.validate
 * @param root0.backup
 * @param root0.includeHasItemImages
 * @param root0.limit
 * @param root0.offset
 * @param root0.search
 * @param client
 */
export const fetchTaxonomiesBySurveyId = async (
  {
    surveyId,
    draft = false,
    validate = false,
    backup = false,
    includeHasItemImages = false,
    limit = null,
    offset = 0,
    search = null,
  }: {
    surveyId: number
    draft?: boolean
    validate?: boolean
    backup?: boolean
    includeHasItemImages?: boolean
    limit?: number | null
    offset?: number
    search?: string | null
  },
  client: DbClient = db
) => {
  const taxonomies = await TaxonomyRepository.fetchTaxonomiesBySurveyId(
    { surveyId, draft, backup, includeHasItemImages, limit, offset, search },
    client
  )

  return validate
    ? DbUtils.runQueries(
        client,
        taxonomies.map((taxonomy) => () => validateTaxonomy(surveyId, taxonomies, taxonomy, draft, client))
      )
    : taxonomies
}

export const { countTaxonomiesBySurveyId, countTaxaBySurveyId, countTaxaByTaxonomyUuid, countTaxa } = TaxonomyRepository

const validateTaxonomy = async (
  surveyId: number,
  taxonomies: ArenaTaxonomy[],
  taxonomy: ArenaTaxonomy,
  draft: boolean,
  client: DbClient = db
) => {
  const taxaCount = await TaxonomyRepository.countTaxaByTaxonomyUuid(
    surveyId,
    Taxonomy.getUuid(taxonomy),
    draft,
    client
  )

  return {
    ...taxonomy,
    validation: await TaxonomyValidator.validateTaxonomy(taxonomies || [], taxonomy, taxaCount),
  }
}

export const fetchTaxonomyByUuid = async (
  surveyId: number,
  taxonomyUuid: ArenaUuid,
  draft: boolean = false,
  validate = false,
  client: DbClient = db
) => {
  const taxonomy = await TaxonomyRepository.fetchTaxonomyByUuid(surveyId, taxonomyUuid, draft, client)

  if (validate) {
    const taxonomies = await TaxonomyRepository.fetchTaxonomiesBySurveyId({ surveyId, draft }, client)
    return validateTaxonomy(surveyId, taxonomies, taxonomy, draft, client)
  }

  return taxonomy
}

const associateSingleVernacularNamesToTaxa = async (
  {
    surveyId,
    taxonomyUuid,
    taxa,
    draft,
  }: { surveyId: number; taxonomyUuid: ArenaUuid; taxa: ArenaTaxon[]; draft: boolean },
  client: DbClient
) => {
  const result = []
  for (const taxon of taxa) {
    const taxonUuid = Taxon.getUuid(taxon)
    const taxaWithVernacularNames = /* NOSONAR */ await TaxonomyRepository.fetchTaxaWithVernacularNamesByTaxonUuid(
      { surveyId, taxonomyUuid, taxonUuid, draft },
      client
    )
    const taxonUpdated = taxaWithVernacularNames.length === 1 ? taxaWithVernacularNames[0] : taxon
    result.push(taxonUpdated)
  }
  return result
}

const prepareTaxaAsResult = ({
  surveyId,
  taxonomyUuid,
  taxa,
  includeUnlUnk,
  includeVerancularNameIfSingle,
  draft,
  client,
}: {
  surveyId: number
  taxonomyUuid: ArenaUuid
  taxa: ArenaTaxon[]
  includeUnlUnk: boolean
  includeVerancularNameIfSingle: boolean
  draft: boolean
  client: DbClient
}) => {
  if (taxa.length > 0 || !includeUnlUnk) {
    if (includeVerancularNameIfSingle) {
      return associateSingleVernacularNamesToTaxa({ surveyId, taxonomyUuid, taxa, draft }, client)
    }
    return Promise.resolve(taxa)
  }
  return DbUtils.runQueries(client, [
    () => TaxonomyRepository.fetchTaxonByCode(surveyId, taxonomyUuid, Taxon.unknownCode, draft, client),
    () => TaxonomyRepository.fetchTaxonByCode(surveyId, taxonomyUuid, Taxon.unlistedCode, draft, client),
  ])
}

export const findTaxaByCode = async (
  {
    surveyId,
    taxonomyUuid,
    filterValue,
    draft = false,
    includeUnlUnk = false,
    includeVerancularNameIfSingle = false,
  }: {
    surveyId: number
    taxonomyUuid: ArenaUuid
    filterValue: string
    draft?: boolean
    includeUnlUnk?: boolean
    includeVerancularNameIfSingle?: boolean
  },
  client: DbClient = db
) => {
  const taxa = await TaxonomyRepository.findTaxaByCode(surveyId, taxonomyUuid, filterValue, draft, client)
  return prepareTaxaAsResult({
    surveyId,
    taxonomyUuid,
    taxa,
    includeUnlUnk,
    includeVerancularNameIfSingle,
    draft,
    client,
  })
}

export const findTaxaByScientificName = async (
  {
    surveyId,
    taxonomyUuid,
    filterValue,
    draft = false,
    includeUnlUnk = false,
    includeVerancularNameIfSingle = false,
  }: {
    surveyId: number
    taxonomyUuid: ArenaUuid
    filterValue: string
    draft?: boolean
    includeUnlUnk?: boolean
    includeVerancularNameIfSingle?: boolean
  },
  client: DbClient = db
) => {
  const taxa = await TaxonomyRepository.findTaxaByScientificName(surveyId, taxonomyUuid, filterValue, draft, client)
  return prepareTaxaAsResult({
    surveyId,
    taxonomyUuid,
    taxa,
    includeUnlUnk,
    includeVerancularNameIfSingle,
    draft,
    client,
  })
}

export const findTaxaByCodeOrScientificName = async (
  {
    surveyId,
    taxonomyUuid,
    filterValue,
    draft = false,
    includeUnlUnk = false,
    includeVerancularNameIfSingle = false,
  }: {
    surveyId: number
    taxonomyUuid: ArenaUuid
    filterValue: string
    draft?: boolean
    includeUnlUnk?: boolean
    includeVerancularNameIfSingle?: boolean
  },
  client: DbClient = db
) => {
  const taxa = await TaxonomyRepository.findTaxaByCodeOrScientificName(
    surveyId,
    taxonomyUuid,
    filterValue,
    draft,
    client
  )
  return prepareTaxaAsResult({
    surveyId,
    taxonomyUuid,
    taxa,
    includeUnlUnk,
    includeVerancularNameIfSingle,
    draft,
    client,
  })
}

export const findTaxaByVernacularName = async (
  {
    surveyId,
    taxonomyUuid,
    filterValue,
    draft = false,
    includeUnlUnk = false,
    includeVerancularNameIfSingle = false,
  }: {
    surveyId: number
    taxonomyUuid: ArenaUuid
    filterValue: string
    draft?: boolean
    includeUnlUnk?: boolean
    includeVerancularNameIfSingle?: boolean
  },
  client: DbClient = db
) => {
  const taxa = await TaxonomyRepository.findTaxaByVernacularName(surveyId, taxonomyUuid, filterValue, draft, client)
  return prepareTaxaAsResult({
    surveyId,
    taxonomyUuid,
    taxa,
    includeUnlUnk,
    includeVerancularNameIfSingle,
    draft,
    client,
  })
}

export const { fetchTaxonByUuid, fetchTaxonByCode, fetchTaxonVernacularNameByUuid, fetchTaxaWithVernacularNames } =
  TaxonomyRepository

export const fetchTaxaWithVernacularNamesStream = async (surveyId: number, taxonomyUuid: ArenaUuid, draft: boolean) => {
  const taxonomy = await fetchTaxonomyByUuid(surveyId, taxonomyUuid, draft)
  const vernacularLangCodes = Taxonomy.getVernacularLanguageCodes(taxonomy)
  const extraPropsDefs = Taxonomy.getExtraPropsDefs(taxonomy)
  return {
    taxonomy,
    taxaStream: TaxonomyRepository.fetchTaxaWithVernacularNamesStream({
      surveyId,
      taxonomyUuid,
      vernacularLangCodes,
      extraPropsDefs,
      draft,
    }),
  }
}

// ====== UPDATE

const allTaxonomyRelatedTables = ['taxonomy', 'taxon', 'taxon_vernacular_name']

export const publishTaxonomiesProps = (surveyId: number, client: DbClient = db) =>
  client.tx((t) =>
    DbUtils.runQueries(
      t,
      allTaxonomyRelatedTables.map((table) => () => publishSurveySchemaTableProps(surveyId, table, t))
    )
  )

export const unpublishTaxonomiesProps = (surveyId: number, client: DbClient = db) =>
  client.tx((t) =>
    DbUtils.runQueries(
      t,
      allTaxonomyRelatedTables.map((table) => () => unpublishSurveySchemaTableProps(surveyId, table, t))
    )
  )

export const updateTaxonomyProp = async (
  user: ArenaUser,
  surveyId: number,
  taxonomyUuid: ArenaUuid,
  key: string,
  value: unknown,
  system = false,
  client: DbClient = db
) => {
  // async: an invalid prop must reject, not throw
  checkTaxonomyProp(key, value)
  return await client.tx(async (t) => {
    if (key === Taxonomy.keysProps.name) {
      await checkTaxonomyNameNotDuplicate({ surveyId, taxonomyUuid, name: value }, t)
    }
    return (
      await DbUtils.runQueries(t, [
        () => TaxonomyRepository.updateTaxonomyProp(surveyId, taxonomyUuid, key, value, t),
        () => markSurveyDraft(surveyId, t),
        () =>
          ActivityLogRepository.insert(
            user,
            surveyId,
            ActivityLog.type.taxonomyPropUpdate,
            {
              [ActivityLog.keysContent.uuid]: taxonomyUuid,
              [ActivityLog.keysContent.key]: key,
              [ActivityLog.keysContent.value]: value,
            },
            system,
            t
          ),
      ])
    )[0]
  })
}

export const updateTaxonAndVernacularNames = (
  user: ArenaUser,
  surveyId: number,
  taxon: ArenaTaxon,
  client: DbClient = db
) =>
  client.tx((t) =>
    DbUtils.runQueries(t, [
      () => TaxonomyRepository.updateTaxonAndVernacularNames(surveyId, taxon, t),
      () => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.taxonUpdate, taxon, true, t),
    ])
  )

export const updateTaxa = (user: ArenaUser, surveyId: number, taxa: ArenaTaxon[], client: DbClient = db) =>
  client.tx((t) =>
    DbUtils.runQueries(t, [
      () => TaxonomyRepository.updateTaxa(surveyId, taxa, t),
      () =>
        ActivityLogRepository.insertMany(
          user,
          surveyId,
          taxa.map((taxon) => ActivityLog.newActivity(ActivityLog.type.taxonUpdate, taxon, true)),
          t
        ),
    ])
  )

const _updateTaxaExtraDefProp = async (
  {
    surveyId,
    taxonomyUuid,
    propName,
    extraPropDef,
    deleted,
  }: {
    surveyId: number
    taxonomyUuid: ArenaUuid
    propName: string
    extraPropDef: ExtraPropDefItem | null
    deleted: boolean
  },
  t: DbClient
) => {
  const taxa = await TaxonomyRepository.fetchTaxa({ surveyId, taxonomyUuid, draft: true }, t)
  if (taxa.length === 0) return

  const taxaUpdated = []
  taxa.forEach((taxon) => {
    if (A.isNil(Taxon.getExtraProp(propName)(taxon))) return

    const taxonUpdated = deleted
      ? Taxon.dissocExtraProp(propName)(taxon)
      : Taxon.renameExtraProp({ nameOld: propName, nameNew: ExtraPropDef.getName(extraPropDef) })(taxon)

    taxaUpdated.push(taxonUpdated)
  })
  if (taxaUpdated.length > 0) {
    await TaxonomyRepository.updateTaxaProps({ surveyId, taxa: taxaUpdated }, t)
  }
}

export const updateTaxonomyExtraPropDef = (
  {
    user,
    surveyId,
    taxonomyUuid,
    propName,
    extraPropDef = null,
    deleted = false,
  }: {
    user: ArenaUser
    surveyId: number
    taxonomyUuid: ArenaUuid
    propName: string
    extraPropDef?: ExtraPropDefItem | null
    deleted?: boolean
  },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const taxonomy = await TaxonomyRepository.fetchTaxonomyByUuid(surveyId, taxonomyUuid, true, t)

    const extraPropName = deleted ? null : ExtraPropDef.getName(extraPropDef)
    if (extraPropName && Taxonomy.isExtraPropNameReserved(extraPropName)) {
      throw new SystemError('taxonomyEdit.extraPropNameReserved', { name: extraPropName }, StatusCodes.BAD_REQUEST)
    }
    const extraPropDefs = Taxonomy.getExtraPropsDefs(taxonomy)
    const extraPropDefsToStore = await ExtraPropDefsUpdater.updateOrDeleteExtraDef({
      extraPropDefs,
      propName,
      extraPropDef,
      deleted,
    })
    // update the taxa values (nothing to do for a new extra prop)
    if (propName && (deleted || propName !== ExtraPropDef.getName(extraPropDef))) {
      await _updateTaxaExtraDefProp({ surveyId, taxonomyUuid, propName, extraPropDef, deleted }, t)
    }

    return updateTaxonomyProp(
      user,
      surveyId,
      taxonomyUuid,
      Taxonomy.keysProps.extraPropsDefs,
      extraPropDefsToStore,
      false,
      t
    )
  })

// ============== DELETE

export const deleteTaxonomy = (
  {
    user,
    surveyId,
    taxonomyUuid,
    onlyIfEmpty = false,
  }: { user: ArenaUser; surveyId: number; taxonomyUuid: ArenaUuid; onlyIfEmpty?: boolean },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    if (onlyIfEmpty) {
      const draft = true
      const validate = false
      const taxonomyOld = await fetchTaxonomyByUuid(surveyId, taxonomyUuid, draft, validate, t)
      const taxaCount = await TaxonomyRepository.countTaxaByTaxonomyUuid(surveyId, taxonomyUuid, draft, t)
      const taxonomyEmpty = Taxonomy.isEmpty(taxonomyOld) && taxaCount === 0
      if (!taxonomyEmpty) return false
    }
    const taxonomy = await TaxonomyRepository.deleteTaxonomy(surveyId, taxonomyUuid, t)
    const logContent = {
      [ActivityLog.keysContent.uuid]: taxonomyUuid,
      [ActivityLog.keysContent.taxonomyName]: Taxonomy.getName(taxonomy),
    }
    await DbUtils.runQueries(t, [
      () => markSurveyDraft(surveyId, t),
      () => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.taxonomyDelete, logContent, false, t),
    ])
    return true
  })

export const deleteDraftTaxaByTaxonomyUuid = (
  user: ArenaUser,
  surveyId: number,
  taxonomyUuid: ArenaUuid,
  t: DbClient
) =>
  DbUtils.runQueries(t, [
    () => TaxonomyRepository.deleteDraftTaxaByTaxonomyUuid(surveyId, taxonomyUuid, t),
    () =>
      ActivityLogRepository.insert(
        user,
        surveyId,
        ActivityLog.type.taxonomyTaxaDelete,
        { [ActivityLog.keysContent.uuid]: taxonomyUuid },
        true,
        t
      ),
  ])
