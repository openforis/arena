import type { ArenaTaxonomy } from '@openforis/arena-core'

import { languageCodesISO639part2 } from '@core/app/languages'
import * as A from '@core/arena'
import * as ObjectUtils from '@core/objectUtils'
import * as StringUtils from '@core/stringUtils'
import { uuidv4 } from '@core/uuid'

import { ExtraPropDef, ExtraPropDefItem, ExtraPropDefItems } from './extraPropDef'

export const keys = {
  // not stored in db
  taxaCount: 'taxaCount',
  hasItemImages: 'hasItemImages', // populated only in the taxonomies list
}

export const keysProps = {
  name: ObjectUtils.keys.name,
  descriptions: ObjectUtils.keysProps.descriptions,
  vernacularLanguageCodes: 'vernacularLanguageCodes',
  extraPropsDefs: 'extraPropsDefs',
}

export const maxTaxaInIndex = 1000

// vernacular name "language" of the synonyms (Latin)
export const vernacularLanguageCodeSynonym = 'lat'

export const isVernacularLanguageCodeSynonym = (lang: string): boolean => lang === vernacularLanguageCodeSynonym

// columns of the taxa import / export files (the other ones are vernacular name languages or extra props)
export const requiredColumnNames = ['code', 'scientific_name']
export const fixedColumnNames = [...requiredColumnNames, 'family', 'genus']

/**
 * Returns true if the name cannot be used for an extra prop: it would be read as a fixed column or as a vernacular
 * name language when importing the exported taxa.
 */
export const isExtraPropNameReserved = (name: string): boolean =>
  fixedColumnNames.includes(name) || languageCodesISO639part2.includes(name)

// ====== CREATE
export const newTaxonomy = (props: Record<string, unknown> = {}): ArenaTaxonomy => ({
  [ObjectUtils.keys.uuid]: uuidv4(),
  [ObjectUtils.keys.props]: props,
})

// READ
export const { getProps, getPropsDraft, getPropsAndPropsDraft, getUuid, isPublished } = ObjectUtils
export const getName: (taxonomy: ArenaTaxonomy) => string = ObjectUtils.getProp(keysProps.name, '')
export const { getDescriptions, getDescription } = ObjectUtils
export const getVernacularLanguageCodes: (taxonomy: ArenaTaxonomy) => string[] = ObjectUtils.getProp(
  keysProps.vernacularLanguageCodes,
  []
)
export const getExtraPropsDefs: (taxonomy: ArenaTaxonomy) => ExtraPropDefItems = ObjectUtils.getProp(
  keysProps.extraPropsDefs,
  {}
)
export const getExtraPropKeys = (taxonomy: ArenaTaxonomy): string[] => Object.keys(getExtraPropsDefs(taxonomy))
export const getExtraPropsDefsArray = (taxonomy: ArenaTaxonomy): ExtraPropDefItem[] =>
  ExtraPropDef.extraDefsToArray(getExtraPropsDefs(taxonomy))

export const getTaxaCount = (taxonomy: ArenaTaxonomy): number | undefined => A.prop(keys.taxaCount)(taxonomy)

export const hasItemImages = (taxonomy: ArenaTaxonomy): boolean => A.propOr(false, keys.hasItemImages)(taxonomy)

export const isBigTaxonomy = (taxonomy: ArenaTaxonomy): boolean => getTaxaCount(taxonomy) > maxTaxaInIndex

// UPDATE
export const assocExtraPropsDefs =
  (extraPropsDefs: ExtraPropDefItems) =>
  (taxonomy: ArenaTaxonomy): ArenaTaxonomy =>
    ObjectUtils.setProp(keysProps.extraPropsDefs, extraPropsDefs)(taxonomy)

// UTILS
export const isEmpty = (taxonomy: ArenaTaxonomy): boolean =>
  StringUtils.isBlank(getName(taxonomy)) && A.isEmpty(getDescriptions(taxonomy))
export const hasExtraDefs = (taxonomy: ArenaTaxonomy): boolean => getExtraPropKeys(taxonomy).length > 0
