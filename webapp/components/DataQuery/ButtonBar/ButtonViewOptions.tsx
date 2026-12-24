import { Query } from '@common/model/query'
import * as NodeDef from '@core/survey/nodeDef'
import { ButtonMenu, type ButtonMenuItem } from '@webapp/components/buttons'
import { createCodeViewMenuItems } from '@webapp/components/survey/codeViewOptions'
import { useAppDispatch } from '@webapp/store'
import { DataExplorerActions, DataExplorerSelectors, DataExplorerState } from '@webapp/store/dataExplorer'

type Props = {
  nodeDefLabelType: NodeDef.NodeDefLabelType
  onNodeDefLabelTypeChange: () => void
}

/**
 * Menu with the options affecting how the query data is displayed (names, codes, totals).
 * @returns {React.ReactElement} - The view options menu button.
 */
export const ButtonViewOptions = (props: Props) => {
  const { nodeDefLabelType, onNodeDefLabelTypeChange } = props

  const dispatch = useAppDispatch()
  const displayType = DataExplorerSelectors.useDisplayType()
  const query = DataExplorerSelectors.useQuery()
  const codesVisible = DataExplorerSelectors.useCodesVisible()
  const codeLabelsVisible = DataExplorerSelectors.useCodeLabelsVisible()
  const totalsVisible = DataExplorerSelectors.useTotalsVisible()

  const displayTypeTable = displayType === DataExplorerState.displayTypes.table
  const singleMeasure = Query.isModeAggregate(query) && Query.getMeasuresKeys(query).length === 1

  const items: ButtonMenuItem[] = [
    {
      key: 'names',
      checked: nodeDefLabelType === NodeDef.NodeDefLabelTypes.name,
      label: 'common.showNames',
      onClick: onNodeDefLabelTypeChange,
    },
  ]
  if (displayTypeTable) {
    items.push(
      ...createCodeViewMenuItems({
        codesVisible,
        codeLabelsVisible,
        onChange: (options) => dispatch(DataExplorerActions.setCodeViewOptions(options)),
      })
    )
  }
  if (displayTypeTable && singleMeasure) {
    items.push({
      key: 'totals',
      checked: totalsVisible,
      label: 'dataView:dataQuery.showTotalAndPercentage',
      onClick: () => dispatch(DataExplorerActions.setTotalsVisible(!totalsVisible)),
    })
  }

  return (
    <ButtonMenu
      closeMenuOnItemClick={false}
      iconName="view"
      iconSize={16}
      items={items}
      label="dataView:dataQuery.viewOptions"
      variant="outlined"
    />
  )
}
