import './VernacularLanguagesEditorPanel.scss'

import { getLanguageISO639part2Label, standards } from '@core/app/languages'
import { PanelRight } from '@webapp/components'
import { ButtonIconDelete } from '@webapp/components/buttons'
import LanguageDropdown from '@webapp/components/form/LanguageDropdown'
import { useConfirmDelete, useNotifyWarning } from '@webapp/components/hooks'
import * as API from '@webapp/service/api'
import { useSurveyId } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'

const VERNACULAR_LANGUAGE_CODE_SYNONYM = 'lat'

type VernacularLanguagesEditorPanelProps = {
  langCodes: string[]
  onChange: (langCodes: string[], options?: { deleteUnpublishedVernacularNames?: boolean }) => void
  onClose: () => void
  taxonomyUuid: string
}

/**
 * Edits the languages of the vernacular names of a taxonomy (ISO 639-2 codes).
 */
export const VernacularLanguagesEditorPanel = (props: VernacularLanguagesEditorPanelProps) => {
  const { langCodes, onChange, onClose, taxonomyUuid } = props

  const i18n = useI18n()
  const surveyId = useSurveyId()
  const confirmDelete = useConfirmDelete()
  const notifyWarning = useNotifyWarning()

  const getLabel = (lang: string) =>
    `${lang === VERNACULAR_LANGUAGE_CODE_SYNONYM ? i18n.t('taxonomy.edit.synonym') : getLanguageISO639part2Label(lang)} (${lang})`

  const onAdd = (lang: string | null) => {
    if (lang && !langCodes.includes(lang)) {
      onChange([...langCodes, lang])
    }
  }

  // a language used by published vernacular names cannot be removed; the unpublished ones are deleted with it
  const onDelete = async (lang: string) => {
    const language = getLabel(lang)
    const { total, published } = await API.fetchVernacularNamesCount({ surveyId, taxonomyUuid, lang })
    if (published > 0) {
      notifyWarning({
        key: 'appErrors:taxonomyEdit.vernacularLanguagePublishedInUse',
        params: { lang: language, count: published },
      })
      return
    }
    const langCodesUpdated = langCodes.filter((langCode) => langCode !== lang)
    confirmDelete({
      key:
        total > 0
          ? 'taxonomy.edit.vernacularLanguages.confirmDeleteWithNames'
          : 'taxonomy.edit.vernacularLanguages.confirmDelete',
      params: { language, count: total },
      onOk: () => onChange(langCodesUpdated, { deleteUnpublishedVernacularNames: total > 0 }),
    })
  }

  return (
    <PanelRight
      className="vernacular-languages-editor-panel"
      header="taxonomy.edit.vernacularLanguages.title"
      onClose={onClose}
      width="36rem"
    >
      <div className="vernacular-languages-editor">
        <p className="vernacular-languages-editor__info">{i18n.t('taxonomy.edit.vernacularLanguages.info')}</p>
        {langCodes.length === 0 && (
          <p className="vernacular-languages-editor__empty">{i18n.t('taxonomy.edit.vernacularLanguages.empty')}</p>
        )}
        {langCodes.map((lang) => (
          <div key={lang} className="vernacular-languages-editor__item">
            <span>{getLabel(lang)}</span>
            <ButtonIconDelete onClick={() => onDelete(lang)} />
          </div>
        ))}
        <div className="vernacular-languages-editor__add">
          <LanguageDropdown onChange={onAdd} selection={null} standard={standards.ISO_639_2} />
        </div>
      </div>
    </PanelRight>
  )
}
