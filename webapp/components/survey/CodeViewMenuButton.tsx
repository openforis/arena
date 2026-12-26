import './CodeViewMenuButton.scss'

import type { ArenaAnyNodeDef } from '@openforis/arena-core'

import * as NodeDef from '@core/survey/nodeDef'
import { ButtonMenu, type ButtonMenuItem } from '@webapp/components/buttons'
import { useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'

import type { CodeViewOptions } from './codeViewOptions'

type CodeViewChoice = { key: string; codeView: CodeViewOptions | null }

const choices: CodeViewChoice[] = [
  // null: the attribute follows the View menu
  { key: 'default', codeView: null },
  { key: 'codes', codeView: { codesVisible: true, codeLabelsVisible: false } },
  { key: 'labels', codeView: { codesVisible: false, codeLabelsVisible: true } },
  { key: 'codesAndLabels', codeView: { codesVisible: true, codeLabelsVisible: true } },
]

const isSameCodeView = (a: CodeViewOptions | null, b: CodeViewOptions | null): boolean =>
  a?.codesVisible === b?.codesVisible && a?.codeLabelsVisible === b?.codeLabelsVisible

type CodeViewMenuButtonProps = {
  // only the "view" icon (e.g. in table headers, where an arrow looks like a sort icon), without arrow and choice
  iconOnly?: boolean
  codeView: CodeViewOptions | null
  nodeDef: ArenaAnyNodeDef
  onChange: (codeView: CodeViewOptions | null) => void
}

/**
 * Menu to choose how the values of a single code or taxon attribute are shown, whatever the View menu options.
 */
export const CodeViewMenuButton = (props: CodeViewMenuButtonProps) => {
  const { codeView, iconOnly = false, nodeDef, onChange } = props

  const i18n = useI18n()
  const lang = useSurveyPreferredLang()

  const getChoiceLabel = ({ key }: CodeViewChoice): string => i18n.t(`dataView:dataQuery.codeView.${key}`)

  const selectedChoice = choices.find((choice) => isSameCodeView(choice.codeView, codeView)) ?? choices[0]
  const title = i18n.t('dataView:dataQuery.codeView.showAs', { name: NodeDef.getLabel(nodeDef, lang) })

  const items: ButtonMenuItem[] = choices.map((choice) => ({
    key: choice.key,
    checked: choice === selectedChoice,
    label: getChoiceLabel(choice),
    labelIsI18nKey: false,
    onClick: () => onChange(choice.codeView),
  }))

  return (
    <ButtonMenu
      aria-label={`${title}: ${getChoiceLabel(selectedChoice)}`}
      className="code-view-menu-btn"
      iconName={iconOnly ? 'view' : undefined}
      iconSize={14}
      items={items}
      label={!iconOnly && codeView ? getChoiceLabel(selectedChoice) : undefined}
      labelIsI18nKey={false}
      showCaret={!iconOnly}
      variant="text"
    />
  )
}
