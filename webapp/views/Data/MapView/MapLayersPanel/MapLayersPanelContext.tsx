import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react'

import type { ArenaUuid } from '@openforis/arena-core'

import { SortOrder } from '@core/sortOrder'
import type { MapPointProperties } from '../common/mapPointTypes'

// point of a layer listed in the panel (geo attribute or sampling point): record and parent only for geo attributes
export type MapLayerPoint = {
  geometry: { coordinates: number[] }
  properties: MapPointProperties & {
    ancestorsKeys: string[]
    parentUuid?: ArenaUuid
    recordUuid?: ArenaUuid
    recordOwnerUuid?: ArenaUuid
  }
}

export type ActiveLayer = {
  key: string
  layerName: string
  points: MapLayerPoint[]
  flyToPoint: (point: MapLayerPoint) => void
}

export type MapSortOrder = 'none' | SortOrder

export const SORT_ORDER_NEXT: Record<MapSortOrder, MapSortOrder> = {
  none: SortOrder.asc,
  [SortOrder.asc]: SortOrder.desc,
  [SortOrder.desc]: 'none',
}

const naturalCompare = (a: string, b: string): number => {
  const numA = Number(a)
  const numB = Number(b)
  if (Number.isFinite(numA) && Number.isFinite(numB)) return numA - numB
  return a.localeCompare(b)
}

const compareAncestorsKeys = (keysA: string[], keysB: string[]): number => {
  const len = Math.min(keysA.length, keysB.length)
  for (let i = 0; i < len; i++) {
    const cmp = naturalCompare(keysA[i], keysB[i])
    if (cmp !== 0) return cmp
  }
  return keysA.length - keysB.length
}

export const applySortOrder = <P extends MapLayerPoint>(points: P[], sortOrder: MapSortOrder): P[] => {
  if (sortOrder === 'none') return points
  return [...points].sort((a, b) => {
    const cmp = compareAncestorsKeys(a.properties.ancestorsKeys, b.properties.ancestorsKeys)
    return sortOrder === SortOrder.asc ? cmp : -cmp
  })
}

type MapLayersPanelContextType = {
  activeLayers: ActiveLayer[]
  layerSortOrders: Record<string, MapSortOrder>
  selectedPointKey: string | null
  registerLayer: (layer: ActiveLayer) => void
  unregisterLayer: (params: { key: string }) => void
  selectPoint: (key: string | null) => void
  setLayerSortOrder: (layerKey: string, sortOrder: MapSortOrder) => void
}

const MapLayersPanelContext = createContext<MapLayersPanelContextType>({
  activeLayers: [],
  layerSortOrders: {},
  selectedPointKey: null,
  registerLayer: () => {},
  unregisterLayer: () => {},
  selectPoint: () => {},
  setLayerSortOrder: () => {},
})

type MapLayersPanelProviderProps = {
  children: ReactNode
}

export const MapLayersPanelProvider = ({ children }: MapLayersPanelProviderProps) => {
  const [activeLayers, setActiveLayers] = useState<ActiveLayer[]>([])
  const [selectedPointKey, setSelectedPointKey] = useState<string | null>(null)
  const [layerSortOrders, setLayerSortOrders] = useState<Record<string, MapSortOrder>>({})

  const registerLayer = useCallback(({ key, layerName, points, flyToPoint }: ActiveLayer) => {
    setActiveLayers((prev) => {
      const existingIndex = prev.findIndex((l) => l.key === key)
      if (existingIndex !== -1) {
        const updated = [...prev]
        updated[existingIndex] = { key, layerName, points, flyToPoint }
        return updated
      }
      return [...prev, { key, layerName, points, flyToPoint }]
    })
  }, [])

  const unregisterLayer = useCallback(({ key }: { key: string }) => {
    setActiveLayers((prev) => prev.filter((l) => l.key !== key))
    setLayerSortOrders((prev) => {
      const rest = { ...prev }
      delete rest[key]
      return rest
    })
  }, [])

  const selectPoint = useCallback((key: string | null) => {
    setSelectedPointKey(key)
  }, [])

  const setLayerSortOrder = useCallback((layerKey: string, sortOrder: MapSortOrder) => {
    setLayerSortOrders((prev) => ({ ...prev, [layerKey]: sortOrder }))
  }, [])

  const mapLayersContextValue = useMemo(
    () => ({
      activeLayers,
      layerSortOrders,
      selectedPointKey,
      registerLayer,
      unregisterLayer,
      selectPoint,
      setLayerSortOrder,
    }),
    [activeLayers, layerSortOrders, selectedPointKey, registerLayer, unregisterLayer, selectPoint, setLayerSortOrder]
  )

  return <MapLayersPanelContext.Provider value={mapLayersContextValue}>{children}</MapLayersPanelContext.Provider>
}

export const useMapLayersPanel = () => useContext(MapLayersPanelContext)
