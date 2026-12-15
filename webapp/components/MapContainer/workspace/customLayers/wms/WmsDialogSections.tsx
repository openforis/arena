import React from 'react'

import {
  MAP_CUSTOM_LAYER_ATTRIBUTION_MAX_LENGTH,
  MAP_CUSTOM_LAYER_NAME_MAX_LENGTH,
  type MapCustomLayerRole,
  type MapCustomLayerScope,
  type MapImageFormat,
} from '@core/map/customLayers/mapCustomLayer'
import Checkbox from '@webapp/components/form/Checkbox'
import Dropdown from '@webapp/components/form/Dropdown'
import { RadioButtonGroup } from '@webapp/components/form/RadioButtonGroup'
import { SimpleTextInput } from '@webapp/components/form/SimpleTextInput'
import {
  getSummary,
  isLayerSelectable,
  isSingleLayer,
  WMS_MIN_OPACITY_PERCENT,
  type WmsDialogFormAction,
  type WmsDialogFormState,
} from '@webapp/components/MapContainer/workspace/customLayers/wms/wmsDialogForm'
import { SliderBase } from '@webapp/components/ui'
import { useI18nT } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'

type SectionProps = { state: WmsDialogFormState; dispatch: (action: WmsDialogFormAction) => void }

const roles: MapCustomLayerRole[] = ['overlay', 'baseMap']
const formatLabelKeys: Record<MapImageFormat, string> = {
  'image/png': 'map:mapWorkspace.wms.formatPng',
  'image/jpeg': 'map:mapWorkspace.wms.formatJpeg',
}

/**
 * Shows what was loaded: "WMS 1.3.0 · 4 layers · Web Mercator supported".
 * @param {object} props - Props.
 * @param {WmsDialogFormState} props.state - The form state.
 * @returns {React.ReactElement|null} The summary, or null before loading.
 */
export const WmsSummary = ({ state }: { state: WmsDialogFormState }): React.ReactElement | null => {
  const t = useI18nT()
  const parts = getSummary(state)
  if (parts.length === 0) return null
  const text = parts.map((part) => part.text ?? t(part.key as string, part.params)).join(' · ')
  return (
    <output className="map-wms-dialog__summary" data-testid={TestId.mapWorkspace.wmsSummary}>
      {text}
    </output>
  )
}

/**
 * Lists the layers of the service; layers without Web Mercator tiles are shown but cannot be selected.
 * @param {object} props - Props.
 * @param {WmsDialogFormState} props.state - The form state.
 * @param {Function} props.dispatch - The form dispatch.
 * @returns {React.ReactElement|null} The checklist, or null when no service is loaded.
 */
export const WmsLayersChecklist = ({ state, dispatch }: SectionProps): React.ReactElement | null => {
  const t = useI18nT()
  const { capabilities } = state
  const layers = capabilities?.layers ?? []
  if (!capabilities || state.source !== 'capabilities' || layers.length === 0) return null
  return (
    <fieldset className="map-wms-dialog__section">
      <legend>{t('map:mapWorkspace.wms.layersToAdd')}</legend>
      <div className="map-wms-dialog__layers">
        {layers.map((layer) => (
          <Checkbox
            key={layer.name}
            testId={TestId.mapWorkspace.wmsLayerItem(layer.name)}
            disabled={!isLayerSelectable({ capabilities, layer })}
            size="small"
            checked={state.selectedLayerNames.includes(layer.name)}
            onChange={() => dispatch({ type: 'toggleLayer', name: layer.name })}
            label={
              <span className="map-wms-dialog__layer-label">
                <span>{layer.title}</span>
                <span className="map-wms-dialog__layer-name">
                  {layer.webMercator ? layer.name : t('map:mapWorkspace.wms.layerNotWebMercator')}
                </span>
              </span>
            }
          />
        ))}
      </div>
    </fieldset>
  )
}

/**
 * Chooses how the layers are added: overlay (Layers tab) or base map (Base map menu).
 * @param {object} props - Props.
 * @param {WmsDialogFormState} props.state - The form state.
 * @param {Function} props.dispatch - The form dispatch.
 * @returns {React.ReactElement} The radio buttons, with the description of the chosen one.
 */
export const WmsAddAsField = ({ state, dispatch }: SectionProps): React.ReactElement => {
  const t = useI18nT()
  const labelKey = (role: MapCustomLayerRole) =>
    role === 'overlay' ? 'map:mapWorkspace.wms.addAsOverlay' : 'map:mapWorkspace.wms.addAsBaseMap'
  return (
    <fieldset className="map-wms-dialog__section">
      <legend>{t('map:mapWorkspace.wms.addAs')}</legend>
      <RadioButtonGroup
        row
        size="small"
        value={state.role}
        onChange={(role: MapCustomLayerRole) => dispatch({ type: 'setRole', role })}
        items={roles.map((role) => ({ key: role, label: labelKey(role), testId: TestId.mapWorkspace.wmsAddAs(role) }))}
      />
      <div className="map-wms-dialog__hint">{t(`${labelKey(state.role)}Description`)}</div>
    </fieldset>
  )
}

/**
 * Edits the display name, image format, opacity and attribution.
 * @param {object} props - Props.
 * @param {WmsDialogFormState} props.state - The form state.
 * @param {Function} props.dispatch - The form dispatch.
 * @param {MapImageFormat[]} props.formats - The formats the service offers (none for XYZ).
 */
export const WmsDisplayFields = ({
  state,
  dispatch,
  formats,
}: SectionProps & { formats: MapImageFormat[] }): React.ReactElement => {
  const t = useI18nT()
  const single = isSingleLayer(state)
  const formatItems = formats.map((format) => ({ value: format, label: t(formatLabelKeys[format]) }))
  return (
    <div className="map-wms-dialog__fields">
      <SimpleTextInput
        label="map:mapWorkspace.wms.displayName"
        placeholder={single ? undefined : 'map:mapWorkspace.wms.displayNameMultiple'}
        value={single ? state.name : ''}
        disabled={!single}
        maxLength={MAP_CUSTOM_LAYER_NAME_MAX_LENGTH}
        onChange={(name) => dispatch({ type: 'setName', name })}
        testId={TestId.mapWorkspace.wmsNameInput}
      />
      {formats.length > 0 && (
        <Dropdown
          clearable={false}
          items={formatItems}
          label="map:mapWorkspace.wms.imageFormat"
          onChange={(item) => dispatch({ type: 'setFormat', format: item.value as MapImageFormat })}
          searchable={false}
          selection={formatItems.find((item) => item.value === state.format)}
        />
      )}
      <div className="map-wms-dialog__opacity">
        <span id="map-wms-opacity-label">{t('map:mapWorkspace.wms.opacity')}</span>
        <SliderBase
          size="small"
          aria-labelledby="map-wms-opacity-label"
          min={WMS_MIN_OPACITY_PERCENT}
          max={100}
          step={5}
          value={state.opacity}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `${value}%`}
          onChange={(_event, value) => dispatch({ type: 'setOpacity', opacity: value as number })}
        />
      </div>
      <SimpleTextInput
        label="map:mapWorkspace.wms.attribution"
        value={state.attribution}
        maxLength={MAP_CUSTOM_LAYER_ATTRIBUTION_MAX_LENGTH}
        onChange={(attribution) => dispatch({ type: 'setAttribution', attribution })}
        testId={TestId.mapWorkspace.wmsAttributionInput}
      />
    </div>
  )
}

/**
 * Chooses who sees the layers: everyone in the survey (survey editors only) or only the current user.
 * @param {object} props - Props.
 * @param {WmsDialogFormState} props.state - The form state.
 * @param {Function} props.dispatch - The form dispatch.
 * @param {boolean} props.canEditSurvey - Whether the user can share layers with the survey.
 * @returns {React.ReactElement} The radio group.
 */
export const WmsScopeField = ({
  state,
  dispatch,
  canEditSurvey,
}: SectionProps & { canEditSurvey: boolean }): React.ReactElement => {
  const t = useI18nT()
  return (
    <fieldset className="map-wms-dialog__section">
      <legend>{t('map:mapWorkspace.wms.whoSeesIt')}</legend>
      <RadioButtonGroup
        row
        size="small"
        value={state.scope}
        onChange={(scope: MapCustomLayerScope) => dispatch({ type: 'setScope', scope })}
        items={[
          { key: 'survey', label: 'map:mapWorkspace.wms.scopeSurvey', disabled: !canEditSurvey },
          { key: 'user', label: 'map:mapWorkspace.wms.scopeUser' },
        ]}
      />
    </fieldset>
  )
}
