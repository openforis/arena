import type { ArenaTaxon, ArenaVernacularName } from '@openforis/arena-core'

import * as Taxon from '@core/survey/taxon'
import * as TaxonVernacularName from '@core/survey/taxonVernacularName'

export type TaxonEditorForm = {
  code: string
  family: string
  genus: string
  scientificName: string
  // names of each language joined with the names separator
  vernacularNames: Record<string, string>
  extra: Record<string, string>
  position: number | null
}

const extraValueToString = (value: unknown): string => {
  if (value === null || value === undefined) return ''
  return typeof value === 'object' ? JSON.stringify(value) : String(value)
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
  const vernacularNames: Record<string, string> = {}
  for (const lang of vernacularLanguageCodes) {
    vernacularNames[lang] = taxon
      ? Taxon.getVernacularNamesByLang(lang)(taxon)
          .map(TaxonVernacularName.getName)
          .join(TaxonVernacularName.NAMES_SEPARATOR)
      : ''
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
    position,
  }
}

// keeps the uuids of the existing names, matched by position in the list
const toVernacularNames = ({
  lang,
  text,
  existingNames,
}: {
  lang: string
  text: string
  existingNames: ArenaVernacularName[]
}): ArenaVernacularName[] =>
  text
    .split('/')
    .map((name) => name.trim())
    .filter((name) => name.length > 0)
    .map((name, index) => {
      const existingName = existingNames[index]
      return existingName
        ? { ...existingName, props: { ...existingName.props, name } }
        : TaxonVernacularName.newTaxonVernacularName(lang, name)
    })

/**
 * Creates the taxon to send to the server from the form values.
 */
export const taxonFromForm = ({ form, taxon }: { form: TaxonEditorForm; taxon: ArenaTaxon | null }) => {
  const vernacularNames: Record<string, ArenaVernacularName[]> = {}
  for (const [lang, text] of Object.entries(form.vernacularNames)) {
    const existingNames = taxon ? Taxon.getVernacularNamesByLang(lang)(taxon) : []
    vernacularNames[lang] = toVernacularNames({ lang, text, existingNames })
  }
  return {
    props: {
      [Taxon.propKeys.code]: form.code,
      [Taxon.propKeys.family]: form.family,
      [Taxon.propKeys.genus]: form.genus,
      [Taxon.propKeys.scientificName]: form.scientificName,
      [Taxon.propKeys.extra]: form.extra,
    },
    vernacularNames,
  }
}

// the genus is the first word of the scientific name
export const extractGenus = (scientificName: string): string => scientificName.trim().split(/\s+/)[0] ?? ''
