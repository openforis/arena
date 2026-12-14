import React from 'react'
import classNames from 'classnames'

import { Button } from '@webapp/components/buttons'
import Dropdown from '@webapp/components/form/Dropdown'
import { useMapCustomOverlays } from '@webapp/components/MapContainer/workspace/layers/MapCustomOverlaysContext'
import { useI18nT, useLang } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'

import { SCENE_SORTS } from './sceneFilters'
import { getSceneOverlayId } from './sceneLayerInfo'
import { formatMonthLabel, formatSceneDate } from './scenePeriod'
import type { SceneBandMix, SceneResult, SceneSort } from './sceneTypes'
import { getSceneCogUrls, getSceneDirectoryUrl } from './sceneUrls'

/**
 * Returns the i18n key of a layer action button: loading, already added, or the action itself.
 *
 * @param {boolean} pending - Whether the layer is loading.
 * @param {boolean} added - Whether the layer is already on the map.
 * @param {string} actionKey - Key of the action label under mapWorkspace.scenes.
 * @returns {string} Full i18n key.
 */
const getActionLabelKey = (pending: boolean, added: boolean, actionKey: string): string => {
  if (pending) return 'map:mapWorkspace.scenes.loadingScene'
  return `map:mapWorkspace.scenes.${added ? 'alreadyOnMap' : actionKey}`
}

type SceneRowProps = {
  scene: SceneResult
  selected: boolean
  bandMix: SceneBandMix
  pendingIds: ReadonlySet<string>
  onSelect: (sceneId: string) => void
  onAddLayer: (scene: SceneResult, asBase: boolean) => void
}

/**
 * One scene: thumbnail, date, tile, cloud and coverage; the selected row shows its layer actions.
 *
 * @param {object} props - Props.
 * @param {boolean} props.selected - Whether the row is selected.
 * @param {SceneBandMix} props.bandMix - Band mix of new layers.
 * @param {ReadonlySet<string>} props.pendingIds - Overlay ids being loaded.
 * @param {Function} props.onSelect - Selects or deselects the row.
 * @param {Function} props.onAddLayer - Adds the scene as overlay or base map.
 */
const SceneRow = ({
  scene,
  selected,
  bandMix,
  pendingIds,
  onSelect,
  onAddLayer,
}: SceneRowProps): React.ReactElement => {
  const t = useI18nT()
  const lang = useLang()
  const date = formatSceneDate(scene.datetime, lang)
  const directoryUrl = getSceneDirectoryUrl(scene.thumbnailUrl)
  const canDisplay = getSceneCogUrls(scene.thumbnailUrl, bandMix) !== null
  const { overlays } = useMapCustomOverlays()
  const layerId = getSceneOverlayId(scene.id, bandMix, false)
  const baseId = getSceneOverlayId(scene.id, bandMix, true)
  const layerPending = pendingIds.has(layerId)
  const basePending = pendingIds.has(baseId)
  const layerAdded = overlays.some((overlay) => overlay.id === layerId)
  const baseAdded = overlays.some((overlay) => overlay.id === baseId)
  /**
   * Formats a percentage or the unknown mark.
   *
   * @param {number|null} value - Percentage.
   */
  const formatPercent = (value: number | null): string =>
    value === null
      ? t('map:mapWorkspace.scenes.unknownValue')
      : t('map:mapWorkspace.scenes.percent', { value: Math.round(value) })

  return (
    <li
      className={classNames('scenes-panel__row', { 'scenes-panel__row--selected': selected })}
      data-testid={TestId.mapWorkspace.sceneRow(scene.id)}
    >
      <button
        type="button"
        className="scenes-panel__row-button"
        aria-pressed={selected}
        onClick={() => onSelect(scene.id)}
      >
        {directoryUrl ? (
          <img
            className="scenes-panel__thumbnail"
            src={`${directoryUrl}L2A_PVI.jpg`}
            alt={t('map:mapWorkspace.scenes.thumbnailAlt', { date })}
            loading="lazy"
            width={44}
            height={44}
          />
        ) : (
          <span className="scenes-panel__thumbnail" />
        )}
        <span className="scenes-panel__row-text">
          <span className="scenes-panel__row-date">{date}</span>
          <span className="scenes-panel__row-details">
            {t('map:mapWorkspace.scenes.rowDetails', {
              tile: scene.tile,
              cloud: formatPercent(scene.cloud),
              coverage: formatPercent(scene.coverage),
            })}
          </span>
        </span>
      </button>
      {selected && (
        <div className="scenes-panel__row-actions">
          <Button
            size="small"
            variant="outlined"
            disabled={!canDisplay || layerPending || layerAdded}
            onClick={() => onAddLayer(scene, false)}
            data-testid={TestId.mapWorkspace.sceneAddLayer(scene.id)}
          >
            {t(getActionLabelKey(layerPending, layerAdded, 'addAsLayer'))}
          </Button>
          <Button
            size="small"
            variant="outlined"
            disabled={!canDisplay || basePending || baseAdded}
            onClick={() => onAddLayer(scene, true)}
            data-testid={TestId.mapWorkspace.sceneUseAsBase(scene.id)}
          >
            {t(getActionLabelKey(basePending, baseAdded, 'useAsBaseMap'))}
          </Button>
        </div>
      )}
    </li>
  )
}

type ScenesResultsProps = Omit<SceneRowProps, 'scene' | 'selected'> & {
  scenes: SceneResult[]
  monthKey: string | null
  selectedId: string | null
  sort: SceneSort
  stale: boolean
  onSortChange: (sort: SceneSort) => void
}

/**
 * Scene count, sort select and the scene rows.
 *
 * @param {object} props - Props.
 * @param {SceneResult[]} props.scenes - Scenes to list (filtered and sorted).
 * @param {string|null} props.monthKey - Month filter, or null.
 * @param {string|null} props.selectedId - Selected scene id.
 * @param {boolean} props.stale - Whether a newer search is running.
 * @param {Function} props.onSortChange - Called with the new sort.
 */
export const ScenesResults = ({
  scenes,
  monthKey,
  selectedId,
  sort,
  stale,
  onSortChange,
  ...rowProps
}: ScenesResultsProps): React.ReactElement => {
  const t = useI18nT()
  const lang = useLang()
  const count = scenes.length
  const countText = monthKey
    ? t('map:mapWorkspace.scenes.countInMonth', { count, month: formatMonthLabel(monthKey, lang, true) })
    : t('map:mapWorkspace.scenes.count', { count })
  const sortItems = SCENE_SORTS.map((option) => ({ value: option, label: t(`map:mapWorkspace.scenes.sort.${option}`) }))

  return (
    <div className={classNames('scenes-panel__results', { 'scenes-panel__results--stale': stale })}>
      <div className="scenes-panel__label-row">
        <span className="scenes-panel__count" data-testid={TestId.mapWorkspace.scenesCount}>
          {countText}
        </span>
        <div className="scenes-panel__sort">
          <span>{t('map:mapWorkspace.scenes.sort.label')}</span>
          <Dropdown
            className="scenes-panel__select"
            clearable={false}
            items={sortItems}
            onChange={(item) => onSortChange(item.value)}
            searchable={false}
            selection={sortItems.find((item) => item.value === sort)}
            testId={TestId.mapWorkspace.scenesSort}
          />
        </div>
      </div>
      <ul className="scenes-panel__rows">
        {scenes.map((scene) => (
          <SceneRow key={scene.id} scene={scene} selected={scene.id === selectedId} {...rowProps} />
        ))}
      </ul>
    </div>
  )
}
