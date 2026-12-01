import './VernacularLanguagesEditorPanel.scss'

import { getLanguageISO639part2Label, standards } from '@core/app/languages'
import { PanelRight } from '@webapp/components'
import { ButtonIconDelete } from '@webapp/components/buttons'
import LanguageDropdown from '@webapp/components/form/LanguageDropdown'
import { useConfirmDelete } from '@webapp/components/hooks'
import { useI18n } from '@webapp/store/system'

const VERNACULAR_LANGUAGE_CODE_SYNONYM = 'lat'

type VernacularLanguagesEditorPanelProps = {
  langCodes: string[]
  onChange: (langCodes: string[]) => void
  onClose: () => void
}

/**
 * Edits the languages of the vernacular names of a taxonomy (ISO 639-2 codes).
 */
export const VernacularLanguagesEditorPanel = (props: VernacularLanguagesEditorPanelProps) => {
  const { langCodes, onChange, onClose } = props

  const i18n = useI18n()
  const confirmDelete = useConfirmDelete()

  const getLabel = (lang: string) =>
    `${lang === VERNACULAR_LANGUAGE_CODE_SYNONYM ? i18n.t('taxonomy.edit.synonym') : getLanguageISO639part2Label(lang)} (${lang})`

  const onAdd = (lang: string | null) => {
    if (lang && !langCodes.includes(lang)) {
      onChange([...langCodes, lang])
    }
  }

  // the server refuses to remove a language used by vernacular names
  const onDelete = (lang: string) =>
    confirmDelete({
      key: 'taxonomy.edit.vernacularLanguages.confirmDelete',
      params: { language: getLabel(lang) },
      onOk: () => onChange(langCodes.filter((langCode) => langCode !== lang)),
    })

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
