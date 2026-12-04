import { TextInput } from '@webapp/components/form'
import { useI18n } from '@webapp/store/system'

type UserActivityHeaderLeftProps = {
  search?: string
  handleSearch: (...args: any[]) => any
}

export const UserActivityHeaderLeft = (props: UserActivityHeaderLeftProps) => {
  const { search, handleSearch } = props
  const i18n = useI18n()
  return (
    <div className="user-activity__header-left">
      <TextInput
        className="user-activity__search"
        placeholder="systemStatisticsView:userActivity.searchPlaceholder"
        defaultValue={search}
        onChange={handleSearch}
      />
      <span className="user-activity__info">{i18n.t('systemStatisticsView:userActivity.info')}</span>
    </div>
  )
}
