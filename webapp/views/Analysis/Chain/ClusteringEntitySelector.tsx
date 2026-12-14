import * as Chain from '@common/analysis/chain'
import { ChainSamplingDesign } from '@common/analysis/chainSamplingDesign'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import { FormItem } from '@webapp/components/form/Input'
import { EntitySelector } from '@webapp/components/survey/NodeDefsSelector'
import { useAppDispatch } from '@webapp/store'
import { useSurvey } from '@webapp/store/survey'
import { ChainActions, useChain, useChainEditable } from '@webapp/store/ui/chain'

export const ClusteringEntitySelector = () => {
  const dispatch = useAppDispatch()

  const chain = useChain()
  const editable = useChainEditable()
  const survey = useSurvey()

  const baseUnitNodeDef = Survey.getBaseUnitNodeDef({ chain })(survey)
  const isAncestorOfBaseUnit = (nodeDef) => NodeDef.isAncestorOf(baseUnitNodeDef)(nodeDef)
  const hierarchy = Survey.getHierarchy((nodeDef) => NodeDef.isRoot(nodeDef) || isAncestorOfBaseUnit(nodeDef))(survey)
  const samplingDesign = Chain.getSamplingDesign(chain)
  const selectedEntityUuid = ChainSamplingDesign.getClusteringNodeDefUuid(samplingDesign)

  const onChange = (entityDefUuid) => {
    const chainUpdated = Chain.updateSamplingDesign(
      ChainSamplingDesign.assocClusteringNodeDefUuid(entityDefUuid === 'null' ? null : entityDefUuid)
    )(chain)
    dispatch(ChainActions.updateChain({ chain: chainUpdated }))
  }

  return (
    <FormItem label="analysis:chainView.clusteringEntity" info="analysis:chainView.clusteringEntityInfo">
      <EntitySelector
        hierarchy={hierarchy}
        filterFn={isAncestorOfBaseUnit}
        nodeDefUuidEntity={selectedEntityUuid}
        onChange={onChange}
        showSingleEntities={false}
        useNameAsLabel={true}
        allowEmptySelection={true}
        disabled={!editable}
      />
    </FormItem>
  )
}
