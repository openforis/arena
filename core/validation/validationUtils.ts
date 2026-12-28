import {
  ArenaI18n,
  type ArenaSurvey,
  ArenaUuid,
  type ArenaValidation,
  type ArenaValidationResult,
  ValidationSeverity,
} from '@openforis/arena-core'

import * as RecordValidation from '@core/record/recordValidation'
import * as StringUtils from '@core/stringUtils'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as Validation from '@core/validation/validation'
import * as ValidationResult from '@core/validation/validationResult'

type I18n = ArenaI18n & { language: string }

// lang: survey language used for the custom validation messages (defaults to the UI language)
type MessageParams = { survey: ArenaSurvey; i18n: I18n; lang?: string | null }

/**
 * Returns the custom message in the specified language, falling back to the survey default language
 * and then to the first non-empty message.
 */
const getCustomMessage =
  ({ survey, i18n, lang }: MessageParams) =>
  (validationResult: ArenaValidationResult): string | undefined => {
    if (!ValidationResult.hasMessages(validationResult)) return undefined
    const messages: Record<string, string | undefined> = ValidationResult.getMessages(validationResult) ?? {}
    const defaultLang = survey ? Survey.getDefaultLanguage(Survey.getSurveyInfo(survey)) : null
    const candidates = [
      messages[lang ?? i18n.language],
      defaultLang && messages[defaultLang],
      ...Object.values(messages),
    ]
    return candidates.find((message) => StringUtils.isNotBlank(message))
  }

const getValidationCountErrorText =
  ({ survey, i18n, lang }: MessageParams) =>
  (validationResult: ArenaValidationResult): string => {
    const nodeDef = Survey.getNodeDefByUuid(
      (ValidationResult.getParams(validationResult) as { nodeDefUuid?: ArenaUuid }).nodeDefUuid
    )(survey)
    const nodeDefName = NodeDef.getLabel(nodeDef, lang ?? i18n.language)
    return i18n.t(ValidationResult.getKey(validationResult), {
      ...ValidationResult.getParams(validationResult),
      nodeDefName,
    })
  }

const getValidationText =
  ({ survey, i18n, lang }: MessageParams) =>
  (validationResult: ArenaValidationResult): string => {
    const customMessage = getCustomMessage({ survey, i18n, lang })(validationResult)
    if (customMessage) {
      return customMessage
    }
    if (RecordValidation.isValidationResultErrorCount(validationResult)) {
      return getValidationCountErrorText({ survey, i18n, lang })(validationResult)
    }
    let key = ValidationResult.getKey(validationResult)
    if (!i18n.exists(key)) {
      key = StringUtils.prependIfMissing('common.')(key)
    }
    return i18n.t(key, ValidationResult.getParams(validationResult))
  }

const getJointText =
  ({
    getterFn,
    ...messageParams
  }: MessageParams & {
    getterFn: (v: ArenaValidation) => ArenaValidationResult[]
  }) =>
  (validation: ArenaValidation): string =>
    getterFn(validation).map(getValidationText(messageParams)).join(', ')

const getValidationMessage =
  (messageParams: MessageParams) =>
  (validation: ArenaValidation): { severity: ValidationResult.Severity; text: string } | null => {
    const errorText = getJointText({ ...messageParams, getterFn: Validation.getErrors })(validation)

    if (errorText) {
      return { severity: ValidationSeverity.error, text: errorText }
    }

    const warningText = getJointText({ ...messageParams, getterFn: Validation.getWarnings })(validation)

    if (warningText) {
      return { severity: ValidationSeverity.warning, text: warningText }
    }
    return null
  }

const getFieldValidationMessage =
  ({ field, ...messageParams }: MessageParams & { field: string }) =>
  (validation: ArenaValidation): { severity: ValidationResult.Severity; text: string } => {
    const message = getValidationMessage(messageParams)(validation)
    if (message) {
      return message
    }
    return {
      severity: ValidationSeverity.error,
      text: getValidationText(messageParams)(
        ValidationResult.newInstance(
          Validation.messageKeys.invalidField, // Default error message
          { field }
        )
      ),
    }
  }

// A well-formed fields-map only ever holds nested Validation instances ({ valid, errors, warnings,
// fields }) - a "key" property directly on the map itself means it's actually a bare ValidationResult
// ({ key, params }) sitting where a fields-map was expected (e.g. a job error persisted without going
// through Job.addError's { error: { valid, errors: [...] } } wrapping). Detect that and normalize it
// under a synthetic "error" field, matching the addError convention, instead of iterating the
// ValidationResult's own "key"/"params" properties as if they were field names.
const isBareValidationResult = (fields: ReturnType<typeof Validation.getFieldValidations>): boolean =>
  typeof (fields as unknown as ArenaValidationResult)?.[ValidationResult.keys.key] === 'string'

const getNormalizedFieldValidations = (
  validation: ArenaValidation
): ReturnType<typeof Validation.getFieldValidations> => {
  const fields = Validation.getFieldValidations(validation)
  if (isBareValidationResult(fields)) {
    return {
      error: Validation.newInstance(false, {}, [fields as unknown as ArenaValidationResult]),
    }
  }
  return fields
}

const getJointMessages =
  ({ showKeys = true, ...messageParams }: MessageParams & { showKeys?: boolean }) =>
  (validation: ArenaValidation): { severity: ValidationResult.Severity; text: string }[] => {
    const messages: { severity: ValidationResult.Severity; text: string }[] = []

    // Add messages from fields
    Object.entries(getNormalizedFieldValidations(validation)).forEach(([field, childValidation]) => {
      const { severity, text } = getFieldValidationMessage({ ...messageParams, field })(childValidation)
      const textPrefix = showKeys ? `${messageParams.i18n.t(field)}: ` : ''
      messages.push({ severity, text: `${textPrefix}${text}` })
    })

    // Add messages from validation errors and warnings
    const mainErrorMessage = getValidationMessage(messageParams)(validation)
    if (mainErrorMessage) {
      messages.push(mainErrorMessage)
    }

    return messages
  }

const getJointMessage =
  ({
    severity = null,
    ...params
  }: MessageParams & {
    showKeys?: boolean
    severity?: ValidationResult.Severity | null
  }) =>
  (validation: ArenaValidation): string => {
    const messages = getJointMessages(params)(validation)
    const messagesFiltered = severity ? messages.filter((message) => message.severity === severity) : messages
    return messagesFiltered.map(({ text }) => text.trim()).join(', ')
  }

export const ValidationUtils = {
  getJointMessages,
  getJointMessage,
}
