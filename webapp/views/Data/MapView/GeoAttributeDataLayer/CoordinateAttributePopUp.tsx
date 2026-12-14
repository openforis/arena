import './CoordinateAttributePopUp.scss'

import { useCallback, useMemo, useRef, useState } from 'react'
import { Popup } from 'react-leaflet'

import { type ArenaAnyNodeDef, PointFactory } from '@openforis/arena-core'

import { GeoJsonUtils } from '@core/geo/geoJsonUtils'
import * as NodeDef from '@core/survey/nodeDef'
import * as SamplingPolygon from '@core/survey/samplingPolygon'
import * as Survey from '@core/survey/survey'
import { Button, ButtonIconEdit } from '@webapp/components'
import { ButtonNext } from '@webapp/components/buttons/ButtonNext'
import { ButtonPrevious } from '@webapp/components/buttons/ButtonPrevious'
import Markdown from '@webapp/components/Markdown'
import * as API from '@webapp/service/api'
import { useSurvey, useSurveyInfo, useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { useUserName } from '@webapp/store/user/hooks'
import { LocationSummaryGenerator } from '../common/locationSummaryGenerator'
import type { GeoAttributePointFeature, RecordEditClickHandler } from '../common/mapPointTypes'
import { useElevation } from '../common/useElevation'
import type { FlyToPointFunction } from '../common/useFlyToPoint'

import { WhispMenuButton } from './WhispMenuButton'

// Builds the path to an attribute like ANCESTOR_ENTITY_LABEL_0 [ANCESTOR_ENTITY_0_KEYS] -> ANCESTOR_ENTITY_LABEL_1 [ANCESTOR_ENTITY_1_KEYS] ...
// E.g. Cluster [123] -> Plot [4].
const buildPath = ({ survey, attributeDef, ancestorsKeys, lang }) => {
  const pathParts = []

  const keyDefs = Survey.getNodeDefAncestorsKeyAttributes(attributeDef)(survey)

  Survey.visitAncestorsAndSelf(attributeDef, (nodeDef) => {
    const label = NodeDef.getLabel(nodeDef, lang)
    let pathPart = `${label}`
    if (!NodeDef.isEqual(attributeDef)(nodeDef)) {
      const ancestorKeys = ancestorsKeys.filter((_ancestorKey, index) => {
        const ancestorKeyDef = keyDefs[index]
        return NodeDef.getParentUuid(ancestorKeyDef) === NodeDef.getUuid(nodeDef)
      })
      if (ancestorKeys.length > 0) {
        pathPart += `[${ancestorKeys.join(', ')}]`
      }
    }
    pathParts.unshift(pathPart)
  })(survey)

  return pathParts.join(' -> ')
}

const generateContent = ({ i18n, recordOwnerName, point, path, elevation }) => {
  const locationSummary = LocationSummaryGenerator.generateSummary({ i18n, point, elevation })
  const content = `**${path}**
${locationSummary}
* **${i18n.t('common.owner')}**: ${recordOwnerName ?? '...'}`
  return content
}

type CoordinateAttributePopUpProps = {
  attributeDef: ArenaAnyNodeDef
  pointFeature: GeoAttributePointFeature
  onRecordEditClick: RecordEditClickHandler
  flyToNextPoint: FlyToPointFunction<GeoAttributePointFeature>
  flyToPreviousPoint: FlyToPointFunction<GeoAttributePointFeature>
}

export const CoordinateAttributePopUp = (props: CoordinateAttributePopUpProps) => {
  const { attributeDef, flyToNextPoint, flyToPreviousPoint, onRecordEditClick, pointFeature } = props

  const { recordUuid, recordOwnerUuid, parentUuid, point, ancestorsKeys } = pointFeature.properties
  const [longitude, latitude] = pointFeature.geometry.coordinates

  const popupRef = useRef(null)
  const i18n = useI18n()
  const surveyInfo = useSurveyInfo()

  const survey = useSurvey()
  const lang = useSurveyPreferredLang()

  const [open, setOpen] = useState(false)

  const pointLatLong = PointFactory.createInstance({ x: longitude, y: latitude })
  // fetch elevation and record owner name only when popup is open
  const elevation = useElevation({ point: pointLatLong, active: open })
  const recordOwnerName = useUserName({ userUuid: recordOwnerUuid, active: open })

  const onRemove = useCallback(() => {
    setOpen(false)
    onRecordEditClick(null)
  }, [onRecordEditClick])

  const onClickNext = useCallback(() => {
    flyToNextPoint(pointFeature)
    popupRef.current?.close()
  }, [flyToNextPoint, pointFeature])

  const onClickPrevious = useCallback(() => {
    flyToPreviousPoint(pointFeature)
    popupRef.current?.close()
  }, [flyToPreviousPoint, pointFeature])

  const path = useMemo(
    () => buildPath({ survey, attributeDef, ancestorsKeys, lang }),
    [ancestorsKeys, attributeDef, lang, survey]
  )

  const generateGeoJson = useCallback(() => {
    const samplingPolygon = Survey.getSamplingPolygon(surveyInfo)
    if (Survey.isSampleBasedImageInterpretationEnabled(surveyInfo)) {
      const isCircle = SamplingPolygon.isCircle(samplingPolygon)
      if (isCircle) {
        const radius = SamplingPolygon.getRadius(samplingPolygon)
        return GeoJsonUtils.circle({ longitude, latitude, radius })
      } else {
        return GeoJsonUtils.rectangle({ latitude, longitude, ...samplingPolygon })
      }
    } else {
      // default 100mx100m square
      return GeoJsonUtils.rectangle({ latitude, longitude })
    }
  }, [latitude, longitude, surveyInfo])

  const generateGeoJsonWithName = useCallback(() => {
    const geojson = generateGeoJson()
    return GeoJsonUtils.setFeatureName({ feature: geojson, name: path })
  }, [generateGeoJson, path])

  const onEarthMapButtonClick = useCallback(() => {
    const geojson = generateGeoJsonWithName()
    const url = API.getEarthMapPolygonUrl(geojson)
    window.open(url, 'EarthMap')
  }, [generateGeoJsonWithName])

  const content = useMemo(
    () => generateContent({ i18n, recordOwnerName, point, path, elevation }),
    [elevation, i18n, path, point, recordOwnerName]
  )

  return (
    <Popup
      eventHandlers={{
        add: () => setOpen(true),
        remove: onRemove,
      }}
      ref={popupRef}
    >
      <div className="coordinate-attribute-popup-content">
        <Markdown source={content} />

        <div className="button-bar">
          <div className="row">
            <ButtonPrevious className="prev-btn" onClick={onClickPrevious} showLabel={false} />

            <ButtonIconEdit
              label="map:mapView.editRecord"
              showLabel
              onClick={() => onRecordEditClick({ recordUuid, parentUuid })}
              variant="contained"
            />

            <ButtonNext className="next-btn" onClick={onClickNext} showLabel={false} />
          </div>
          <div className="row">
            <Button
              className="earth-map-btn"
              iconAlt="Earth Map"
              iconSrc="/img/of_earth_map_icon_small.png"
              label="Earth Map"
              size="small"
              onClick={onEarthMapButtonClick}
              variant="outlined"
            />
            <WhispMenuButton geoJsonGenerator={generateGeoJsonWithName} />
          </div>
        </div>
      </div>
    </Popup>
  )
}
