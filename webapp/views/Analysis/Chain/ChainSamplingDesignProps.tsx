import { useCallback } from 'react'

import * as Chain from '@common/analysis/chain'
import { ChainSamplingDesign } from '@common/analysis/chainSamplingDesign'
import { ChainStatisticalAnalysis } from '@common/analysis/chainStatisticalAnalysis'
import * as Survey from '@core/survey/survey'
import * as Validation from '@core/validation/validation'
import { Checkbox } from '@webapp/components/form'
import { FormItem, Input, NumberFormats } from '@webapp/components/form/Input'
import { useSurvey } from '@webapp/store/survey'
import { useChain, useChainEditable } from '@webapp/store/ui/chain'

import BaseUnitSelector from './BaseUnitSelector'
import { ClusteringEntitySelector } from './ClusteringEntitySelector'
import { Phase1CategorySelector } from './Phase1CategorySelector'
import { Phase1JoinAttributeSelector } from './Phase1JoinAttributeSelector'
import { Phase2AsSamplingPointDataSelector } from './Phase2AsSamplingPointDataSelector'
import { Phase2JoinAttributeSelector } from './Phase2JoinAttributeSelector'
import { Phase2JoinEntitySelector } from './Phase2JoinEntitySelector'
import { SamplingDesignStrategySelector } from './SamplingDesignStrategySelector'
import { StratumAttributeSelector } from './StratumAttributeSelector'

type ChainSamplingDesignPropsProps = {
  updateChain: (...args: any[]) => any
}

export const ChainSamplingDesignProps = (props: ChainSamplingDesignPropsProps) => {
  const { updateChain } = props

  const survey = useSurvey()
  const chain = useChain()
  const editable = useChainEditable()

  const baseUnitNodeDef = Survey.getBaseUnitNodeDef({ chain })(survey)
  const hasBaseUnit = Boolean(baseUnitNodeDef)
  const samplingDesign = Chain.getSamplingDesign(chain)
  const chainStatisticalAnalysis = Chain.getStatisticalAnalysis(chain)
  const validation = Chain.getValidation(chain)

  const updateStatisticalAnalysis = useCallback(
    (updateFn) => {
      const _chainUpdated = Chain.updateStatisticalAnalysis(updateFn)(chain)
      updateChain(_chainUpdated)
    },
    [chain, updateChain]
  )

  const onClusteringOnlyVariancesChange = useCallback(
    (clusteringOnlyVariances) =>
      updateStatisticalAnalysis(ChainStatisticalAnalysis.assocClusteringOnlyVariances(clusteringOnlyVariances)),
    [updateStatisticalAnalysis]
  )

  const onNonResponseBiasCorrectionChange = useCallback(
    (value) => updateStatisticalAnalysis(ChainStatisticalAnalysis.assocNonResponseBiasCorrection(value)),
    [updateStatisticalAnalysis]
  )

  const onReportingAreaChange = useCallback(
    (value) => updateStatisticalAnalysis(ChainStatisticalAnalysis.assocReportingArea(value)),
    [updateStatisticalAnalysis]
  )

  return (
    <div className="chain-sampling-design">
      <div className="form">
        <SamplingDesignStrategySelector chain={chain} updateChain={updateChain} />

        {(Chain.hasSamplingDesign(chain) || hasBaseUnit) && <BaseUnitSelector />}

        {hasBaseUnit && (
          <>
            {ChainSamplingDesign.isPhase1CategorySelectionEnabled(samplingDesign) && (
              <>
                <Phase1CategorySelector />
                <Phase2JoinEntitySelector />
                <Phase2AsSamplingPointDataSelector />
                {ChainSamplingDesign.isPhase1JoinAttributeSelectionEnabled(samplingDesign) && (
                  <Phase1JoinAttributeSelector />
                )}
                {ChainSamplingDesign.isPhase2JoinAttributeSelectionEnabled(samplingDesign) && (
                  <Phase2JoinAttributeSelector />
                )}
              </>
            )}

            {ChainSamplingDesign.isStratificationEnabled(samplingDesign) && <StratumAttributeSelector />}
            {/* {ChainSamplingDesign.isPostStratificationEnabled(samplingDesign) && <PostStratificationAttributeSelector />} */}

            <ClusteringEntitySelector />
          </>
        )}
      </div>
      <div className="form form-right">
        {ChainSamplingDesign.getClusteringNodeDefUuid(samplingDesign) && (
          <FormItem className="clustering-only-variances" label="analysis:chainView.clusteringOnlyVariances">
            <Checkbox
              checked={ChainStatisticalAnalysis.isClusteringOnlyVariances(chainStatisticalAnalysis)}
              validation={Validation.getFieldValidation(ChainStatisticalAnalysis.keys.clusteringOnlyVariances)(
                validation
              )}
              onChange={onClusteringOnlyVariancesChange}
              disabled={!editable}
            />
          </FormItem>
        )}

        <FormItem
          label="analysis:chainView.nonResponseBiasCorrection"
          info="analysis:chainView.nonResponseBiasCorrectionInfo"
        >
          <Checkbox
            checked={ChainStatisticalAnalysis.isNonResponseBiasCorrection(chainStatisticalAnalysis)}
            validation={Validation.getFieldValidation(ChainStatisticalAnalysis.keys.nonResponseBiasCorrection)(
              validation
            )}
            onChange={onNonResponseBiasCorrectionChange}
            disabled={!editable}
          />
        </FormItem>

        <FormItem
          className="reporting-area"
          label="analysis:chainView.statisticalAnalysis.reportingArea"
          info="analysis:chainView.statisticalAnalysis.reportingAreaInfo"
        >
          <Input
            numberFormat={NumberFormats.decimal()}
            onChange={onReportingAreaChange}
            value={ChainStatisticalAnalysis.getReportingArea(chainStatisticalAnalysis)}
            readOnly={!editable}
          />
        </FormItem>
      </div>
    </div>
  )
}
