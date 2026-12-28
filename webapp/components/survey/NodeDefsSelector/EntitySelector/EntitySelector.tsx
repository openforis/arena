import './EntitySelector.scss'

import type { ArenaUuid, ArenaValidation } from '@openforis/arena-core'

import * as StringUtils from '@core/stringUtils'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import Dropdown from '@webapp/components/form/Dropdown'
import { useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'

const getDropdownItems = ({
  emptySelection,
  hierarchy,
  lang,
  nodeDefLabelType,
  showSingleEntities,
  useNameAsLabel,
  allowEmptySelection,
  filterFn,
}) => {
  const entities = []

  const traverse = (nodeDef, depth) => {
    if (
      (NodeDef.isRoot(nodeDef) || showSingleEntities || !NodeDef.isSingleEntity(nodeDef)) &&
      (!filterFn || filterFn(nodeDef))
    ) {
      const label = useNameAsLabel
        ? NodeDef.getName(nodeDef)
        : NodeDef.getLabelWithType({ nodeDef, lang, type: nodeDefLabelType })
      entities.push({
        value: NodeDef.getUuid(nodeDef),
        label: `${StringUtils.nbsp}${StringUtils.nbsp.repeat(depth * 2)}${label}`,
      })
    }
  }

  Survey.traverseHierarchyItemSync(hierarchy.root, traverse)

  return [...(allowEmptySelection ? [emptySelection] : []), ...entities]
}

type EntitySelectorProps = {
  hierarchy: Record<string, any> // Survey hierarchy
  nodeDefUuidEntity?: ArenaUuid // Selected entity def uuid
  showSingleEntities?: boolean
  disabled?: boolean
  useNameAsLabel?: boolean
  validation?: ArenaValidation
  onChange: (...args: any[]) => any
  nodeDefLabelType?: NodeDef.NodeDefLabelType
  allowEmptySelection?: boolean
  filterFn?: (...args: any[]) => any
}

const EntitySelector = (props: EntitySelectorProps) => {
  const {
    allowEmptySelection = false,
    disabled = false,
    filterFn = null,
    hierarchy,
    nodeDefLabelType = NodeDef.NodeDefLabelTypes.label,
    nodeDefUuidEntity = null,
    onChange,
    showSingleEntities = true,
    useNameAsLabel = false,
    validation = null,
  } = props

  const i18n = useI18n()
  const lang = useSurveyPreferredLang()
  const emptySelection = { value: 'null', label: i18n.t('common.notSpecified') }

  const dropdownItems = getDropdownItems({
    emptySelection,
    hierarchy,
    lang,
    nodeDefLabelType,
    showSingleEntities,
    useNameAsLabel,
    allowEmptySelection,
    filterFn,
  })
  const selection = nodeDefUuidEntity ? dropdownItems.find((item) => item.value === nodeDefUuidEntity) : emptySelection
  if (!!nodeDefUuidEntity && !selection) {
    onChange(null)
  }

  return (
    <Dropdown
      className="entity-selector"
      items={dropdownItems}
      selection={selection}
      validation={validation}
      onChange={(item) => onChange(item?.value)}
      disabled={disabled}
      testId={TestId.entities.entitySelector}
    />
  )
}

export default EntitySelector
