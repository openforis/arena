import type { ArenaUuid } from '@openforis/arena-core'

import { ExtraPropDef } from '@core/survey/extraPropDef'
import { LabelWithTooltip } from '@webapp/components/form/LabelWithTooltip'
import { useI18n } from '@webapp/store/system'
import { getVernacularLanguageLabel } from '../vernacularLanguageLabel'

type TaxaTableRowHeaderProps = {
  extraPropsDefsArray: any[]
  taxonomyUuid: ArenaUuid
  vernacularLanguageCodes: any[]
}

const TaxaTableRowHeader = (props: TaxaTableRowHeaderProps) => {
  const { extraPropsDefsArray, taxonomyUuid, vernacularLanguageCodes } = props

  const extraPropKeys = extraPropsDefsArray.map(ExtraPropDef.getName)

  const i18n = useI18n()

  return (
    <>
      <div>{i18n.t('#')}</div>
      <div>{i18n.t('common.code')}</div>
      <div>{i18n.t('taxonomy:edit.family')}</div>
      <div>{i18n.t('taxonomy:edit.genus')}</div>
      <div>{i18n.t('taxonomy:edit.scientificName')}</div>
      {vernacularLanguageCodes.map((lang) => {
        const header = getVernacularLanguageLabel({ lang, i18n })
        return <LabelWithTooltip key={`vernacular_name_header_${taxonomyUuid}_${lang}`} label={header} />
      })}
      {extraPropKeys.map((extraPropKey) => (
        <LabelWithTooltip key={`extra_prop_header_${extraPropKey}`} label={extraPropKey} />
      ))}
      <div />
    </>
  )
}

export default TaxaTableRowHeader
