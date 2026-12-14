import { useCallback } from 'react'

import * as Chain from '@common/analysis/chain'
import * as Record from '@core/record/record'
import * as Validation from '@core/validation/validation'
import { Accordion } from '@webapp/components'
import ButtonRStudio from '@webapp/components/ButtonRStudio'
import { Checkbox } from '@webapp/components/form'
import { useAppDispatch } from '@webapp/store'
import { ChainActions, useChain } from '@webapp/store/ui/chain'
import { useAuthCanUseAnalysis } from '@webapp/store/user'

import RecordsDropdown from './RecordsDropdown'

type ChainRStudioPanelProps = {
  updateChain: (...args: any[]) => any
}

export const ChainRStudioPanel = (props: ChainRStudioPanelProps) => {
  const { updateChain } = props

  const dispatch = useAppDispatch()
  const chain = useChain()
  // RStudio section is never locked, regardless of the chain edit lock state
  const editable = useAuthCanUseAnalysis()
  const validation = Chain.getValidation(chain)

  const _openRStudio = useCallback(
    ({ isLocal = false } = {}) => dispatch(ChainActions.openRStudio({ isLocal })),
    [dispatch]
  )

  const openRStudio = useCallback(() => _openRStudio(), [_openRStudio])
  const openRStudioLocal = useCallback(() => _openRStudio({ isLocal: true }), [_openRStudio])

  return (
    <Accordion
      className="rstudio-accordion"
      items={[
        {
          key: 'rstudio',
          title: 'RStudio',
          content: (
            <div className="content">
              <div>
                <Checkbox
                  label="analysis:chainView.submitOnlyAnalysisStepDataIntoR"
                  checked={Chain.isSubmitOnlyAnalysisStepDataIntoR(chain)}
                  validation={Validation.getFieldValidation(Chain.keysProps.submitOnlyAnalysisStepDataIntoR)(
                    validation
                  )}
                  onChange={(value) => updateChain(Chain.assocSubmitOnlyAnalysisStepDataIntoR(value)(chain))}
                  disabled={!editable}
                />
                <Checkbox
                  label="analysis:chainView.submitOnlySelectedRecordsIntoR"
                  checked={Chain.isSubmitOnlySelectedRecordsIntoR(chain)}
                  validation={Validation.getFieldValidation(Chain.keysProps.submitOnlySelectedRecordsIntoR)(validation)}
                  onChange={(value) => updateChain(Chain.assocSubmitOnlySelectedRecordsIntoR(value)(chain))}
                  disabled={!editable}
                />
                {Chain.isSubmitOnlySelectedRecordsIntoR(chain) && (
                  <RecordsDropdown
                    onChange={(selectedRecords) =>
                      updateChain(Chain.assocSelectedRecordUuids(selectedRecords.map(Record.getUuid))(chain))
                    }
                    selectedUuids={Chain.getSelectedRecordUuids(chain)}
                    disabled={!editable}
                  />
                )}
                <Checkbox
                  info="analysis:chainView.resultsBackFromRStudioInfo"
                  label="analysis:chainView.resultsBackFromRStudio"
                  checked={Chain.isResultsBackFromRStudio(chain)}
                  validation={Validation.getFieldValidation(Chain.keysProps.resultsBackFromRStudio)(validation)}
                  onChange={(value) => updateChain(Chain.assocResultsBackFromRStudio(value)(chain))}
                  disabled={!editable}
                />
              </div>
              <ButtonRStudio onClick={openRStudio} />
              <ButtonRStudio isLocal onClick={openRStudioLocal} />
            </div>
          ),
        },
      ]}
    />
  )
}
