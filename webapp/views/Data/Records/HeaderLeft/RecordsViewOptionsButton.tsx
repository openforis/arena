import { ButtonMenu, type ButtonMenuItem } from '@webapp/components/buttons'
import { createCodeViewMenuItems } from '@webapp/components/survey/codeViewOptions'
import { useRecordsViewOptions } from '../useRecordsViewOptions'

/**
 * Menu with the options affecting how the records list is displayed (names, codes, code labels).
 */
export const RecordsViewOptionsButton = () => {
  const { namesVisible, codeViewInMenu, hasCodeDefs, setViewOptions } = useRecordsViewOptions()

  const items: ButtonMenuItem[] = [
    {
      key: 'names',
      checked: namesVisible,
      label: 'common.showNames',
      onClick: () => setViewOptions((prev) => ({ ...prev, namesVisible: !namesVisible })),
    },
  ]
  if (hasCodeDefs) {
    items.push(
      ...createCodeViewMenuItems({
        ...codeViewInMenu,
        onChange: (codeView) => setViewOptions((prev) => ({ ...prev, codeView })),
      })
    )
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
