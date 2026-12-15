import { useCallback, useRef, useState } from 'react'
import { Popup } from 'react-leaflet'

import * as Survey from '@core/survey/survey'
import { ButtonAdd, ButtonIconEdit } from '@webapp/components'
import { ButtonNext, ButtonPrevious } from '@webapp/components/buttons'
import Markdown from '@webapp/components/Markdown'
import { useSurvey } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { useAuthCanCreateRecord } from '@webapp/store/user'
import { LocationSummaryGenerator } from '../common/locationSummaryGenerator'
import type {
  CreateRecordFromSamplingPointDataItem,
  RecordEditClickHandler,
  SamplingPointFeature,
} from '../common/mapPointTypes'
import { useElevation } from '../common/useElevation'
import type { FlyToPointFunction } from '../common/useFlyToPoint'

const generateContent = ({ i18n, itemCodes, locationPoint, elevation }) => {
  const levelCodesList = itemCodes
    .map(
      (code, index) => `* **${i18n.t('map:mapView.samplingPointItemPopup.levelCode', { level: index + 1 })}**: ${code}`
    )
    .join('\n')
  const locationSummary = LocationSummaryGenerator.generateSummary({ i18n, point: locationPoint, elevation })

  return `**${i18n.t('map:mapView.samplingPointItemPopup.title')}**
${levelCodesList}
${locationSummary}`
}

type SamplingPointDataItemPopupProps = {
  createRecordFromSamplingPointDataItem: CreateRecordFromSamplingPointDataItem
  flyToNextPoint: FlyToPointFunction<SamplingPointFeature>
  flyToPreviousPoint: FlyToPointFunction<SamplingPointFeature>
  pointFeature: SamplingPointFeature
  onRecordEditClick: RecordEditClickHandler
}

export const SamplingPointDataItemPopup = (props: SamplingPointDataItemPopupProps) => {
  const { createRecordFromSamplingPointDataItem, flyToNextPoint, flyToPreviousPoint, onRecordEditClick, pointFeature } =
    props

  const { properties: pointProperties } = pointFeature
  const { itemUuid, itemCodes, itemLatLongPoint: point, locationPoint, recordUuid } = pointProperties

  const popupRef = useRef(null)
  const i18n = useI18n()

  const userCanCreateRecords = useAuthCanCreateRecord()
  const survey = useSurvey()
  const surveyInfo = Survey.getSurveyInfo(survey)

  const canCreateRecord =
    userCanCreateRecords &&
    itemCodes.length === 1 && // first level
    Survey.isPublished(surveyInfo) &&
    Survey.canRecordBeIdentifiedBySamplingPointDataItem(survey)

  const [open, setOpen] = useState(false)

  const elevation = useElevation({ point, active: open })

  const content = generateContent({ i18n, itemCodes, locationPoint, elevation })

  const onClickNext = () => {
    flyToNextPoint(pointFeature)
    popupRef.current?.close()
  }

  const onClickPrevious = () => {
    flyToPreviousPoint(pointFeature)
    popupRef.current?.close()
  }

  const onRecordCreate = useCallback(
    ({ recordUuid }) => {
      // update current point
      // eslint-disable-next-line react-hooks/immutability -- the map layer owns the point feature and reuses it
      pointProperties.recordUuid = recordUuid
    },
    [pointProperties]
  )

  return (
    <Popup
      className="sampling-point-data__item-popup-content"
      eventHandlers={{
        add: () => setOpen(true),
        remove: () => setOpen(false),
      }}
      ref={popupRef}
    >
      <Markdown source={content} />
      <div className="button-bar">
        <ButtonPrevious className="prev-btn" onClick={onClickPrevious} showLabel={false} />
        {recordUuid && (
          <ButtonIconEdit label="map:mapView.editRecord" showLabel onClick={() => onRecordEditClick({ recordUuid })} />
        )}
        {canCreateRecord && !recordUuid && (
          <ButtonAdd
            className="new-record-btn"
            label="map:mapView.createRecord"
            showLabel
            onClick={() => createRecordFromSamplingPointDataItem({ itemUuid, callback: onRecordCreate })}
          />
        )}
        <ButtonNext className="next-btn" onClick={onClickNext} showLabel={false} />
      </div>
    </Popup>
  )
}
