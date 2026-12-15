import { useMemo } from 'react'

import * as Chain from '@common/analysis/chain'
import * as RecordStep from '@core/record/recordStep'
import * as StringUtils from '@core/stringUtils'
import { isMetaItemNameDuplicate } from '@core/survey/metaItemNameValidator'
import * as Survey from '@core/survey/survey'
import * as Validation from '@core/validation/validation'
import { Checkbox } from '@webapp/components/form'
import { FormItem, Input } from '@webapp/components/form/Input'
import LabelsEditor from '@webapp/components/survey/LabelsEditor'
import { metaItemTypes, newNameDuplicateValidation } from '@webapp/components/survey/MetaItemCreateDialog'
import { useChains, useSurvey } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { useChain, useChainEditable, useChainRecordsCountByStep } from '@webapp/store/ui/chain'
import { TestId } from '@webapp/utils/testId'

import { ChainRStudioPanel } from './ChainRStudioPanel'

type ChainBasicPropsProps = {
  updateChain: (...args: any[]) => any
  // the name typed in the editor is used by another chain (not saved)
  nameDuplicate?: boolean
}

export const ChainBasicProps = (props: ChainBasicPropsProps) => {
  const { updateChain, nameDuplicate = false } = props

  const i18n = useI18n()
  const chain = useChain()
  const survey = useSurvey()
  const chains = useChains()
  const editable = useChainEditable()

  const recordsCountByStep = useChainRecordsCountByStep()

  const existsAnotherChainWithSamplingDesign = useMemo(
    () =>
      chains?.some((_chain) => Chain.getUuid(_chain) !== Chain.getUuid(chain) && Chain.hasSamplingDesign(_chain)) ??
      false,
    [chain, chains]
  )

  const validation = Chain.getValidation(chain)
  const baseUnitNodeDef = Survey.getBaseUnitNodeDef({ chain })(survey)

  const chainName = Chain.getName(chain)

  const onNameChange = (value: string) => {
    const name = StringUtils.normalizeName(value)
    // a duplicate name is kept only in the editor: it's saved once it's unique
    const persist = !isMetaItemNameDuplicate({
      items: chains ?? [],
      getName: Chain.getName,
      name,
      uuid: Chain.getUuid(chain),
    })
    updateChain(Chain.assocName(name)(chain), { persist })
  }

  const samplingDesignDisabled =
    existsAnotherChainWithSamplingDesign || (Chain.hasSamplingDesign(chain) && Boolean(baseUnitNodeDef))

  return (
    <div className="chain-basic-props">
      <FormItem label="analysis:chainView.formName">
        <Input
          id={TestId.chainDetails.chainName}
          onChange={onNameChange}
          readOnly={!editable}
          validation={
            nameDuplicate
              ? newNameDuplicateValidation({ metaItemType: metaItemTypes.chain, name: chainName })
              : Validation.getFieldValidation(Chain.keysProps.name)(validation)
          }
          value={chainName}
        />
      </FormItem>
      <LabelsEditor
        autoFocus
        labels={chain.props?.labels}
        formLabelKey="analysis:chainView.formLabel"
        readOnly={!editable}
        validation={Validation.getFieldValidation(Chain.keysProps.labels)(validation)}
        onChange={(labels) => updateChain({ ...chain, props: { ...chain.props, labels } })}
      />
      <LabelsEditor
        formLabelKey="common.description"
        labels={chain.props.descriptions}
        readOnly={!editable}
        onChange={(descriptions) => updateChain({ ...chain, props: { ...chain.props, descriptions } })}
      />
      <FormItem label="analysis:chainView.samplingDesign" className="sampling-design-form-item">
        <Checkbox
          checked={Chain.hasSamplingDesign(chain)}
          validation={Validation.getFieldValidation(Chain.keysProps.samplingDesign)(validation)}
          onChange={(value) => updateChain(Chain.assocHasSamplingDesign(value)(chain))}
          disabled={samplingDesignDisabled || !editable}
        />
      </FormItem>
      <FormItem label="analysis:chainView.records">
        <div className="records-count-wrapper">
          {RecordStep.steps.map(({ id, name }, index) => (
            <div className="records-count" key={id}>
              {index > 0 && <span>-</span>}
              <span>
                {i18n.t('analysis:chainView.recordsInStepCount', {
                  recordsCount: recordsCountByStep[id],
                  step: i18n.t(`surveyForm:step.${name}`),
                })}
              </span>
            </div>
          ))}
        </div>
      </FormItem>

      <ChainRStudioPanel updateChain={updateChain} />
    </div>
  )
}
