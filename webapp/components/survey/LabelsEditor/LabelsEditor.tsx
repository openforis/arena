import './LabelsEditor.scss'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import classNames from 'classnames'

import type { ArenaValidation } from '@openforis/arena-core'

import * as A from '@core/arena'
import { isAiFeatureShown, isAiFeatureUsable } from '@webapp/ai/policy/aiFeatureAvailability'
import { AiWorkflows, getAiErrorMessage, isAiAbortError } from '@webapp/ai/workflows'
import { AiFeatureDataLocationBadge } from '@webapp/components/ai/AiDataLocationBadge'
import { AiPolicyBlockedTooltip } from '@webapp/components/ai/AiPolicyBlockedTooltip'
import { useAiFeatureAvailability } from '@webapp/components/ai/hooks/useAiFeatureAvailability'
import { Button } from '@webapp/components/buttons'
import { useNotifyError, useNotifyInfo, useNotifyWarning } from '@webapp/components/hooks'
import { Spinner } from '@webapp/components/Spinner'
import ValidationTooltip from '@webapp/components/ValidationTooltip'
import { useSurveyId, useSurveyLangs, useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'

import ButtonToggle from './ButtonToggle'
import Label from './Label'
import { mergeTranslatedLabels } from './mergeTranslatedLabels'

const MAX_PREVIEW_LANGUAGES = 1

// puts the preferred language on top
const sortLanguages = ({ languages, preferredLanguage }) =>
  [...languages].sort((langA, langB) => {
    if (langA === preferredLanguage) return -1
    if (langB === preferredLanguage) return 1
    return 0
  })

type LabelsEditorProps = {
  autoFocus?: boolean
  compactLanguage?: boolean
  formLabelKey?: string
  inputFieldIdPrefix?: string
  inputType?: 'input' | 'textarea'
  languages?: any[]
  labels?: Record<string, any>
  onChange?: (...args: any[]) => any
  placeholder?: string
  readOnly?: boolean
  showFormLabel?: boolean
  validation?: ArenaValidation
  textTransformFunction?: (...args: any[]) => any
}

const LabelsEditor = (props: LabelsEditorProps) => {
  const {
    autoFocus,
    compactLanguage = false,
    formLabelKey = 'common.label',
    inputFieldIdPrefix,
    inputType = 'input',
    labels = {},
    languages: languagesFromProps = [],
    onChange,
    placeholder,
    readOnly = false,
    showFormLabel = true,
    textTransformFunction,
    validation,
  } = props

  const i18n = useI18n()
  const surveyId = useSurveyId()
  const notifyInfo = useNotifyInfo()
  const notifyError = useNotifyError()
  const notifyWarning = useNotifyWarning()
  const [editingLabels, setEditingLabels] = useState(false)
  const [translating, setTranslating] = useState(false)
  // aborts an in-flight translation when the editor unmounts (its result would be applied to a closed editor)
  const translationAbortRef = useRef(null)
  useEffect(
    () => () => {
      translationAbortRef.current?.abort()
    },
    []
  )
  const surveyLanguages = useSurveyLangs()
  const languages = useMemo(
    () => (A.isEmpty(languagesFromProps) ? surveyLanguages : languagesFromProps),
    [languagesFromProps, surveyLanguages]
  )
  // the translation merges into the labels and the handler as they are when the answer arrives, not at click time
  const latestRef = useRef({ labels, onChange })
  useEffect(() => {
    latestRef.current = { labels, onChange }
  })
  const preferredLanguage = useSurveyPreferredLang()
  const languagesSorted = sortLanguages({ languages, preferredLanguage })

  const canToggleEditor = languages.length > MAX_PREVIEW_LANGUAGES
  const languagesToEdit = editingLabels ? languagesSorted : [preferredLanguage]
  const showLanguageBadge = languagesToEdit.length > 1

  const populatedLang = languages.find((lang) => labels[lang] && String(labels[lang]).trim().length > 0)
  const emptyLangs = useMemo(
    () => languages.filter((lang) => !labels[lang] || !String(labels[lang]).trim().length),
    [languages, labels]
  )
  const aiTranslation = useAiFeatureAvailability('translation')
  const canTranslate =
    isAiFeatureShown(aiTranslation) &&
    !readOnly &&
    !translating &&
    editingLabels &&
    surveyId &&
    populatedLang &&
    emptyLangs.length > 0 &&
    onChange

  const onTranslate = useCallback(async () => {
    if (!canTranslate || !isAiFeatureUsable(aiTranslation)) return
    const controller = new AbortController()
    translationAbortRef.current = controller
    const sourceText = labels[populatedLang]
    setTranslating(true)
    try {
      const result = await AiWorkflows.translateLabels({
        surveyId,
        sourceLang: populatedLang,
        targetLangs: emptyLangs,
        items: [{ id: 'label', text: sourceText, kind: 'nodeDefLabel' }],
        signal: controller.signal,
      })
      if (controller.signal.aborted) return
      const current = latestRef.current
      const {
        labels: merged,
        applied,
        sourceChanged,
      } = mergeTranslatedLabels({
        labels: current.labels,
        source: { lang: populatedLang, text: sourceText },
        targetLangs: emptyLangs,
        byLang: result.translations?.[0]?.byLang ?? {},
      })
      if (sourceChanged) {
        // the translation is of a text that is no longer there
        notifyWarning({ key: 'ai:translation.sourceChanged' })
        return
      }
      if (applied.length === 0) return
      current.onChange(merged)
      notifyInfo({ key: 'ai:translation.success', params: { count: applied.length } })
    } catch (error) {
      if (!controller.signal.aborted && !isAiAbortError(error)) {
        notifyError({ key: 'ai:translation.failed', params: { message: getAiErrorMessage({ error, i18n }) } })
      }
    } finally {
      if (!controller.signal.aborted) setTranslating(false)
    }
  }, [
    aiTranslation,
    canTranslate,
    emptyLangs,
    i18n,
    labels,
    notifyError,
    notifyInfo,
    notifyWarning,
    populatedLang,
    surveyId,
  ])

  return (
    <div className={classNames('labels-editor', { 'with-label': showFormLabel })}>
      <div className="labels-editor-label">
        {showFormLabel && <span className="form-label">{i18n.t(formLabelKey, { count: languages.length })}</span>}
        {canToggleEditor && <ButtonToggle onClick={() => setEditingLabels(!editingLabels)} open={editingLabels} />}
        {translating && <Spinner size={18} />}
        {canTranslate && (
          <>
            <AiPolicyBlockedTooltip availability={aiTranslation}>
              <Button
                className="btn-s btn-ai-translate"
                disabled={!isAiFeatureUsable(aiTranslation)}
                iconName="globe"
                iconSize={16}
                onClick={onTranslate}
                title="ai:translation.translateButton"
                titleParams={{ count: emptyLangs.length }}
              />
            </AiPolicyBlockedTooltip>
            {isAiFeatureUsable(aiTranslation) && <AiFeatureDataLocationBadge feature="translation" compact />}
          </>
        )}
      </div>
      <div className="labels-editor__labels">
        <ValidationTooltip validation={validation}>
          {languagesToEdit.map((lang, index) => (
            <Label
              key={lang}
              autoFocus={autoFocus && index === 0}
              inputFieldIdPrefix={inputFieldIdPrefix}
              inputType={inputType}
              lang={lang}
              labels={labels}
              onChange={onChange}
              placeholder={i18n.t(placeholder)}
              readOnly={readOnly}
              showLanguageBadge={showLanguageBadge}
              compactLanguage={compactLanguage}
              textTransformFunction={textTransformFunction}
            />
          ))}
        </ValidationTooltip>
      </div>
    </div>
  )
}

export default LabelsEditor
