import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useMap } from 'react-leaflet'

import { type ArenaAnyNodeDef, ArenaUuid, Objects } from '@openforis/arena-core'

import { Query } from '@common/model/query'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import { useDataQuery } from '@webapp/components/DataQuery/store'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { JobActions } from '@webapp/store/app'
import { useSurvey, useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { useLayerColorPicker, useMapClusters, useMapLayerToggle } from '../common'
import type {
  GeoAttributePointFeature,
  GeoAttributePointsFilter,
  GeoAttributePointsLoadedHandler,
} from '../common/mapPointTypes'

import { convertDataToGeoJsonPoints } from './convertDataToGeoJsonPoints'
import { fitLayerBounds } from './fitLayerBounds'
import { useOnEditedRecordDataFetched } from './useOnEditedRecordDataFetched'

const onGeoJsonDataExportComplete =
  ({ surveyId }) =>
  (job) => {
    const { tempFileName } = job.result
    const downloadUrl = API.getGeoJsonDataDownloadUrl({
      surveyId,
      tempFileName,
    })
    const earthMapUrl = API.getEarthMapJsonDownloadUrl(downloadUrl)
    window.open(earthMapUrl, '_blank')
  }

type UseGeoAttributeDataLayerProps = {
  activationKey?: string | null
  attributeDef: ArenaAnyNodeDef
  markersColor?: string
  editingRecordUuid?: ArenaUuid | null
  checked?: boolean
  fitOnActivation?: boolean
  onPointsLoaded?: GeoAttributePointsLoadedHandler | null
  pointsFilter?: GeoAttributePointsFilter | null
}

export const useGeoAttributeDataLayer = (props: UseGeoAttributeDataLayerProps) => {
  const {
    activationKey = null,
    attributeDef,
    markersColor,
    editingRecordUuid,
    checked = false,
    fitOnActivation = true,
    onPointsLoaded = null,
    pointsFilter = null,
  } = props

  const attributeDefUuid = NodeDef.getUuid(attributeDef)

  const dispatch = useAppDispatch()
  const i18n = useI18n()
  const lang = useSurveyPreferredLang()
  const survey = useSurvey()
  const map = useMap()

  const surveyId = Survey.getId(survey)

  const [state, setState] = useState({
    query: Query.create(),
    data: null,
    editedRecordQuery: Query.create(),
    points: [] as GeoAttributePointFeature[],
    pointIndexByDataIndex: [] as number[],
  })

  const nodeDefParent = useMemo(
    () => Survey.getNodeDefAncestorMultipleEntity(attributeDef)(survey),
    [attributeDef, survey]
  )
  const ancestorsKeyAttributeDefs = useMemo(
    () => Survey.getNodeDefAncestorsKeyAttributes(attributeDef)(survey),
    [attributeDef, survey]
  )

  const { editedRecordQuery, points, query } = state

  const layerInnerName = useMemo(
    () =>
      Survey.getNodeDefPath({
        nodeDef: attributeDef,
        showLabels: true,
        labelLang: lang,
        includeRootEntity: false,
      })(survey),
    [attributeDef, lang, survey]
  )

  const onEarthMapButtonClick = useCallback(async () => {
    const job = await API.startGeoAttributeJsonDataExport({ surveyId, attributeDefUuid })
    dispatch(JobActions.showJobMonitor({ autoHide: true, job, onComplete: onGeoJsonDataExportComplete({ surveyId }) }))
  }, [attributeDefUuid, dispatch, surveyId])

  const layerEarthMapButtonId = `geo-attribute-layer-earth-map-btn-${attributeDefUuid}`
  const layerColorPickerId = `geo-attribute-layer-color-picker-${attributeDefUuid}`

  const earthMapButtonHtml = `<button id="${layerEarthMapButtonId}" class="layer-selector-earth-map-btn" title="Earth Map"><img height="14" width="14" src="/img/of_earth_map_icon_small.png" /></button>`

  const { layerName, currentMarkersColor } = useLayerColorPicker({
    colorPickerId: layerColorPickerId,
    innerName: layerInnerName,
    extraButtons: earthMapButtonHtml,
    initialColor: markersColor,
  })

  const earthMapButton = document.getElementById(layerEarthMapButtonId)

  useEffect(() => {
    if (!earthMapButton) return
    earthMapButton.addEventListener('click', onEarthMapButtonClick)
    return () => earthMapButton.removeEventListener('click', onEarthMapButtonClick)
  }, [earthMapButton, onEarthMapButtonClick])

  const createDataQuery = useCallback(
    () =>
      Query.create({
        entityDefUuid: NodeDef.getUuid(nodeDefParent),
        attributeDefUuids: [...ancestorsKeyAttributeDefs.map((nd) => NodeDef.getUuid(nd)), attributeDefUuid],
      }),
    [ancestorsKeyAttributeDefs, attributeDefUuid, nodeDefParent]
  )

  // guard against fetching the same data twice when the layer is checked on mount
  const dataRequestedRef = useRef(false)

  // on layer add, create query and fetch data; on layer remove, clear points
  useMapLayerToggle({
    layerName,
    onAdd: () => {
      if (dataRequestedRef.current) return
      dataRequestedRef.current = true
      setState((statePrev) => ({ ...statePrev, query: createDataQuery() }))
    },
    onRemove: () => {
      dataRequestedRef.current = false
      setState((statePrev) => ({ ...statePrev, query: Query.create(), points: [] }))
    },
  })

  // layers checked on mount cannot rely on the overlay add event alone
  useEffect(() => {
    if (!checked || dataRequestedRef.current) return
    dataRequestedRef.current = true
    setState((statePrev) => ({ ...statePrev, query: createDataQuery() }))
  }, [checked, createDataQuery])

  const {
    data: dataFetchedTemp,
    //  count, dataEmpty, dataLoaded, dataLoading, limit, offset, setLimit, setOffset, setData
  } = useDataQuery({ query, limitData: false })

  // exclude data with null coordinate values
  const dataFetched = useMemo(
    () => dataFetchedTemp?.filter((item) => !Objects.isEmpty(item[NodeDef.getName(attributeDef)])),
    [attributeDef, dataFetchedTemp]
  )

  // when data has been loaded, convert fetched items to GEOJson points
  useEffect(() => {
    if (!dataFetched) return

    const {
      bounds,
      pointIndexByDataIndex: _pointIndexByDataIndex,
      points: _points,
    } = convertDataToGeoJsonPoints({
      data: dataFetched,
      attributeDef,
      nodeDefParent,
      survey,
      i18n,
    })

    // eslint-disable-next-line react-hooks/set-state-in-effect -- points are also changed by the layer toggle and the edited record
    setState((statePrev) => ({
      ...statePrev,
      data: dataFetched,
      pointIndexByDataIndex: _pointIndexByDataIndex,
      points: _points,
    }))

    if (_points.length > 0 && map.getZoom() < 5) {
      // pan map into layer bounds center
      map.panTo(bounds.getCenter())
    }
  }, [attributeDef, dataFetched, i18n, map, nodeDefParent, survey])

  // fetch record data on edited record query updates
  const { data: dataEditedRecord } = useDataQuery({ query: editedRecordQuery })

  useOnEditedRecordDataFetched({
    survey,
    attributeDef,
    nodeDefParent,
    editingRecordUuid,
    dataEditedRecord,
    state,
    setState,
  })

  useEffect(() => {
    onPointsLoaded?.({ layerKey: attributeDefUuid, points })
  }, [attributeDefUuid, onPointsLoaded, points])

  const visiblePoints = useMemo(() => (pointsFilter ? points.filter(pointsFilter) : points), [points, pointsFilter])

  // zoom to the layer once per activation (the assistant's "Show on map"), when its points are there
  const zoomedKeyRef = useRef(null)
  useEffect(() => {
    if (
      fitOnActivation &&
      activationKey &&
      activationKey !== zoomedKeyRef.current &&
      fitLayerBounds(map, visiblePoints)
    ) {
      zoomedKeyRef.current = activationKey
    }
  }, [activationKey, fitOnActivation, map, visiblePoints])

  const { clusters, clusterExpansionZoomExtractor, clusterIconCreator, getClusterLeaves } = useMapClusters({
    points: visiblePoints,
  })

  return {
    layerName,
    layerInnerName,
    currentMarkersColor,
    clusters,
    clusterExpansionZoomExtractor,
    clusterIconCreator,
    getClusterLeaves,
    totalPoints: visiblePoints.length,
    points: visiblePoints,
  }
}
