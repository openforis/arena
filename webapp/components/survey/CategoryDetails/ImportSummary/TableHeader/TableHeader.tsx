import { useI18n } from '@webapp/store/system'

const TableHeader = () => {
  const i18n = useI18n()

  return (
    <div className="table__row-header">
      <div>#</div>
      <div>{i18n.t('categories:categoryEdit.importSummary.columns')}</div>
      <div>{i18n.t('common.type')}</div>
      <div>{i18n.t('categories:categoryEdit.importSummary.dataType')}</div>
    </div>
  )
}

export default TableHeader
