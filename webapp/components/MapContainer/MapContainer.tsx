import './Map.scss'

import { type ReactNode, useEffect } from 'react'
import type { GeoJsonObject } from 'geojson'
import type { LatLngBoundsExpression } from 'leaflet'
import L from 'leaflet'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { GeoJSON, MapContainer as RLMapContainer, useMap as useLeafletMap, ZoomControl } from 'react-leaflet'

import { ButtonSave } from '@webapp/components'
import i18nInstance from '@webapp/store/system/i18n/i18nInstance'

import { MapContextProvider } from './MapContext'
import { MapLayersControl } from './MapLayersControl'
import { MapMarker } from './MapMarker'
import { INITIAL_ZOOM_LEVEL, MAP_MAX_ZOOM, MAP_MIN_ZOOM } from './mapZoom'
import { useMap } from './useMap'
import { UtmGrid } from './UtmGrid'
import { CustomOverlaysRegistrar } from './workspace/customLayers/CustomOverlaysRegistrar'
import { MapCustomLayersProvider } from './workspace/customLayers/MapCustomLayersContext'
import { MapCustomOverlaysProvider } from './workspace/layers/MapCustomOverlaysContext'
import { MapWorkspace } from './workspace/MapWorkspace'
import { MapInstanceBridge, MapWorkspaceProvider } from './workspace/MapWorkspaceContext'
import type { MapRailTab, MapWorkspaceRecords } from './workspace/mapWorkspaceTypes'
import { useMapRailTabs } from './workspace/rail/useMapRailTabs'

// workaround to show leaflet marker icon
L.Marker.prototype.options.icon = L.icon({
  iconSize: [25, 41],
  iconAnchor: [10, 41],
  popupAnchor: [2, -40],
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})
// markers using the default icon (e.g. KML points without icon style): image URLs are the bundled ones, not prefixed
L.Icon.Default.imagePath = ''
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
})
// end of workaround

// Explicit, unconditional map-level maxZoom keeps map.getMaxZoom() finite and stable
// regardless of which base layer is active. Without it, Leaflet derives the max
// dynamically from whichever GridLayer-based TileLayers are currently registered - but
// the Equal Earth base layer isn't a GridLayer and registers no zoom bound at all, so
// with it active the derived max becomes Infinity, which broke useFlyToPoint's
// map.flyTo(latlng, Infinity) (NaN propagates through Leaflet's flyTo animation math
// and throws) and made ClusterMarker's "already at max zoom" check permanently false.
// 17 matches the highest maxZoom among the existing raster layers (ESRI World
// Imagery); layers with a lower native maxZoom (e.g. ESRI Terrain's 9) still stop
// fetching new tiles at their own maxZoom and show stretched tiles beyond it - same as
// normal over-zoom behavior, this doesn't change what tiles are available.
const MAP_MAX_BOUNDS: LatLngBoundsExpression = [
  [180, -Infinity],
  [-180, Infinity],
]

const MapResizeHandler = () => {
  const map = useLeafletMap()

  useEffect(() => {
    const container = map.getContainer()
    let rafId
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => map.invalidateSize())
    })
    observer.observe(container)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(rafId)
    }
  }, [map])

  return null
}

type MapContainerProps = {
  baseLayersLabel?: string
  centerPoint?: Record<string, any>
  // rendered inside the Leaflet map (e.g. layers using react-leaflet's useMap)
  children?: ReactNode
  editable?: boolean
  extraRailTabs?: MapRailTab[]
  geoJson?: GeoJsonObject
  layers?: any[]
  markerPoint?: Record<string, any>
  markerTitle?: string
  onMarkerPointChange?: (...args: any[]) => any
  overlayGroups?: any[]
  records?: MapWorkspaceRecords
  variant?: 'full' | 'compact'
}

export const MapContainer = (props: MapContainerProps) => {
  const {
    baseLayersLabel,
    centerPoint,
    children = null,
    editable = false,
    extraRailTabs,
    geoJson = null,
    layers = [],
    markerPoint,
    markerTitle,
    onMarkerPointChange,
    overlayGroups,
    records,
    variant = 'compact',
  } = props
  const { centerPositionLatLon, markerPointUpdated, markerPointUpdatedToString, onMarkerPointUpdated, onSaveClick } =
    useMap({ centerPoint, geoJson, markerPoint, onMarkerPointChange })
  // before the early return: hooks run on every render
  const railTabs = useMapRailTabs({ variant, extraRailTabs, dataLayersCount: layers.length })

  if (!centerPositionLatLon) {
    return null
  }

  const markerPointUpdatedValid =
    markerPointUpdated && Number.isFinite(markerPointUpdated.x) && Number.isFinite(markerPointUpdated.y)

  const markerUpdatedText = markerPointUpdatedValid
    ? markerPointUpdatedToString
    : i18nInstance.t('map:mapView.locationNotValidOrOutOfRange')

  const mapElement = (
    <RLMapContainer
      center={centerPositionLatLon}
      doubleClickZoom={false}
      zoomControl={false}
      zoom={INITIAL_ZOOM_LEVEL}
      minZoom={MAP_MIN_ZOOM}
      maxZoom={MAP_MAX_ZOOM}
      maxBounds={MAP_MAX_BOUNDS}
      maxBoundsViscosity={1}
    >
      <MapInstanceBridge />
      <MapResizeHandler />
      <MapLayersControl layers={layers} baseLayersLabel={baseLayersLabel} overlayGroups={overlayGroups} />
      <MapMarker editable={editable} point={markerPoint} onPointUpdated={onMarkerPointUpdated} title={markerTitle} />
      {geoJson && <GeoJSON data={geoJson} />}
      {children}
      <UtmGrid />
      <ZoomControl position="bottomright" />
    </RLMapContainer>
  )

  return (
    <div className={`map-wrapper map-wrapper--${variant}${editable ? ' editable' : ''}`}>
      <MapContextProvider>
        <MapWorkspaceProvider variant={variant}>
          <MapCustomOverlaysProvider>
            <MapCustomLayersProvider>
              {/* compact maps have no Layers tab: they get custom base maps only */}
              {variant === 'full' && <CustomOverlaysRegistrar />}
              <MapWorkspace
                hint={editable ? i18nInstance.t('map:mapView.locationEditInfo') : null}
                railTabs={railTabs}
                records={records}
                mapElement={mapElement}
              />
            </MapCustomLayersProvider>
          </MapCustomOverlaysProvider>
        </MapWorkspaceProvider>
      </MapContextProvider>

      {editable && (
        <div className="button-bar">
          {markerPointUpdated && (
            <div className="location-updated-label">
              <label>
                {i18nInstance.t('map:mapView.locationUpdated')}:<span>{markerUpdatedText}</span>
              </label>
            </div>
          )}
          <ButtonSave disabled={!markerPointUpdated || !markerPointUpdatedValid} onClick={onSaveClick} />
        </div>
      )}
    </div>
  )
}
