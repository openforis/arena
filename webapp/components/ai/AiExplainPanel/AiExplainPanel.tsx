import './AiExplainPanel.scss'

import { useCallback, useEffect, useRef } from 'react'

import type { ArenaUuid } from '@openforis/arena-core'

import { AiWorkflows, getAiErrorKey, getAiErrorMessage } from '@webapp/ai/workflows'
import { AiFeatureDataLocationBadge } from '@webapp/components/ai/AiDataLocationBadge'
import { AiEngineErrorActions } from '@webapp/components/ai/AiNotAvailable'
import { AssistantMarkdown } from '@webapp/components/ai/Assistant/AssistantMarkdown'
import { useAiTextStream } from '@webapp/components/ai/hooks/useAiTextStream'
import { Modal, ModalBody } from '@webapp/components/Modal'
import { useSurvey, useSurveyId } from '@webapp/store/survey'
import { useI18n, useI18nT } from '@webapp/store/system'

type AiExplainPanelProps = {
  expression: string
  nodeDefUuid?: ArenaUuid
  onClose: (...args: any[]) => any
}

const AiExplainPanel = ({ expression, nodeDefUuid, onClose }: AiExplainPanelProps) => {
  const i18n = useI18n()
  // See AiActivityLogSummary: i18next escapes {{message}} by default,
  // which mangles quoted identifiers (e.g. Postgres column names) in
  // server-side error strings. Render this template via unescapeHtml.
  const tUnescaped = useI18nT({ unescapeHtml: true })
  const survey = useSurvey()
  const surveyId = useSurveyId()
  // read the latest survey at call time: a store update must not restart the stream
  const surveyRef = useRef(survey)
  useEffect(() => {
    surveyRef.current = survey
  }, [survey])

  const start = useCallback(
    (callbacks) =>
      AiWorkflows.explainExpression({ survey: surveyRef.current, surveyId, nodeDefUuid, expression, ...callbacks }),
    [surveyId, nodeDefUuid, expression]
  )
  const { text, done, error, onRetry, cancel } = useAiTextStream({ start, onClose })

  const onCancel = () => {
    cancel()
    onClose()
  }

  return (
    <Modal className="ai-explain-panel" title="ai:expression.explain.title" showCloseButton onClose={onCancel}>
      <ModalBody>
        <AiFeatureDataLocationBadge feature="expressionExplain" />
        <div className="ai-explain-panel__expression">{expression}</div>

        <div className={`ai-explain-panel__body${done ? '' : ' ai-explain-panel__cursor'}`}>
          {text && <AssistantMarkdown text={text} />}
          {!text && !done && i18n.t('ai:expression.explain.thinking')}
        </div>

        {error ? (
          <div className="ai-explain-panel__error" role="alert">
            {getAiErrorKey(error) === 'aiRequestTimeout'
              ? i18n.t('ai:expression.explain.timeout')
              : tUnescaped('ai:expression.explain.error', { message: getAiErrorMessage({ error, i18n }) })}
            <AiEngineErrorActions error={error} onRetry={onRetry} />
          </div>
        ) : null}
      </ModalBody>
    </Modal>
  )
}

export default AiExplainPanel
