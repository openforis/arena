import './AnalysisNodeDef.scss'

import { useCallback } from 'react'
import classNames from 'classnames'
import { Link } from 'react-router'

import type { ArenaUuid } from '@openforis/arena-core'

import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import { analysisModules, appModuleUri } from '@webapp/app/appModules'
import { AppIcon } from '@webapp/components/AppIcon'
import InputSwitch from '@webapp/components/form/InputSwitch'
import WarningBadge from '@webapp/components/WarningBadge'
import { useAppDispatch } from '@webapp/store'
import { NodeDefsActions, useSurvey, useSurveyCycleKey, useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { useChainEditable } from '@webapp/store/ui/chain'

type AnalysisNodeDefProps = {
  nodeDefUuid: ArenaUuid
  dataCount?: number
}

const AnalysisNodeDef = ({ nodeDefUuid, dataCount = undefined }: AnalysisNodeDefProps) => {
  const dispatch = useAppDispatch()
  const i18n = useI18n()
  const survey = useSurvey()
  const cycle = useSurveyCycleKey()
  const lang = useSurveyPreferredLang()
  const editable = useChainEditable()

  const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
  const nodeDefType = NodeDef.getType(nodeDef)
  const nodeDefDeleted = !nodeDef
  const parentEntity = Survey.getNodeDefParent(nodeDef)(survey)
  const parentEntityName = NodeDef.getName(parentEntity)
  const parentEntityNotInCurrentCycle = !NodeDef.isInCycle(cycle)(parentEntity)
  const noData = dataCount === 0
  const warningShown = noData || parentEntityNotInCurrentCycle

  const handleSetActive = useCallback(() => {
    const active = NodeDef.isActive(nodeDef)
    const newNodeDef = NodeDef.assocProp({ key: NodeDef.keysPropsAdvanced.active, value: !active })(nodeDef)

    dispatch(
      NodeDefsActions.putNodeDefProps({
        nodeDefUuid: NodeDef.getUuid(nodeDef),
        parentUuid: NodeDef.getParentUuid(nodeDef),
        propsAdvanced: {
          [NodeDef.keysPropsAdvanced.active]: !active,
        },
      })
    )

    dispatch(NodeDefsActions.updateNodeDef({ nodeDef: newNodeDef }))
  }, [nodeDef, dispatch])

  return (
    <div className={classNames('analysis-node-def', { deleted: nodeDefDeleted })}>
      <div>
        <button className="analysis-node-def__btn-move" type="button" disabled={!editable}>
          <AppIcon name="menu" />
        </button>
      </div>
      <div className={classNames('analysis-node-def__entity-name', { 'with-warning': warningShown })}>
        <span className="entity-label" title={parentEntityName}>
          {parentEntityName}
        </span>
        {noData && <WarningBadge title="analysis:chain.entityWithoutData" titleParams={{ name: parentEntityName }} />}
        {!noData && parentEntityNotInCurrentCycle && (
          <WarningBadge title="analysis:chain.entityNotInCurrentCycle" titleParams={{ name: parentEntityName }} />
        )}
      </div>
      <div>{NodeDef.getName(nodeDef)}</div>
      <div>{NodeDef.getLabel(nodeDef, lang)}</div>
      <div className="analysis-node-def__area-based">
        {NodeDef.isDecimal(nodeDef) && NodeDef.hasAreaBasedEstimated(nodeDef) && <AppIcon name="check" />}
      </div>
      <div className="analysis-node-def__type">
        {i18n.t(
          nodeDefType === NodeDef.nodeDefType.decimal ? 'analysis:chain.quantitative' : 'analysis:chain.categorical'
        )}
      </div>
      <div>
        <InputSwitch
          checked={!nodeDefDeleted && NodeDef.isActive(nodeDef)}
          disabled={nodeDefDeleted || NodeDef.isSampling(nodeDef) || !editable}
          onChange={handleSetActive}
        />
      </div>
      <div>
        <Link
          className="btn btn-xs btn-transparent"
          to={`${appModuleUri(analysisModules.nodeDef)}${NodeDef.getUuid(nodeDef)}/`}
        >
          <AppIcon className="icon-left" name={editable ? 'edit' : 'view'} size={12} />
          {i18n.t(editable ? 'common.edit' : 'common.view')}
        </Link>
      </div>
    </div>
  )
}

export { AnalysisNodeDef }
