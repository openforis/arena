import type { ArenaTaxon, ArenaUuid, ArenaVernacularName } from '@openforis/arena-core'

import type { ItemImage } from '@core/survey/itemImage'
import * as Taxon from '@core/survey/taxon'
import * as TaxonVernacularName from '@core/survey/taxonVernacularName'
import { uuidv4 } from '@core/uuid'

// a vernacular name in the form: uuid of the stored name (undefined for a new one)
export type VernacularNameFormItem = {
  key: string
  uuid?: ArenaUuid
  name: string
  published?: boolean
}

export type TaxonEditorForm = {
  code: string
  family: string
  genus: string
  scientificName: string
  // names of each language
  vernacularNames: Record<string, VernacularNameFormItem[]>
  extra: Record<string, string>
  images: ItemImage[]
  position: number | null
}

const extraValueToString = (value: unknown): string => {
  if (value === null || value === undefined) return ''
  return typeof value === 'string' ? value : JSON.stringify(value)
}

/**
 * Creates the form values from a taxon (or empty values for a new one).
 */
export const formFromTaxon = ({
  taxon,
  position,
  vernacularLanguageCodes,
  extraPropKeys,
}: {
  taxon: ArenaTaxon | null
  position: number | null
  vernacularLanguageCodes: string[]
  extraPropKeys: string[]
}): TaxonEditorForm => {
  const vernacularNames: Record<string, VernacularNameFormItem[]> = {}
  for (const lang of vernacularLanguageCodes) {
    const names = taxon ? Taxon.getVernacularNamesByLang(lang)(taxon) : []
    vernacularNames[lang] = names.map((vernacularName) => {
      const uuid = TaxonVernacularName.getUuid(vernacularName)
      return {
        key: uuid,
        uuid,
        name: TaxonVernacularName.getName(vernacularName),
        published: Boolean((vernacularName as { published?: boolean }).published),
      }
    })
  }
  const extra: Record<string, string> = {}
  for (const key of extraPropKeys) {
    extra[key] = taxon ? extraValueToString(Taxon.getExtraProp(key)(taxon)) : ''
  }
  return {
    code: taxon ? Taxon.getCode(taxon) : '',
    family: taxon ? Taxon.getFamily(taxon) : '',
    genus: taxon ? Taxon.getGenus(taxon) : '',
    scientificName: taxon ? Taxon.getScientificName(taxon) : '',
    vernacularNames,
    extra,
    images: taxon ? Taxon.getImages(taxon) : [],
    position,
  }
}

// a new, empty vernacular name
export const newVernacularNameFormItem = (): VernacularNameFormItem => ({ key: uuidv4(), name: '' })

// the stored names keep their uuid; blank names are ignored
const toVernacularNames = ({ lang, items }: { lang: string; items: VernacularNameFormItem[] }): ArenaVernacularName[] =>
  items
    .map(({ uuid, name }) => ({ uuid, name: name.trim() }))
    .filter(({ name }) => name.length > 0)
    .map(({ uuid, name }) => {
      const vernacularName = TaxonVernacularName.newTaxonVernacularName(lang, name)
      return uuid ? { ...vernacularName, uuid } : vernacularName
    })

/**
 * Creates the taxon to send to the server from the form values.
 */
export const taxonFromForm = ({ form }: { form: TaxonEditorForm }) => {
  const vernacularNames: Record<string, ArenaVernacularName[]> = {}
  for (const [lang, items] of Object.entries(form.vernacularNames)) {
    vernacularNames[lang] = toVernacularNames({ lang, items })
  }
  return {
    props: {
      [Taxon.propKeys.code]: form.code,
      [Taxon.propKeys.family]: form.family,
      [Taxon.propKeys.genus]: form.genus,
      [Taxon.propKeys.scientificName]: form.scientificName,
      [Taxon.propKeys.extra]: form.extra,
      [Taxon.propKeys.images]: form.images,
    },
    vernacularNames,
  }
}

// the genus is the first word of the scientific name
export const extractGenus = (scientificName: string): string => scientificName.trim().split(/\s+/)[0] ?? ''
