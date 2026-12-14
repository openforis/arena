import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router'

import { AppIcon } from '@webapp/components/AppIcon'
import { MetaItemCreateDialog, metaItemTypes } from '@webapp/components/survey/MetaItemCreateDialog'
import { useAppDispatch } from '@webapp/store'
import { useChains } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { ChainActions } from '@webapp/store/ui/chain'
import { TestId } from '@webapp/utils/testId'
import { ChainCloneFromSurveyDialog } from '../ChainCloneFromSurveyDialog/ChainCloneFromSurveyDialog'

const HeaderLeft = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const i18n = useI18n()
  const chains = useChains()
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [cloneDialogOpen, setCloneDialogOpen] = useState(false)

  const closeCreateDialog = useCallback(() => setCreateDialogOpen(false), [])

  const createChain = useCallback(
    async ({ name }: { name: string }) => {
      await dispatch(ChainActions.createChain({ navigate, name }))
    },
    [dispatch, navigate]
  )

  return (
    <>
      <button
        className="btn btn-s"
        data-testid={TestId.chainList.addBtn}
        onClick={() => setCreateDialogOpen(true)}
        type="button"
      >
        <AppIcon name="add" size={14} className="icon-left" />
        {i18n.t('common.new')}
      </button>
      <button className="btn btn-s" onClick={() => setCloneDialogOpen(true)} type="button">
        <AppIcon name="copy" size={14} className="icon-left" />
        {i18n.t('analysis:chainView.cloneFromAnotherSurvey')}
      </button>
      {createDialogOpen && (
        <MetaItemCreateDialog
          items={chains}
          metaItemType={metaItemTypes.chain}
          onClose={closeCreateDialog}
          onConfirm={createChain}
        />
      )}
      {cloneDialogOpen && <ChainCloneFromSurveyDialog onClose={() => setCloneDialogOpen(false)} />}
    </>
  )
}

export default HeaderLeft
