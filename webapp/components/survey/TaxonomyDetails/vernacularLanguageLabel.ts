import { getLanguageISO639part2Label } from '@core/app/languages'
import * as Taxonomy from '@core/survey/taxonomy'

/**
 * Returns the label of a vernacular name language, with its code (e.g. "English (eng)"); the synonyms have their own label.
 */
export const getVernacularLanguageLabel = ({
  lang,
  i18n,
}: {
  lang: string
  i18n: { t: (key: string) => string }
}): string => {
  const languageLabel = Taxonomy.isVernacularLanguageCodeSynonym(lang)
    ? i18n.t('taxonomy.edit.synonym')
    : getLanguageISO639part2Label(lang)
  return `${languageLabel} (${lang})`
}
