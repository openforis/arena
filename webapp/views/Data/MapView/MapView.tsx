import './MapView.scss'

import React, { useCallback, useMemo, useState } from 'react'
import { useLocation } from 'react-router'

import type { ArenaAnyNodeDef, ArenaCategoryLevel, ArenaSurvey, ArenaUuid } from '@openforis/arena-core'

import { isHexColor } from '@core/colorUtils'
import * as Category from '@core/survey/category'
import * as CategoryLevel from '@core/survey/categoryLevel'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as SurveyAreaOfInterest from '@core/survey/surveyAreaOfInterest'
import * as SurveyFile from '@core/survey/surveyFile'
import { useRandomColors } from '@webapp/components/hooks/useRandomColors'
import { MapContainer } from '@webapp/components/MapContainer'
import type { SurveyFileRef } from '@webapp/components/MapContainer/fileLayers'
import type { MapRailTab, MapWorkspaceRecords } from '@webapp/components/MapContainer/workspace/mapWorkspaceTypes'
import { findSearchSelectId } from '@webapp/components/MapContainer/workspace/search/mapSearchQuery'
import { exitFullScreen } from '@webapp/components/MapContainer/workspace/tools/useFullScreen'
import * as API from '@webapp/service/api'
import { useSurvey, useSurveyInfo, useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { RecordEditModal } from '../common/RecordEditModal'

import { GeoAttributeDataLayer } from './GeoAttributeDataLayer'
import { MapLayersPanel, MapLayersPanelProvider } from './MapLayersPanel'
import { type ActiveLayer, useMapLayersPanel } from './MapLayersPanel/MapLayersPanelContext'
import { buildRecordCandidates, selectRecordCandidate } from './mapRecordCandidates'
import { SamplingPointDataLayer } from './SamplingPointDataLayer'
import { SurveyFileLayer } from './SurveyFileLayer/SurveyFileLayer'

type LayerGroup = {
  label: string
  count: number
}

type AiSearch = { text: string; key: string; layerKey: string | null }

type MapViewContentProps = {
  layers: React.ReactElement[]
  overlayGroups: LayerGroup[]
  aiSearch: AiSearch | null
}

// the Records tab: the records of the shown layers, to go from one to the next as in the former side panel
const RECORDS_RAIL_TABS: MapRailTab[] = [
  {
    key: 'records',
    labelKey: 'map:mapWorkspace.rail.tabs.records',
    titleKey: 'map:mapWorkspace.rail.titles.records',
    iconName: 'list',
    content: <MapLayersPanel />,
  },
]

// MapContainer must always occupy the same position in the React tree so Leaflet never unmounts
const MapViewContent = ({ layers, overlayGroups, aiSearch }: MapViewContentProps) => {
  const { activeLayers, selectPoint } = useMapLayersPanel()
  // the search finds the records the Records tab lists
  const records = useMemo<MapWorkspaceRecords>(() => {
    // the record the assistant asked for: undefined until its layer has points, then the only matching record or null
    const requestedLayer = aiSearch?.layerKey
      ? activeLayers.find((layer: ActiveLayer) => layer.key === aiSearch.layerKey)
      : undefined
    const selectId = !aiSearch?.layerKey
      ? null
      : requestedLayer && findSearchSelectId(buildRecordCandidates([requestedLayer]), aiSearch.text)
    return {
      candidates: buildRecordCandidates(activeLayers),
      onSelect: (id: string) => selectRecordCandidate({ id, activeLayers, selectPoint }),
      searchRequest: aiSearch
        ? {
            text: aiSearch.text,
            key: aiSearch.key,
            selectId,
          }
        : undefined,
    }
  }, [activeLayers, aiSearch, selectPoint])

  return (
    <MapContainer
      variant="full"
      layers={layers}
      overlayGroups={overlayGroups}
      extraRailTabs={RECORDS_RAIL_TABS}
      records={records}
    />
  )
}

const getGeoAttributeLayerMarkersColor = ({
  attributeDef,
  defaultColor,
}: {
  attributeDef: ArenaAnyNodeDef
  defaultColor: string
}): string => {
  if (!NodeDef.isCoordinate(attributeDef)) return defaultColor

  const mapMarkerColor = NodeDef.getMapMarkerColor(attributeDef)
  return isHexColor(mapMarkerColor) ? mapMarkerColor : defaultColor
}

const getSamplingPointDataLevels = (survey: ArenaSurvey): ArenaCategoryLevel[] => {
  const samplingPointDataCategory = Survey.getSamplingPointDataCategory(survey)
  const samplingPointDataCoordinatesDefined =
    Category.getItemExtraDefKeys(samplingPointDataCategory).includes('location')

  return samplingPointDataCoordinatesDefined ? Category.getLevelsArray(samplingPointDataCategory) : []
}

type MapWrapperState = {
  editingRecordUuid: ArenaUuid | null
  editingParentNodeUuid: ArenaUuid | null
  lastRecordEditModalState: unknown
}

const MapWrapper = () => {
  const i18n = useI18n()
  const lang = useSurveyPreferredLang()
  const survey = useSurvey()

  // the assistant asks for a layer through the router state; the key changes on every navigation, so each ask counts
  const { state: locationState, key: locationKey } = useLocation()
  const requestedUuid: ArenaUuid | null = locationState?.aiMapLayer?.uuid ?? null
  const requestedSearch: string | null = locationState?.aiMapLayer?.search ?? null
  const aiSearch = useMemo<AiSearch | null>(
    () => (requestedSearch ? { text: requestedSearch, key: locationKey, layerKey: requestedUuid } : null),
    [locationKey, requestedSearch, requestedUuid]
  )
  // requested layers stay checked for the life of the view, so a later request does not remove them
  const [requestedUuids, setRequestedUuids] = useState<ReadonlySet<ArenaUuid>>(new Set())
  if (requestedUuid && !requestedUuids.has(requestedUuid)) setRequestedUuids(new Set(requestedUuids).add(requestedUuid))

  const surveyInfo = useSurveyInfo()
  const surveyId = Survey.getId(survey)

  const [state, setState] = useState<MapWrapperState>({
    editingRecordUuid: null,
    editingParentNodeUuid: null,
    lastRecordEditModalState: null,
  })
  const { editingRecordUuid, editingParentNodeUuid, lastRecordEditModalState } = state

  const geoAttributeDefs = useMemo(
    () =>
      Survey.getNodeDefsArray(survey).filter(
        (nodeDef: ArenaAnyNodeDef) => NodeDef.isGeo(nodeDef) || NodeDef.isCoordinate(nodeDef)
      ),
    [survey]
  )
  const samplingPointDataLevels = useMemo(() => getSamplingPointDataLevels(survey), [survey])

  const preloadedLayerRefs = useMemo((): SurveyFileRef[] => {
    if (!Survey.isPreloadedMapLayersEnabled(surveyInfo)) return []

    return Survey.getPreloadedMapLayers(surveyInfo).map((preloadedMapLayer: SurveyFile.SurveyFile) => ({
      fileUuid: SurveyFile.getUuid(preloadedMapLayer),
      fileName: SurveyFile.getName(preloadedMapLayer),
      label: SurveyFile.getLabel(lang)(preloadedMapLayer),
    }))
  }, [lang, surveyInfo])

  const areaOfInterestRefs = useMemo(
    (): SurveyFileRef[] =>
      SurveyAreaOfInterest.getAreasOfInterest(surveyInfo).map((areaOfInterest) => ({
        fileUuid: areaOfInterest.fileUuid,
        fileName: areaOfInterest.fileName,
        label: SurveyAreaOfInterest.getLabel(lang)(areaOfInterest),
      })),
    [lang, surveyInfo]
  )

  const layerColors = useRandomColors(
    samplingPointDataLevels.length + geoAttributeDefs.length + preloadedLayerRefs.length
  )

  const onRecordEditClick = useCallback((params?: { recordUuid?: ArenaUuid; parentUuid?: ArenaUuid }) => {
    const { recordUuid, parentUuid } = params ?? {}
    exitFullScreen()
    setState((statePrev) => ({
      ...statePrev,
      editingRecordUuid: recordUuid ?? null,
      editingParentNodeUuid: parentUuid ?? null,
    }))
  }, [])

  const closeRecordEditor = useCallback(() => {
    setState((statePrev) => ({ ...statePrev, editingRecordUuid: null, editingParentNodeUuid: null }))
  }, [])

  const onRecordEditorClose = useCallback(({ modalState: lastRecordEditModalState }: { modalState: unknown }) => {
    setState((statePrev) => ({ ...statePrev, lastRecordEditModalState }))
  }, [])

  const createRecordFromSamplingPointDataItem = useCallback(
    async ({ itemUuid, callback }: { itemUuid: ArenaUuid; callback?: (params: { recordUuid: ArenaUuid }) => void }) => {
      const recordUuid = await API.createRecordFromSamplingPointDataItem({ surveyId, itemUuid })
      exitFullScreen()
      setState((statePrev) => ({ ...statePrev, editingRecordUuid: recordUuid }))
      callback?.({ recordUuid })
    },
    [surveyId]
  )

  const layers = useMemo(
    () => [
      // same order as the overlay groups
      ...[...preloadedLayerRefs, ...areaOfInterestRefs].map((surveyFile) => (
        <SurveyFileLayer key={surveyFile.fileUuid} surveyFile={surveyFile} />
      )),

      ...samplingPointDataLevels.map((level: ArenaCategoryLevel, index: number) => (
        <SamplingPointDataLayer
          key={CategoryLevel.getUuid(level)}
          levelIndex={CategoryLevel.getIndex(level)}
          markersColor={layerColors[preloadedLayerRefs.length + index]}
          onRecordEditClick={onRecordEditClick}
          createRecordFromSamplingPointDataItem={createRecordFromSamplingPointDataItem}
        />
      )),

      ...geoAttributeDefs.map((attributeDef: ArenaAnyNodeDef, index: number) => (
        <GeoAttributeDataLayer
          key={NodeDef.getUuid(attributeDef)}
          attributeDef={attributeDef}
          checked={requestedUuids.has(NodeDef.getUuid(attributeDef))}
          activationKey={requestedUuid === NodeDef.getUuid(attributeDef) ? locationKey : null}
          // with a search the map goes to the record or coordinates, not to the layer
          fitOnActivation={!requestedSearch}
          markersColor={getGeoAttributeLayerMarkersColor({
            attributeDef,
            defaultColor: layerColors[preloadedLayerRefs.length + samplingPointDataLevels.length + index],
          })}
          onRecordEditClick={onRecordEditClick}
        />
      )),
    ],
    [
      areaOfInterestRefs,
      createRecordFromSamplingPointDataItem,
      geoAttributeDefs,
      layerColors,
      locationKey,
      onRecordEditClick,
      preloadedLayerRefs,
      requestedSearch,
      requestedUuid,
      requestedUuids,
      samplingPointDataLevels,
    ]
  )

  const overlayGroups = useMemo(() => {
    const layersCountByGroup = {
      preloadedLayers: preloadedLayerRefs.length,
      areasOfInterest: areaOfInterestRefs.length,
      samplingPointData: samplingPointDataLevels.length,
      inputData: geoAttributeDefs.length,
    }
    return Object.entries(layersCountByGroup)
      .map(([groupKey, groupLayersCount]) => ({
        label: i18n.t(`dataView:mapView.layersControl.${groupKey}`),
        count: groupLayersCount,
      }))
      .filter((g) => g.count > 0)
  }, [
    areaOfInterestRefs.length,
    geoAttributeDefs.length,
    i18n,
    preloadedLayerRefs.length,
    samplingPointDataLevels.length,
  ])

  if (layers.length > 0 && layerColors.length === 0) {
    // layer colors not generated yet
    return null
  }

  return (
    <MapLayersPanelProvider>
      <div className="map-view-layout">
        <MapViewContent layers={layers} overlayGroups={overlayGroups} aiSearch={aiSearch} />
      </div>
      {editingRecordUuid && (
        <RecordEditModal
          initialState={lastRecordEditModalState as object}
          onClose={onRecordEditorClose}
          onRequestClose={closeRecordEditor}
          recordUuid={editingRecordUuid}
          parentNodeUuid={editingParentNodeUuid}
        />
      )}
    </MapLayersPanelProvider>
  )
}

export const MapView = MapWrapper
