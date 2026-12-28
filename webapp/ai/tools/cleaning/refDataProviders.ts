import type { ArenaUuid } from '@openforis/arena-core'

import * as CategoryItem from '@core/survey/categoryItem'
import * as Survey from '@core/survey/survey'
import * as Taxon from '@core/survey/taxon'

import type { CleaningApi } from './cleaningApi'

/**
 * Returns the first item whose value of `getText` equals `text` (case-insensitive when asked).
 * @param {object[]} items - Candidates.
 * @param {Function} getText - Reads the compared text.
 * @param {string} text - Searched text.
 * @param {boolean} [ignoreCase] - Whether the comparison ignores case.
 * @returns {object|null} The item.
 */
const findExact = (items: any[], getText: (item: any) => string, text: string, ignoreCase = false): any => {
  const normalize = (value: string) => (ignoreCase ? value.trim().toLowerCase() : value.trim())
  return items.find((item) => normalize(getText(item) ?? '') === normalize(text)) ?? null
}

/**
 * Creates the category item and taxon providers used by the parser and the preview in the browser.
 * Items and taxa found through the API are kept, so the validation of the preview finds them by uuid.
 * @param {object} params - Parameters.
 * @param {CleaningApi} params.api - Cleaning API.
 * @param {AbortSignal} [params.signal] - Aborts the lookups.
 * @returns {{categoryItemProvider: object, taxonProvider: object}} The providers.
 */
export const createRefDataProviders = ({
  api,
  surveyId,
  signal,
}: {
  api: CleaningApi
  surveyId: number
  signal?: AbortSignal
}) => {
  const itemsByUuid = new Map<ArenaUuid, any>()
  const taxaByUuid = new Map<ArenaUuid, any>()
  const lookups = new Map<string, Promise<any>>()

  // one request per distinct lookup (many edits share a code); a failed one is dropped so a retry asks again
  const lookupOnce = (key: unknown[], load: () => Promise<any>): Promise<any> => {
    const cacheKey = JSON.stringify(key)
    let promise = lookups.get(cacheKey)
    if (!promise) {
      promise = load()
      lookups.set(cacheKey, promise)
      promise.catch(() => lookups.delete(cacheKey))
    }
    return promise
  }

  const findTaxon = (
    taxonomyUuid: ArenaUuid,
    filterProp: 'code' | 'scientificName',
    filterValue: string,
    getText: (taxon: any) => string
  ) =>
    lookupOnce(['taxon', taxonomyUuid, filterProp, filterValue], async () => {
      const taxa = await api.findTaxa({ surveyId, taxonomyUuid, filterProp, filterValue, signal })
      const taxon = findExact(taxa, getText, filterValue, true)
      if (taxon) taxaByUuid.set(taxon.uuid, taxon)
      return taxon
    })

  const categoryItemProvider = {
    /**
     * Finds an item by its codes, one level at a time (the items API searches by code under a parent).
     * @param {object} params - Parameters.
     * @param {string[]} params.codePaths - Codes, top-down.
     * @returns {Promise<object|null>} The item.
     */
    getItemByCodePaths: async ({ categoryUuid, codePaths }: { categoryUuid: ArenaUuid; codePaths: string[] }) => {
      let item: any = null
      for (const code of codePaths) {
        const parentUuid = item?.uuid ?? null
        item = await lookupOnce(['item', categoryUuid, parentUuid, code], async () =>
          findExact(
            await api.fetchCategoryItems({ surveyId, categoryUuid, parentUuid, search: code, signal }),
            CategoryItem.getCode,
            code
          )
        )
        if (!item) return null
        itemsByUuid.set(item.uuid, item)
      }
      return item
    },
    /**
     * Finds an item by uuid: the survey index, then the items found before.
     * @returns {Promise<object|null>} The item.
     */
    getItemByUuid: ({ survey, itemUuid }: { survey: any; itemUuid: ArenaUuid }) =>
      Promise.resolve(Survey.getCategoryItemByUuid(itemUuid)(survey) ?? itemsByUuid.get(itemUuid) ?? null),
    /**
     * Lists the items under a parent (entity enumeration only; not used by attribute edits).
     * @returns {Promise<object[]>} The items.
     */
    getItems: async ({
      categoryUuid,
      parentItemUuid,
    }: {
      categoryUuid: ArenaUuid
      parentItemUuid?: ArenaUuid | null
    }) => api.fetchCategoryItems({ surveyId, categoryUuid, parentUuid: parentItemUuid ?? null, search: '', signal }),
  }

  const taxonProvider = {
    /**
     * Finds a taxon by its code (exact, case-insensitive).
     * @param {object} params - Parameters.
     * @param {string} params.taxonCode - Code.
     * @returns {Promise<object|null>} The taxon.
     */
    getTaxonByCode: async ({ taxonomyUuid, taxonCode }: { taxonomyUuid: ArenaUuid; taxonCode: string }) =>
      findTaxon(taxonomyUuid, 'code', taxonCode, Taxon.getCode),
    /**
     * Finds a taxon by its scientific name (exact, case-insensitive).
     * @returns {Promise<object|null>} The taxon.
     */
    findTaxonByScientificName: async ({
      taxonomyUuid,
      scientificName,
    }: {
      taxonomyUuid: ArenaUuid
      scientificName: string
    }) => findTaxon(taxonomyUuid, 'scientificName', scientificName, Taxon.getScientificName),
    /**
     * Finds a taxon by uuid: the survey index, then the taxa found before.
     * @returns {Promise<object|null>} The taxon.
     */
    getTaxonByUuid: ({ survey, taxonUuid }: { survey: any; taxonUuid: ArenaUuid }) =>
      Promise.resolve(Survey.getTaxonByUuid(taxonUuid)(survey) ?? taxaByUuid.get(taxonUuid) ?? null),
  }

  return { categoryItemProvider, taxonProvider }
}
