import './ActivityLog.scss'

import { useState } from 'react'

import * as A from '@core/arena'
import * as Survey from '@core/survey/survey'
import { isAiFeatureShown, isAiFeatureUsable } from '@webapp/ai/policy/aiFeatureAvailability'
import { Button, LoadingBar } from '@webapp/components'
import AiActivityLogSummaryModal from '@webapp/components/ai/AiActivityLogSummaryModal'
import { AiPolicyBlockedTooltip } from '@webapp/components/ai/AiPolicyBlockedTooltip'
import { useAiFeatureAvailability } from '@webapp/components/ai/hooks/useAiFeatureAvailability'
import { useOnIntersect } from '@webapp/components/hooks'
import { useSurveyInfo } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { FileUtils } from '@webapp/utils/fileUtils'

import Message from './Message'
import { ActivityLogMessage, useActivityLog } from './store'

const minSizeToDisplayMessages = 1024 * 10 // 10KB

const ActivityLog = () => {
  const i18n = useI18n()
  const surveyInfo = useSurveyInfo()

  const { messages, onGetActivityLogMessagesNext } = useActivityLog()
  const [setNextActivitiesFetchTrigger] = useOnIntersect(onGetActivityLogMessagesNext)

  const activityLogSize = Survey.getActivityLogSize(surveyInfo)
  const activityLogSizeText = FileUtils.toHumanReadableFileSize(activityLogSize)

  const [summaryOpen, setSummaryOpen] = useState(false)
  const aiSummary = useAiFeatureAvailability('activityLogSummary')

  return (
    <div className="activity-log__container">
      <h4 className="">
        {i18n.t('homeView:dashboard.activityLog.size', { size: activityLogSizeText })}
        {isAiFeatureShown(aiSummary) && messages.length > 0 && (
          <AiPolicyBlockedTooltip availability={aiSummary}>
            <Button
              className="btn-s btn-ai-summary"
              disabled={!isAiFeatureUsable(aiSummary)}
              iconName="barChart"
              iconSize={16}
              label="ai:activityLog.summarizeButton"
              onClick={() => setSummaryOpen(true)}
            />
          </AiPolicyBlockedTooltip>
        )}
      </h4>
      {(messages.length > 0 || activityLogSize > minSizeToDisplayMessages) && (
        <div className="activity-log__messages">
          {messages.length === 0 && <LoadingBar />}
          {messages.map((message, index) => {
            const setRef = (el) => (index === A.length(messages) - 10 ? setNextActivitiesFetchTrigger(el) : null)

            return <Message setRef={setRef} key={ActivityLogMessage.getId(message)} message={message} />
          })}
        </div>
      )}
      {summaryOpen && <AiActivityLogSummaryModal onClose={() => setSummaryOpen(false)} />}
    </div>
  )
}

export default ActivityLog
