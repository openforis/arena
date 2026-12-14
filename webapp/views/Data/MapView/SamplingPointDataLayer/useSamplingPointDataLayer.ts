import { useCallback, useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { latLngBounds } from 'leaflet'
import { useMap } from 'react-leaflet'

import { PointFactory, Points } from '@openforis/arena-core'

import { GeoJsonUtils } from '@core/geo/geoJsonUtils'
import * as Survey from '@core/survey/survey'
import { useIsMountedRef } from '@webapp/components/hooks'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { useSurvey } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { LoaderActions } from '@webapp/store/ui'
import { useLayerColorPicker, useMapClusters, useMapLayerToggle } from '../common'
import type { SamplingPointFeature } from '../common/mapPointTypes'

const itemsPageSize = 10000

const _convertItemsToPoints = (items) => {
  const bounds = latLngBounds([]) // keep track of the layer bounds to calculate its center and pan the map into it

  const points = items.reduce((acc: SamplingPointFeature[], item) => {
    const { codes: itemCodes, latLng, location, uuid: itemUuid, recordUuid } = item
    if (!latLng) return acc

    const locationPoint = Points.parse(location)

    const [lat, long] = latLng
    const itemLatLongPoint = PointFactory.createInstance({ x: long, y: lat })

    bounds.extend([lat, long])

    acc.push(
      GeoJsonUtils.createPointFeature({
        x: long,
        y: lat,
        properties: {
          ancestorsKeys: itemCodes,
          cluster: false,
          itemUuid,
          itemCodes,
          itemLatLongPoint,
          key: itemUuid,
          location,
          locationPoint,
          recordUuid,
        },
      })
    )
    return acc
  }, [])

  return { points, bounds }
}

const _fetchItems = async ({ surveyId, levelIndex, fetchCancelRef, isMountedRef }) => {
  const items = []
  let offset = 0
  while (isMountedRef.current) {
    const { request: itemsRequest, cancel: itemsFetchCancel } = API.fetchSamplingPointData({
      surveyId,
      levelIndex,
      limit: itemsPageSize,
      offset,
    })

    fetchCancelRef.current = itemsFetchCancel

    try {
      const {
        data: { items: itemsFetchedCurrent },
      } = await itemsRequest

      if (itemsFetchedCurrent.length === 0) break

      items.push(...itemsFetchedCurrent)
      offset += itemsFetchedCurrent.length

      if (itemsFetchedCurrent.length < itemsPageSize) break
    } catch (error) {
      if (axios.isCancel(error)) {
        break
      }
      throw error
    } finally {
      fetchCancelRef.current = null
    }
  }

  return items
}

export const useSamplingPointDataLayer = (props) => {
  const { levelIndex = 0, markersColor } = props

  const dispatch = useAppDispatch()
  const i18n = useI18n()
  const isMountedRef = useIsMountedRef()
  const map = useMap()

  const fetchCancelRef = useRef(null)
  const [isLayerActive, setIsLayerActive] = useState(false)
  const [state, setState] = useState<{
    loaded: boolean
    loading: boolean
    points: SamplingPointFeature[]
    items: unknown[]
  }>({ loaded: false, loading: false, points: [], items: [] })
  const { loaded, loading, points, items } = state

  const survey = useSurvey()
  const surveyId = Survey.getId(survey)

  const overlayInnerName = i18n.t(
    loading ? 'map:mapView.samplingPointDataLayerNameLoading' : 'map:mapView.samplingPointDataLayerName',
    { level: levelIndex + 1 }
  )

  const layerKey = `sampling-point-data-layer-color-picker-${levelIndex}`

  const { layerName: overlayName, currentMarkersColor } = useLayerColorPicker({
    colorPickerId: layerKey,
    innerName: overlayInnerName,
    initialColor: markersColor,
  })

  const fetchItemsAndConvertIntoPoints = useCallback(async () => {
    dispatch(LoaderActions.showLoader())
    try {
      const items = await _fetchItems({ surveyId, levelIndex, fetchCancelRef, isMountedRef })
      const { points, bounds } = _convertItemsToPoints(items)

      // pan map into layer bounds center
      if (map.getZoom() < 5 && points.length > 0) {
        map.panTo(bounds.getCenter())
      }
      setState((statePrev) => ({ ...statePrev, loaded: true, loading: false, points, items }))
    } finally {
      dispatch(LoaderActions.hideLoader())
    }
  }, [dispatch, isMountedRef, levelIndex, map, surveyId])

  useMapLayerToggle({
    layerName: overlayName,
    layerKey,
    onAdd: () => {
      setIsLayerActive(true)
      const shouldLoadItems = !loaded && !loading
      if (shouldLoadItems) {
        fetchItemsAndConvertIntoPoints()
      }
      setState((statePrev) => ({ ...statePrev, loading: shouldLoadItems }))
    },
    onRemove: () => {
      setIsLayerActive(false)
    },
  })

  // cancel items fetch (if any) on unmount
  useEffect(() => {
    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      fetchCancelRef.current?.()
    }
  }, [])

  const { clusters, clusterExpansionZoomExtractor, clusterIconCreator, getClusterLeaves } = useMapClusters({ points })

  return {
    clusters,
    clusterExpansionZoomExtractor,
    clusterIconCreator,
    getClusterLeaves,
    isLayerActive,
    overlayInnerName,
    overlayName,
    currentMarkersColor,
    totalPoints: points.length,
    items,
    points,
  }
}
