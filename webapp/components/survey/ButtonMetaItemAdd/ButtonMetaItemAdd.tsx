import { useCallback, useState } from 'react'

import { ButtonAdd } from '@webapp/components'
import { MetaItemCreateDialog, type MetaItemType, metaItemTypes } from '@webapp/components/survey/MetaItemCreateDialog'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { SurveyActions, useSurveyId } from '@webapp/store/survey'

export { metaItemTypes }

const creatorsByType = {
  [metaItemTypes.taxonomy]: API.createTaxonomy,
  [metaItemTypes.category]: API.createCategory,
}

const actionsByType = {
  [metaItemTypes.taxonomy]: SurveyActions.surveyTaxonomyInserted,
  [metaItemTypes.category]: SurveyActions.surveyCategoryInserted,
}

type ButtonMetaItemAddProps = {
  id?: string
  onAdd: (...args: any[]) => any
  metaItemType: MetaItemType
  variant?: 'contained' | 'outlined' | 'text'
}

const ButtonMetaItemAdd = (props: ButtonMetaItemAddProps) => {
  const { id, onAdd, metaItemType, variant } = props

  const dispatch = useAppDispatch()
  const surveyId = useSurveyId()

  const [dialogOpen, setDialogOpen] = useState(false)

  const openDialog = useCallback(() => setDialogOpen(true), [])
  const closeDialog = useCallback(() => setDialogOpen(false), [])

  const add = useCallback(
    async ({ name }: { name: string }) => {
      const item = await creatorsByType[metaItemType]({ surveyId, name })
      dispatch(actionsByType[metaItemType](item))
      dispatch(SurveyActions.metaUpdated())
      setDialogOpen(false)
      onAdd(item)
    },
    [dispatch, metaItemType, onAdd, surveyId]
  )

  return (
    <>
      <ButtonAdd
        testId={id}
        onClick={openDialog}
        className={`btn-add-${metaItemType}`}
        size="small"
        variant={variant}
      />
      {dialogOpen && <MetaItemCreateDialog metaItemType={metaItemType} onClose={closeDialog} onConfirm={add} />}
    </>
  )
}

export default ButtonMetaItemAdd
