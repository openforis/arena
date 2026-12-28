import type { ArenaTaxon, ArenaUuid } from '@openforis/arena-core'

import { ExtraPropDef } from '@core/survey/extraPropDef'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as Taxon from '@core/survey/taxon'
import * as Taxonomy from '@core/survey/taxonomy'
import * as TaxonVernacularName from '@core/survey/taxonVernacularName'
import * as Validation from '@core/validation/validation'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as TaxonEditManager from '@server/modules/taxonomy/manager/taxonEditManager'
import * as TaxonomyManager from '@server/modules/taxonomy/manager/taxonomyManager'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

import * as TaxonomyUtils from './_taxonomy/taxonomyUtils'

const taxonomyName = 'species_list'

let survey = null
let surveyId: number = null
let taxonomyUuid: ArenaUuid = null

const fetchTaxa = (): Promise<ArenaTaxon[]> =>
  TaxonomyManager.fetchTaxaWithVernacularNames({ surveyId, taxonomyUuid, draft: true })

const fetchCodes = async () => (await fetchTaxa()).map(Taxon.getCode)

const fetchTaxonByCode = (code: string) => TaxonomyUtils.fetchTaxonByCode(surveyId, taxonomyUuid, code, true)

const newTaxonInput = ({ code, scientificName, family = 'Fam', genus = 'Gen', vernacularNames = {} }) => ({
  taxonomyUuid,
  props: { code, family, genus, scientificName },
  vernacularNames,
})

const getFieldErrorKeys = (validation, field: string) =>
  Validation.getErrors(Validation.getFieldValidation(field)(validation)).map((error) => error.key)

describe('Taxon edit test', () => {
  beforeAll(async () => {
    const user = getContextUser()
    survey = await SB.survey(user, SB.entity('cluster', SB.attribute('cluster_no', NodeDef.nodeDefType.integer).key()))
      .taxonomies(
        SB.taxonomy(taxonomyName).taxa(
          SB.taxon('OLE/CAP', 'Oleacea', 'Olea', 'Olea capensis'),
          SB.taxon('AFZ/QUA', 'Fabaceae', 'Afzelia', 'Afzelia quanzensis').vernacularName('eng', 'Mahogany'),
          SB.taxon('ALB/GLA', 'Fabaceae', 'Albizia', 'Albizia glaberrima')
        )
      )
      .buildAndStore()
    surveyId = Survey.getId(survey)
    taxonomyUuid = await TaxonomyUtils.fetchTaxonomyUuidByName(surveyId, taxonomyName, true)
    await TaxonomyManager.updateTaxonomyProp(user, surveyId, taxonomyUuid, Taxonomy.keysProps.vernacularLanguageCodes, [
      'eng',
    ])
  })

  afterAll(async () => {
    if (survey) {
      await SurveyManager.deleteSurvey(surveyId)
    }
  })

  test('Insert taxon', async () => {
    const { validation } = await TaxonEditManager.insertTaxon({
      user: getContextUser(),
      surveyId,
      taxon: newTaxonInput({
        code: 'NEW/ONE',
        scientificName: 'Zeta nova',
        vernacularNames: { eng: [TaxonVernacularName.newTaxonVernacularName('eng', 'New one')] },
      }) as ArenaTaxon,
    })
    expect(Validation.isValid(validation)).toBe(true)
    expect(await fetchCodes()).toEqual(['OLE/CAP', 'AFZ/QUA', 'ALB/GLA', 'NEW/ONE'])
    const taxon = await fetchTaxonByCode('NEW/ONE')
    expect(Taxon.getVernacularNamesByLang('eng')(taxon).map(TaxonVernacularName.getName)).toEqual(['New one'])
  })

  test('Validate taxon without saving it (dry run)', async () => {
    const user = getContextUser()
    const { validation: validationValid } = await TaxonEditManager.insertTaxon({
      user,
      surveyId,
      taxon: newTaxonInput({ code: 'DRY/RUN', scientificName: 'Dry run' }) as ArenaTaxon,
      dryRun: true,
    })
    expect(Validation.isValid(validationValid)).toBe(true)
    const { validation: validationDuplicate } = await TaxonEditManager.insertTaxon({
      user,
      surveyId,
      taxon: newTaxonInput({ code: 'NEW/ONE', scientificName: 'Dry run' }) as ArenaTaxon,
      dryRun: true,
    })
    expect(getFieldErrorKeys(validationDuplicate, Taxon.propKeys.code)).toEqual([
      Validation.messageKeys.taxonomyEdit.codeInUse,
    ])
    const taxon = await fetchTaxonByCode('NEW/ONE')
    await TaxonEditManager.updateTaxon({
      user,
      surveyId,
      taxon: { ...taxon, props: { ...Taxon.getProps(taxon), scientificName: 'Changed in dry run' } } as ArenaTaxon,
      dryRun: true,
    })
    expect(await fetchCodes()).toEqual(['OLE/CAP', 'AFZ/QUA', 'ALB/GLA', 'NEW/ONE'])
    expect(Taxon.getScientificName(await fetchTaxonByCode('NEW/ONE'))).toBe('Zeta nova')
  })

  test('Insert taxon with duplicate or reserved code', async () => {
    const user = getContextUser()
    const { validation: validationDuplicate } = await TaxonEditManager.insertTaxon({
      user,
      surveyId,
      taxon: newTaxonInput({ code: 'ole/cap', scientificName: 'Another name' }) as ArenaTaxon,
    })
    expect(getFieldErrorKeys(validationDuplicate, Taxon.propKeys.code)).toEqual([
      Validation.messageKeys.taxonomyEdit.codeInUse,
    ])
    const { validation: validationReserved } = await TaxonEditManager.insertTaxon({
      user,
      surveyId,
      taxon: newTaxonInput({ code: 'UNK', scientificName: 'Olea capensis' }) as ArenaTaxon,
    })
    expect(getFieldErrorKeys(validationReserved, Taxon.propKeys.code)).toEqual([
      Validation.messageKeys.taxonomyEdit.codeReserved,
    ])
    expect(getFieldErrorKeys(validationReserved, Taxon.propKeys.scientificName)).toEqual([
      Validation.messageKeys.taxonomyEdit.scientificNameInUse,
    ])
    expect(await fetchCodes()).toHaveLength(4)
  })

  test('Update published taxon', async () => {
    const user = getContextUser()
    const taxon = await fetchTaxonByCode('AFZ/QUA')
    const taxonInput = {
      ...newTaxonInput({ code: 'CHANGED', scientificName: 'Afzelia changed', family: 'Fabaceae', genus: 'Afzelia' }),
      uuid: Taxon.getUuid(taxon),
      vernacularNames: { eng: [] },
    } as ArenaTaxon
    // published vernacular names cannot be deleted
    const { validation: validationVernacular } = await TaxonEditManager.updateTaxon({
      user,
      surveyId,
      taxon: taxonInput,
    })
    expect(getFieldErrorKeys(validationVernacular, Taxon.keys.vernacularNames)).toEqual([
      Validation.messageKeys.taxonomyEdit.vernacularNamePublishedDeleted,
    ])
    const { validation } = await TaxonEditManager.updateTaxon({
      user,
      surveyId,
      taxon: { ...taxonInput, vernacularNames: Taxon.getVernacularNames(taxon) } as ArenaTaxon,
    })
    expect(Validation.isValid(validation)).toBe(true)
    // the code of a published taxon is kept
    const taxonUpdated = await fetchTaxonByCode('AFZ/QUA')
    expect(Taxon.getScientificName(taxonUpdated)).toBe('Afzelia changed')
    expect(Taxon.getVernacularNamesByLang('eng')(taxonUpdated).map(TaxonVernacularName.getName)).toEqual(['Mahogany'])
  })

  test('Move taxon', async () => {
    const taxon = await fetchTaxonByCode('NEW/ONE')
    await TaxonEditManager.moveTaxon({
      user: getContextUser(),
      surveyId,
      taxonomyUuid,
      taxonUuid: Taxon.getUuid(taxon),
      index: 1,
    })
    expect(await fetchCodes()).toEqual(['OLE/CAP', 'NEW/ONE', 'AFZ/QUA', 'ALB/GLA'])
  })

  test('Sort taxa', async () => {
    const user = getContextUser()
    await TaxonEditManager.sortTaxa({ user, surveyId, taxonomyUuid, sortBy: 'code' })
    expect(await fetchCodes()).toEqual(['AFZ/QUA', 'ALB/GLA', 'NEW/ONE', 'OLE/CAP'])
    await TaxonEditManager.sortTaxa({ user, surveyId, taxonomyUuid, sortBy: 'scientificName' })
    expect(await fetchCodes()).toEqual(['AFZ/QUA', 'ALB/GLA', 'OLE/CAP', 'NEW/ONE'])
  })

  test('Delete taxon', async () => {
    const user = getContextUser()
    const taxonPublished = await fetchTaxonByCode('OLE/CAP')
    await expect(
      TaxonEditManager.deleteTaxon({ user, surveyId, taxonomyUuid, taxonUuid: Taxon.getUuid(taxonPublished) })
    ).rejects.toThrow()
    const taxonNew = await fetchTaxonByCode('NEW/ONE')
    await TaxonEditManager.deleteTaxon({ user, surveyId, taxonomyUuid, taxonUuid: Taxon.getUuid(taxonNew) })
    expect(await fetchCodes()).toEqual(['AFZ/QUA', 'ALB/GLA', 'OLE/CAP'])
  })

  test('Add and remove vernacular name languages', async () => {
    const user = getContextUser()
    const taxonomy = await TaxonEditManager.updateVernacularLanguageCodes({
      user,
      surveyId,
      taxonomyUuid,
      langCodes: ['eng', 'swa'],
    })
    expect(Taxonomy.getVernacularLanguageCodes(taxonomy)).toEqual(['eng', 'swa'])
    // swa is not used: it can be removed
    const taxonomyUpdated = await TaxonEditManager.updateVernacularLanguageCodes({
      user,
      surveyId,
      taxonomyUuid,
      langCodes: ['eng'],
    })
    expect(Taxonomy.getVernacularLanguageCodes(taxonomyUpdated)).toEqual(['eng'])
    // eng is used by the published vernacular names of AFZ/QUA: it cannot be removed, also deleting the unpublished names
    await expect(
      TaxonEditManager.updateVernacularLanguageCodes({
        user,
        surveyId,
        taxonomyUuid,
        langCodes: [],
        deleteUnpublishedVernacularNames: true,
      })
    ).rejects.toThrow()
    // invalid language code
    await expect(
      TaxonEditManager.updateVernacularLanguageCodes({ user, surveyId, taxonomyUuid, langCodes: ['eng', 'xxxx'] })
    ).rejects.toThrow()
  })

  test('Remove a vernacular name language used only by unpublished names', async () => {
    const user = getContextUser()
    await TaxonEditManager.updateVernacularLanguageCodes({ user, surveyId, taxonomyUuid, langCodes: ['eng', 'fra'] })
    const taxon = await fetchTaxonByCode('ALB/GLA')
    await TaxonEditManager.updateTaxon({
      user,
      surveyId,
      taxon: {
        ...taxon,
        vernacularNames: { fra: [TaxonVernacularName.newTaxonVernacularName('fra', 'Albizia lisse')] },
      } as ArenaTaxon,
    })
    expect(await TaxonEditManager.countVernacularNamesByLang({ surveyId, taxonomyUuid, lang: 'fra' })).toEqual({
      total: 1,
      published: 0,
    })
    // the unpublished names are deleted with the language only if requested
    await expect(
      TaxonEditManager.updateVernacularLanguageCodes({ user, surveyId, taxonomyUuid, langCodes: ['eng'] })
    ).rejects.toThrow()
    const taxonomy = await TaxonEditManager.updateVernacularLanguageCodes({
      user,
      surveyId,
      taxonomyUuid,
      langCodes: ['eng'],
      deleteUnpublishedVernacularNames: true,
    })
    expect(Taxonomy.getVernacularLanguageCodes(taxonomy)).toEqual(['eng'])
    expect(await TaxonEditManager.countVernacularNamesByLang({ surveyId, taxonomyUuid, lang: 'fra' })).toEqual({
      total: 0,
      published: 0,
    })
  })

  test('Add extra prop def', async () => {
    const user = getContextUser()
    const newExtraPropDef = (name: string) => ({
      ...ExtraPropDef.newItem({ dataType: ExtraPropDef.dataTypes.number }),
      name,
    })
    const taxonomy = await TaxonomyManager.updateTaxonomyExtraPropDef({
      user,
      surveyId,
      taxonomyUuid,
      propName: undefined,
      extraPropDef: newExtraPropDef('wood_density'),
    })
    expect(Taxonomy.getExtraPropKeys(taxonomy)).toEqual(['wood_density'])
    // names of the taxa file columns and language codes are reserved
    const addExtraPropDef = (name: string) =>
      TaxonomyManager.updateTaxonomyExtraPropDef({
        user,
        surveyId,
        taxonomyUuid,
        propName: undefined,
        extraPropDef: newExtraPropDef(name),
      })
    await expect(addExtraPropDef('genus')).rejects.toThrow()
    await expect(addExtraPropDef('eng')).rejects.toThrow()
  })
})
