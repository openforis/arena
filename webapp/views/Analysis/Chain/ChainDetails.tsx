import './ChainDetails.scss'

import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'

import * as Chain from '@common/analysis/chain'
import * as A from '@core/arena'
import * as Survey from '@core/survey/survey'
import * as Validation from '@core/validation/validation'
import { analysisModules, appModuleUri } from '@webapp/app/appModules'
import { ButtonEditLockToggle } from '@webapp/components'
import { useLocationPathMatcher, useOnBrowserBack, useOnPageUnload, useQuery } from '@webapp/components/hooks'
import {
  metaItemTypes,
  useIsMetaItemNameDuplicate,
  useNotifyNameDuplicateNotSaved,
} from '@webapp/components/survey/MetaItemCreateDialog'
import TabBar from '@webapp/components/TabBar'
import { useAppDispatch } from '@webapp/store'
import { useChains, useSurvey } from '@webapp/store/survey'
import { ChainActions, useChain, useChainEditLocked } from '@webapp/store/ui/chain'
import { useAuthCanUseAnalysis } from '@webapp/store/user'

import AdvancedFunctionsMenu from './AdvancedFunctionsMenu'
import { AnalysisNodeDefs } from './AnalysisNodeDefs'
import { ChainBasicProps } from './ChainBasicProps'
import { ChainSamplingDesignProps } from './ChainSamplingDesignProps'

const ChainDetails = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { chainUuid } = useParams()
  const { new: justCreated } = useQuery()
  const chain = useChain()
  const survey = useSurvey()
  const canEditChain = useAuthCanUseAnalysis()
  const chainEditLocked = useChainEditLocked()

  // chain has just been created: keep it unlocked/editable and hide the lock toggle for the whole time this page stays mounted
  const [isNewChain] = useState(justCreated === 'true')

  const surveyInfo = Survey.getSurveyInfo(survey)
  const canHaveRecords = Survey.isPublished(surveyInfo) || Survey.isFromCollect(surveyInfo)
  const baseUnitNodeDef = Survey.getBaseUnitNodeDef({ chain })(survey)
  const validation = Chain.getValidation(chain)

  // the name typed in the editor is used by another chain: it's not saved
  const chains = useChains()
  const chainName = chain ? Chain.getName(chain) : ''
  const nameDuplicate = useIsMetaItemNameDuplicate({
    metaItemType: metaItemTypes.chain,
    name: chainName,
    uuid: chainUuid,
    items: chains,
  })
  const notifyNameDuplicateNotSaved = useNotifyNameDuplicateNotSaved({ metaItemType: metaItemTypes.chain })

  const updateChain = useCallback(
    (chainUpdate, { persist = true }: { persist?: boolean } = {}) =>
      dispatch(ChainActions.updateChain({ chain: chainUpdate, persist })),
    [dispatch]
  )

  const toggleEditLock = useCallback(() => dispatch(ChainActions.toggleEditLock), [dispatch])

  useEffect(() => {
    dispatch(ChainActions.fetchChain({ chainUuid, validate: true }))
    if (canHaveRecords) {
      dispatch(ChainActions.fetchRecordsCountByStep)
    }
    if (justCreated === 'true') {
      dispatch(ChainActions.setEditLocked(false))
      navigate(`${appModuleUri(analysisModules.chain)}${chainUuid}/`, { replace: true })
    }
  }, [dispatch, chainUuid, canHaveRecords, justCreated, navigate])

  const locationPathMatcher = useLocationPathMatcher()
  // un unmount, if changing location into node def edit, keep chain store, otherwise reset it
  useEffect(() => {
    return () => {
      if (!locationPathMatcher(`${appModuleUri(analysisModules.nodeDef)}:uuid`)) {
        dispatch(ChainActions.resetChainStore())
      }
    }
  }, [])

  const chainLoaded = Boolean(chain) && !A.isEmpty(chain)

  const labelMissing =
    !Validation.isValid(Validation.getFieldValidation(Chain.keysProps.labels)(validation)) && !chain?.isDeleted

  // prevent page unload if label is not specified or name is a duplicate (not saved) and chain is not deleted
  useOnPageUnload({
    active: labelMissing || (nameDuplicate && !chain?.isDeleted),
    confirmMessageKey: 'analysis:chainView.errorNoLabel',
  })

  // chain has no description, no sampling design and no analysis attribute defined yet
  const chainHasDescription = Object.values(Chain.getDescriptions(chain) ?? {}).some(Boolean)
  const chainEmpty =
    !chainLoaded ||
    (!chainHasDescription &&
      !Chain.hasSamplingDesign(chain) &&
      Survey.getAnalysisNodeDefs({
        chain,
        showSamplingNodeDefs: true,
        hideAreaBasedEstimate: false,
        showInactiveResultVariables: true,
      })(survey).length === 0)

  // if chain has just been created and user navigates back before it has any content, delete it and go back.
  // active while the chain is still loading too (chainLoaded false), so a back press right after creation is still caught.
  const deleteOnBack = isNewChain && (!chainLoaded || labelMissing) && chainEmpty
  // otherwise, the user must change a duplicate name (not saved) before leaving the editor
  const blockBackForNameDuplicate = !deleteOnBack && nameDuplicate && !chain?.isDeleted
  useOnBrowserBack({
    active: deleteOnBack || blockBackForNameDuplicate,
    onBack: useCallback(async () => {
      if (!deleteOnBack) {
        notifyNameDuplicateNotSaved(chainName)
        return false
      }
      await dispatch(ChainActions.deleteChain({ chain: chain ?? { uuid: chainUuid }, silent: true }))
      navigate(-1)
      return true
    }, [deleteOnBack, notifyNameDuplicateNotSaved, chainName, dispatch, chain, chainUuid, navigate]),
  })

  if (!chain || A.isEmpty(chain)) return null

  return (
    <div className="chain">
      <div className="chain-top-bar">
        <TabBar
          tabs={[
            {
              label: 'analysis:chainView.basic',
              component: ChainBasicProps,
              props: { updateChain, nameDuplicate },
            },
            {
              label: 'analysis:chainView.samplingDesign',
              component: ChainSamplingDesignProps,
              props: { updateChain },
            },
          ]}
          showTabs={Chain.hasSamplingDesign(chain) || Boolean(baseUnitNodeDef)}
        />

        <div className="chain-top-bar-actions">
          {!isNewChain && <AdvancedFunctionsMenu />}
          {canEditChain && !isNewChain && (
            <ButtonEditLockToggle
              className="chain-edit-lock-toggle"
              locked={chainEditLocked}
              onClick={toggleEditLock}
            />
          )}
        </div>
      </div>

      <AnalysisNodeDefs />
    </div>
  )
}

export default ChainDetails
