import * as A from '@core/arena'
import * as User from '@core/user/user'
import Dropdown from '@webapp/components/form/Dropdown'
import { useI18n } from '@webapp/store/system'

const titleItems = User.titleKeysArray.map((value) => ({ value }))

type DropdownUserTitleProps = {
  disabled?: boolean
  // shown on the top border when a title is selected (see Dropdown label)
  label?: string
  user: any
  validation?: any
  onChange: (...args: any[]) => any
}

const DropdownUserTitle = (props: DropdownUserTitleProps) => {
  const { disabled = false, label = undefined, onChange, user, validation = {} } = props
  const titleSelected = User.getTitle(user)
  const itemSelected = A.isEmpty(titleSelected) ? undefined : { value: titleSelected }

  const i18n = useI18n()

  return (
    <Dropdown
      className="dropdown-user-title"
      disabled={disabled}
      label={label}
      placeholder={label ? undefined : i18n.t('usersView:user.title')}
      onChange={(item) => onChange(User.assocTitle(item?.value)(user))}
      items={titleItems}
      itemLabel={(item) => i18n.t(`usersView:user.titleValues.${item.value}`)}
      selection={itemSelected}
      validation={validation}
    />
  )
}

export default DropdownUserTitle
