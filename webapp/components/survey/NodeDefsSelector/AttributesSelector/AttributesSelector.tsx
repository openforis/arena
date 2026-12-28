import './AttributesSelector.scss'

import classNames from 'classnames'

import { ArenaUuid, Arrays } from '@openforis/arena-core'

import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import ExpansionPanel from '@webapp/components/ExpansionPanel'
import { Checkbox } from '@webapp/components/form'
import { useSurvey, useSurveyCycleKey, useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { useAuthCanUseAnalysis } from '@webapp/store/user'

import AttributeSelector from './AttributeSelector'
import { AttributesList } from './AttributesList'

const minDefsToShowSelectAll = 5

type AttributesSelectorProps = {
  ancestorSelector?: boolean
  canSelectAttributes?: boolean
  filterFunction?: (...args: any[]) => any
  filterTypes?: any[]
  filterChainUuids?: any[]
  includeEntityFrequencySelector?: boolean
  nodeDefUuidEntity?: ArenaUuid
  nodeDefUuidsAttributes?: any[]
  nodeDefUuidsToExclude?: any[]
  onAttributesSelection?: (...args: any[]) => any
  onToggleAttribute: (...args: any[]) => any
  showAncestors?: boolean
  showLabel?: boolean
  showAnalysisAttributes?: boolean
  showAncestorsLabel?: boolean
  showMultipleAttributes?: boolean
  showSiblingsInSingleEntities?: boolean
  nodeDefLabelType?: NodeDef.NodeDefLabelType
}

const AttributesSelector = (props: AttributesSelectorProps) => {
  const {
    ancestorSelector = false,
    canSelectAttributes = true,
    filterFunction = null,
    filterTypes = [],
    filterChainUuids = [],
    includeEntityFrequencySelector = false,
    nodeDefLabelType = NodeDef.NodeDefLabelTypes.label,
    nodeDefUuidEntity = null,
    nodeDefUuidsAttributes = [],
    nodeDefUuidsToExclude = [],
    onAttributesSelection,
    onToggleAttribute,
    showAnalysisAttributes = false,
    showAncestors = true,
    showAncestorsLabel = true,
    showLabel = false,
    showMultipleAttributes = true,
    showSiblingsInSingleEntities = false,
  } = props

  const i18n = useI18n()
  const survey = useSurvey()
  const cycle = useSurveyCycleKey()
  const lang = useSurveyPreferredLang()
  const canUseAnalysis = useAuthCanUseAnalysis()

  const nodeDefContext = Survey.getNodeDefByUuid(nodeDefUuidEntity)(survey)

  if (!nodeDefContext) return null

  const nodeDefAncestor = showSiblingsInSingleEntities
    ? Survey.getNodeDefAncestorMultipleEntity(nodeDefContext)(survey)
    : Survey.getNodeDefParent(nodeDefContext)(survey)

  let childDefs = []
  if (NodeDef.isEntity(nodeDefContext)) {
    const includeAnalysis = showAnalysisAttributes && canUseAnalysis
    if (showSiblingsInSingleEntities) {
      childDefs = Survey.getNodeDefDescendantsInSingleEntities({
        nodeDef: nodeDefContext,
        includeAnalysis,
        cycle,
        sorted: true,
        filterFn: (n) => NodeDef.isAttribute(n) && (showMultipleAttributes || NodeDef.isSingle(n)),
      })(survey)
    } else {
      childDefs = Survey.getNodeDefChildrenSorted({ nodeDef: nodeDefContext, cycle, includeAnalysis })(survey)
    }
  } else {
    childDefs = [nodeDefContext] // Multiple attribute
  }

  // a multiple attribute not aggregated in the entity data view (e.g. file, taxon) can be queried only on its own
  const isMultipleAttributeVisible = (nodeDef) =>
    showMultipleAttributes && (!canSelectAttributes || NodeDef.canMultipleAttributeBeAggregated(nodeDef))

  const isNodeDefVisible = (nodeDef) =>
    !nodeDefUuidsToExclude.includes(NodeDef.getUuid(nodeDef)) &&
    ((NodeDef.isAttribute(nodeDef) && (NodeDef.isSingle(nodeDef) || isMultipleAttributeVisible(nodeDef))) ||
      NodeDef.isEqual(nodeDef)(nodeDefContext)) &&
    NodeDef.getCycles(nodeDef).includes(cycle) &&
    (filterFunction === null || filterFunction(nodeDef)) &&
    (filterTypes.length === 0 || filterTypes.includes(NodeDef.getType(nodeDef))) &&
    (filterChainUuids.length === 0 ||
      !NodeDef.getChainUuid(nodeDef) ||
      filterChainUuids.includes(NodeDef.getChainUuid(nodeDef)))

  const visibleChildDefs = childDefs.filter(isNodeDefVisible)
  const visibleChildDefUuids = visibleChildDefs.map(NodeDef.getUuid)
  const selectedCount = Arrays.intersection(visibleChildDefUuids, nodeDefUuidsAttributes).length
  const allSelected = selectedCount === visibleChildDefUuids.length
  const allSelectionIndeterminate = selectedCount > 0 && !allSelected

  const onSelectAll = (selected) => onAttributesSelection({ attributeDefUuids: visibleChildDefUuids, selected })

  return (
    <div className={classNames('attributes-selector', { ancestor: ancestorSelector })}>
      {includeEntityFrequencySelector && (
        <AttributeSelector
          key={NodeDef.getUuid(nodeDefAncestor)}
          labelFunction={(nodeDef) =>
            i18n.t('dataView:nodeDefsSelector.nodeDefFrequency', {
              nodeDefLabel: NodeDef.getLabelWithType({ nodeDef, lang, type: nodeDefLabelType }),
            })
          }
          nodeDef={nodeDefContext}
          nodeDefUuidsAttributes={nodeDefUuidsAttributes}
          onToggleAttribute={onToggleAttribute}
          showNodeDefPath={false}
          nodeDefLabelType={nodeDefLabelType}
        />
      )}
      {visibleChildDefs.length > 0 && (
        <ExpansionPanel buttonLabel={NodeDef.getLabel(nodeDefContext, lang)} showHeader={showLabel}>
          {canSelectAttributes && onAttributesSelection && visibleChildDefs.length > minDefsToShowSelectAll && (
            <Checkbox
              checked={allSelected}
              indeterminate={allSelectionIndeterminate}
              label="common.selectAll"
              onChange={onSelectAll}
            />
          )}
          <AttributesList
            attributeDefs={visibleChildDefs}
            canSelectAttributes={canSelectAttributes}
            nodeDefContext={nodeDefContext}
            nodeDefLabelType={nodeDefLabelType}
            nodeDefUuidsAttributes={nodeDefUuidsAttributes}
            onToggleAttribute={onToggleAttribute}
            showAncestorsLabel={showAncestorsLabel}
          />
        </ExpansionPanel>
      )}
      {showAncestors && nodeDefAncestor && (
        <AttributesSelector
          ancestorSelector
          canSelectAttributes={canSelectAttributes}
          filterChainUuids={filterChainUuids}
          filterFunction={filterFunction}
          filterTypes={filterTypes}
          nodeDefLabelType={nodeDefLabelType}
          nodeDefUuidEntity={NodeDef.getUuid(nodeDefAncestor)}
          nodeDefUuidsAttributes={nodeDefUuidsAttributes}
          nodeDefUuidsToExclude={[NodeDef.getUuid(nodeDefContext)]}
          onAttributesSelection={onAttributesSelection}
          onToggleAttribute={onToggleAttribute}
          showAnalysisAttributes={showAnalysisAttributes}
          showAncestorsLabel={showAncestorsLabel}
          showLabel={showAncestorsLabel}
          showMultipleAttributes={showMultipleAttributes}
          showSiblingsInSingleEntities={showSiblingsInSingleEntities}
        />
      )}
    </div>
  )
}

export default AttributesSelector
