import { Button, ButtonDelete } from '@webapp/components/buttons'
import { TooltipNew } from '@webapp/components/TooltipNew'
import { useI18nT } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'

type TableSelectionActionsProps = {
  canDelete: boolean
  minCount: number
  nodeDefName: string
  onClear: () => void
  onDelete: () => void
  selectedCount: number
}

const TableSelectionActions = (props: TableSelectionActionsProps) => {
  const { canDelete, minCount, nodeDefName, onClear, onDelete, selectedCount } = props

  const t = useI18nT()

  const deleteLabel = t('common.delete')
  const clearLabel = t('common.clear')

  // labels are children so that narrow tables can hide them
  const deleteButton = (
    <ButtonDelete
      aria-label={deleteLabel}
      closeTooltipOnClick
      disabled={!canDelete}
      onClick={onDelete}
      showLabel={false}
      testId={TestId.surveyForm.tableDeleteSelectedBtn(nodeDefName)}
      title="surveyForm:tableDeleteSelectedRows"
    >
      <span className="survey-form__table-selection-actions-label">{deleteLabel}</span>
    </ButtonDelete>
  )

  return (
    <div className="survey-form__table-selection-actions">
      <span aria-live="polite" data-testid={TestId.surveyForm.tableSelectionCount(nodeDefName)}>
        {t('surveyForm:tableSelectionCount', { count: selectedCount })}
      </span>
      {canDelete ? (
        deleteButton
      ) : (
        // disabled buttons get no mouse events: the tooltip is on a wrapper
        <TooltipNew title={t('surveyForm:tableDeleteSelectedMinCount', { minCount })}>
          <span>{deleteButton}</span>
        </TooltipNew>
      )}
      <Button
        aria-label={clearLabel}
        className="survey-form__table-selection-actions-clear"
        closeTooltipOnClick
        iconName="close"
        iconSize={14}
        onClick={onClear}
        testId={TestId.surveyForm.tableClearSelectionBtn(nodeDefName)}
        title="surveyForm:tableSelectionClear"
        variant="text"
      >
        <span className="survey-form__table-selection-actions-label">{clearLabel}</span>
      </Button>
    </div>
  )
}

export default TableSelectionActions
