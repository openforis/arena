import { SortToggle } from '@webapp/components/Table'
import { useI18n } from '@webapp/store/system'
import type { TableColumn } from '../tableColumn'
import type { TableSelectionSortProps } from '../tableProps'

const getHeaderText = ({ header, headerIsTranslationKey, i18n }) => {
  if (!header) return ''
  return headerIsTranslationKey && i18n.exists(header) ? i18n.t(header) : header
}

type ContentHeaderProps = TableSelectionSortProps & {
  column: TableColumn
}

export const ContentHeader = (props: ContentHeaderProps) => {
  const {
    column,
    deselectAllItems,
    handleSortBy,
    selectAllItems,
    selectedItemsCount,
    sort,
    totalCount,
    allVisibleItemsSelected,
  } = props

  const i18n = useI18n()
  const { key, header, renderHeader, renderHeaderExtra, headerIsTranslationKey = true, sortable, sortField } = column

  const headerText = getHeaderText({ header, headerIsTranslationKey, i18n })

  return (
    <div key={key} className={renderHeaderExtra ? 'table__header-cell-with-extra' : undefined}>
      {sortable && <SortToggle sort={sort} handleSortBy={handleSortBy} field={sortField || key} />}
      {renderHeader?.({ deselectAllItems, selectAllItems, selectedItemsCount, totalCount, allVisibleItemsSelected })}
      {renderHeaderExtra ? (
        <>
          <span className="ellipsis" title={headerText}>
            {headerText}
          </span>
          {renderHeaderExtra()}
        </>
      ) : (
        headerText
      )}
    </div>
  )
}
