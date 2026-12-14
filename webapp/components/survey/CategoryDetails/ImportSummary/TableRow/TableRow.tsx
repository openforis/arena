import * as Languages from '@core/app/languages'
import * as A from '@core/arena'
import * as CategoryImportSummary from '@core/survey/categoryImportSummary'
import { ExtraPropDef } from '@core/survey/extraPropDef'
import Dropdown from '@webapp/components/form/Dropdown'
import { useI18n } from '@webapp/store/system'

const _getColumnSummaryKey = ({ item }) => {
  if (CategoryImportSummary.isItemLabel(item)) {
    return 'categories:categoryEdit.importSummary.columnTypeLabel'
  }
  if (CategoryImportSummary.isItemDescription(item)) {
    return 'categories:categoryEdit.importSummary.columnTypeDescription'
  }
  if (CategoryImportSummary.isItemExtra(item)) {
    return 'categories:categoryEdit.importSummary.columnTypeExtra'
  }
  return 'categories:categoryEdit.importSummary.columnTypeSummary'
}

type TableRowProps = {
  idx: number
  item: CategoryImportSummary.CategoryImportSummaryItem
  onDataTypeChange: (...args: any[]) => any
}

const TableRow = (props: TableRowProps) => {
  const { idx, item, onDataTypeChange } = props

  const i18n = useI18n()

  const columnSummaryKey = _getColumnSummaryKey({ item })
  const columns = CategoryImportSummary.getItemColumns(item)

  const dataType = CategoryImportSummary.getItemDataType(item)
  const itemLangCode = CategoryImportSummary.getItemLang(item)
  const language = Languages.getLanguageLabel(itemLangCode)

  return (
    <div className="table__row">
      <div>{idx + 1}</div>
      <div>{columns.join(', ')}</div>
      <div>
        {i18n.t(columnSummaryKey, {
          type: CategoryImportSummary.getItemType(item),
          level: CategoryImportSummary.getItemLevelIndex(item) + 1,
          language,
        })}
      </div>
      <div className="column__extra-def">
        {CategoryImportSummary.isItemExtra(item) && (
          <Dropdown
            className="dropdown__extra-def-type"
            disabled={CategoryImportSummary.isItemDataTypeReadOnly(item)}
            items={Object.keys(ExtraPropDef.dataTypes)}
            itemValue={A.identity}
            itemLabel={(item) => i18n.t(`extraProp.dataTypes.${item}`)}
            searchable={false}
            selection={dataType}
            onChange={onDataTypeChange}
          />
        )}
      </div>
    </div>
  )
}

export default TableRow
