import './ValidationFieldMessages.scss'

import { ValidationUtils } from '@core/validation/validationUtils'
import { AppIcon } from '@webapp/components/AppIcon'
import Markdown from '@webapp/components/Markdown'
import { useSurvey, useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'

const ValidationFieldMessages = (props) => {
  const {
    validation = null,
    showKeys = true, // Show the key of the fields' validations
    showIcons = false, // Show error or warning icon
  } = props

  const i18n = useI18n()
  const survey = useSurvey()
  const lang = useSurveyPreferredLang()
  const messages = ValidationUtils.getJointMessages({ i18n, survey, lang, showKeys })(validation)

  return (
    <div className="validation-field_messages">
      {messages.map(({ severity, text }) => (
        <div className={`validation-field_message ${severity}`} key={`${severity}_${text}`}>
          {showIcons && <AppIcon name="warning" size={14} className="icon-left" />}
          <Markdown className="validation-field-message__text" source={text} />
        </div>
      ))}
    </div>
  )
}

export default ValidationFieldMessages
