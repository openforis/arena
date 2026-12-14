import React, { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { SortOrder } from '@core/sortOrder'
import { AppIcon } from '@webapp/components/AppIcon'
import { useMapWorkspace } from '@webapp/components/MapContainer/workspace/MapWorkspaceContext'
import {
  AccordionBase,
  AccordionBaseDetails,
  AccordionBaseSummary,
  Box,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  TooltipBase,
  Typography,
} from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'
import { themeColors, withAlpha } from '@webapp/theme/tokens'

import {
  applySortOrder,
  type MapLayerPoint,
  type MapSortOrder,
  SORT_ORDER_NEXT,
  useMapLayersPanel,
} from './MapLayersPanelContext'

const SUMMARY_HOVER_BG = `color-mix(in srgb, ${themeColors.secondaryContainer}, ${themeColors.primary} 10%)`

const ITEM_HEIGHT = 36
const OVERSCAN = 4

// Bypasses MUI's Collapse so flex layout propagates cleanly to AccordionDetails.
const NoTransition: FC<{ children?: React.ReactNode; in?: boolean }> = ({ children, in: inProp }) =>
  inProp ? <>{children}</> : null

type PointListItemProps = {
  point: MapLayerPoint
  isSelected: boolean
  onClick: (point: MapLayerPoint) => void
}

const PointListItem: FC<PointListItemProps> = ({ point, isSelected, onClick }) => {
  const { key, ancestorsKeys } = point.properties
  const label = ancestorsKeys.join(' - ')
  return (
    <ListItemButton
      key={key}
      dense
      onClick={() => onClick(point)}
      sx={{
        height: ITEM_HEIGHT,
        borderLeft: `3px solid ${isSelected ? themeColors.primary : 'transparent'}`,
        bgcolor: isSelected ? withAlpha(themeColors.primary, 0.1) : 'transparent',
        pl: isSelected ? 1.25 : 1.5,
        '&:hover': {
          bgcolor: withAlpha(themeColors.primary, isSelected ? 0.15 : 0.06),
        },
      }}
    >
      <ListItemText
        primary={label}
        slotProps={{
          primary: {
            noWrap: true,
            sx: {
              fontSize: '0.8rem',
              fontWeight: isSelected ? 600 : 400,
              color: isSelected ? themeColors.primary : themeColors.onSurface,
            },
          },
        }}
      />
    </ListItemButton>
  )
}

type SortButtonProps = {
  sortOrder: MapSortOrder
  onClick: (e: React.MouseEvent) => void
}

const SortButton: FC<SortButtonProps> = ({ sortOrder, onClick }) => {
  const i18n = useI18n()
  const { portalContainer } = useMapWorkspace()
  const tooltipKeyBySortOrder: Record<MapSortOrder, string> = {
    [SortOrder.asc]: 'common.sortDesc',
    [SortOrder.desc]: 'common.sortNone',
    none: 'common.sortAsc',
  }
  const tooltipKey = tooltipKeyBySortOrder[sortOrder]
  const iconName = sortOrder === SortOrder.desc ? 'sortDesc' : 'sortAsc'
  return (
    <TooltipBase title={i18n.t(tooltipKey)} placement="right" slotProps={{ popper: { container: portalContainer } }}>
      <IconButton
        size="small"
        onClick={onClick}
        sx={{
          p: 0.25,
          ml: 0.5,
          borderRadius: 1,
          gap: 0.25,
          color: sortOrder === 'none' ? themeColors.onSurface : themeColors.primary,
          opacity: sortOrder === 'none' ? 0.4 : 1,
          '&:hover': { bgcolor: withAlpha(themeColors.primary, 0.12), opacity: 1 },
        }}
      >
        <AppIcon name={iconName} size={14} />
        <Typography component="span" sx={{ fontSize: '0.68rem', lineHeight: 1, color: 'inherit' }}>
          {i18n.t('common.sort')}
        </Typography>
      </IconButton>
    </TooltipBase>
  )
}

const scrollSelectedPointIntoView = ({
  container,
  selectedPointKey,
  sortedPoints,
}: {
  container: HTMLElement | null
  selectedPointKey: string | null
  sortedPoints: MapLayerPoint[]
}) => {
  if (!selectedPointKey || !container) return
  const idx = sortedPoints.findIndex((p) => p.properties.key === selectedPointKey)
  if (idx === -1) return
  const itemTop = idx * ITEM_HEIGHT
  const itemBottom = itemTop + ITEM_HEIGHT
  if (itemTop < container.scrollTop || itemBottom > container.scrollTop + container.clientHeight) {
    container.scrollTop = Math.max(0, itemTop - container.clientHeight / 2 + ITEM_HEIGHT / 2)
  }
}

type LayerAccordionProps = {
  layerKey: string
  layerName: string
  points: MapLayerPoint[]
  onItemClick: (point: MapLayerPoint) => void
  selectedPointKey: string | null
  onSelect: (key: string | null) => void
  isExpanded: boolean
  onToggleExpand: (event: React.SyntheticEvent, expanded: boolean) => void
  isSingleLayer: boolean
}

const LayerAccordion: FC<LayerAccordionProps> = ({
  layerKey,
  layerName,
  points,
  onItemClick,
  selectedPointKey,
  onSelect,
  isExpanded,
  onToggleExpand,
  isSingleLayer,
}) => {
  const i18n = useI18n()
  const { layerSortOrders, setLayerSortOrder } = useMapLayersPanel()
  const sortOrder: MapSortOrder = layerSortOrders[layerKey] ?? 'none'
  const containerRef = useRef<HTMLElement | null>(null)
  const [scrollTop, setScrollTop] = useState(0)
  const [containerHeight, setContainerHeight] = useState(400)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    setContainerHeight(el.clientHeight)
    const ro = new ResizeObserver(() => setContainerHeight(el.clientHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [isExpanded])

  const onScroll = useCallback((e: React.UIEvent<HTMLElement>) => setScrollTop(e.currentTarget.scrollTop), [])

  const handleSortToggle = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      setLayerSortOrder(layerKey, SORT_ORDER_NEXT[sortOrder])
    },
    [layerKey, setLayerSortOrder, sortOrder]
  )

  const sortedPoints = useMemo(() => applySortOrder(points, sortOrder), [points, sortOrder])

  useEffect(() => {
    scrollSelectedPointIntoView({ container: containerRef.current, selectedPointKey, sortedPoints })
  }, [selectedPointKey, sortedPoints])

  const totalHeight = sortedPoints.length * ITEM_HEIGHT
  const startIndex = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - OVERSCAN)
  const endIndex = Math.min(sortedPoints.length - 1, Math.ceil((scrollTop + containerHeight) / ITEM_HEIGHT) + OVERSCAN)
  const visiblePoints = sortedPoints.slice(startIndex, endIndex + 1)

  const handleItemClick = useCallback(
    (point: MapLayerPoint) => {
      // flying closes the open popup, which deselects its point: select afterwards
      onItemClick(point)
      onSelect(point.properties.key)
    },
    [onItemClick, onSelect]
  )

  return (
    <AccordionBase
      component="li"
      expanded={isExpanded}
      onChange={isSingleLayer ? undefined : onToggleExpand}
      disableGutters
      elevation={0}
      slots={{ transition: NoTransition as any }}
      slotProps={{
        heading: { sx: { flexShrink: 0 } },
        region: { sx: { display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' } },
      }}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        flex: isExpanded ? 1 : 'none',
        minHeight: 0,
        overflow: 'hidden',
        listStyle: 'none',
        borderRadius: '0 !important',
        borderBottom: `1px solid ${themeColors.outline}`,
        '&:before': { display: 'none' },
      }}
    >
      <AccordionBaseSummary
        expandIcon={isSingleLayer ? null : <AppIcon name="arrowDown" size={14} />}
        sx={{
          bgcolor: themeColors.secondaryContainer,
          color: themeColors.onSecondaryContainer,
          borderLeft: `3px solid ${themeColors.primary}`,
          minHeight: '0 !important',
          px: 1.5,
          flexShrink: 0,
          '& .MuiAccordionSummary-content': { my: 0.75, flexDirection: 'column', gap: 0.25, mr: 0.5 },
          ...(isSingleLayer ? { cursor: 'default', '&:hover': {} } : { '&:hover': { bgcolor: SUMMARY_HOVER_BG } }),
        }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.82rem', lineHeight: 1.3 }}>
          {layerName}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="caption" sx={{ color: 'inherit', opacity: 0.7, fontSize: '0.72rem', lineHeight: 1 }}>
            {i18n.t('dataView:mapView.layersPanel.markers', { count: points.length })}
          </Typography>
          <SortButton sortOrder={sortOrder} onClick={handleSortToggle} />
        </Box>
      </AccordionBaseSummary>
      <AccordionBaseDetails sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, p: 0 }}>
        <Box ref={containerRef} sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }} onScroll={onScroll}>
          <Box sx={{ height: totalHeight, position: 'relative' }}>
            <List dense disablePadding sx={{ position: 'absolute', top: startIndex * ITEM_HEIGHT, width: '100%' }}>
              {visiblePoints.map((point) => (
                <PointListItem
                  key={point.properties.key}
                  point={point}
                  isSelected={point.properties.key === selectedPointKey}
                  onClick={handleItemClick}
                />
              ))}
            </List>
          </Box>
        </Box>
      </AccordionBaseDetails>
    </AccordionBase>
  )
}

export const MapLayersPanel: FC = () => {
  const i18n = useI18n()
  const { activeLayers, selectedPointKey, selectPoint: setSelectedPointKey } = useMapLayersPanel()

  const [expandedLayerKey, setExpandedLayerKey] = useState<string | null>(null)
  const prevLayerKeysRef = useRef<string[]>([])

  useEffect(() => {
    const currentKeys = activeLayers.map((l) => l.key)
    const prevKeys = prevLayerKeysRef.current
    prevLayerKeysRef.current = currentKeys

    if (activeLayers.length === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- compares the layers with the ones of the previous commit
      setExpandedLayerKey(null)
    } else {
      const newKey = currentKeys.find((k) => !prevKeys.includes(k))
      if (newKey) {
        setExpandedLayerKey(newKey)
      } else if (expandedLayerKey === null || !activeLayers.some((l) => l.key === expandedLayerKey)) {
        setExpandedLayerKey(activeLayers[0].key)
      }
    }
  }, [activeLayers, expandedLayerKey])

  if (activeLayers.length === 0) {
    return (
      <Typography sx={{ p: 1.5, fontSize: '0.8rem', color: themeColors.onSurfaceVariant }}>
        {i18n.t('map:mapWorkspace.rail.recordsEmpty')}
      </Typography>
    )
  }

  // the rail tab gives the panel its frame (header, collapse button, border)
  return (
    <List
      dense
      disablePadding
      sx={{ flex: 1, minHeight: 0, width: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
    >
      {activeLayers.map(({ key, layerName, points, flyToPoint }) => (
        <LayerAccordion
          key={key}
          layerKey={key}
          layerName={layerName}
          points={points}
          onItemClick={flyToPoint}
          selectedPointKey={selectedPointKey}
          onSelect={setSelectedPointKey}
          isExpanded={expandedLayerKey === key}
          onToggleExpand={(_, expanded) => {
            if (expanded) {
              setExpandedLayerKey(key)
            } else {
              const currentIndex = activeLayers.findIndex((l) => l.key === key)
              const nextLayer = activeLayers[currentIndex + 1]
              setExpandedLayerKey(nextLayer ? nextLayer.key : null)
            }
          }}
          isSingleLayer={activeLayers.length === 1}
        />
      ))}
    </List>
  )
}
