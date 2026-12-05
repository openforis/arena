import { TextInput } from '@webapp/components/form'
import { useI18n } from '@webapp/store/system'

type AppAccessHeaderLeftProps = {
  search?: string
  handleSearch: (...args: any[]) => any
}

export const AppAccessHeaderLeft = (props: AppAccessHeaderLeftProps) => {
  const { search, handleSearch } = props
  const i18n = useI18n()
  return (
    <div className="app-access__header-left">
      <TextInput
        className="app-access__search"
        placeholder="systemStatisticsView:appAccess.searchPlaceholder"
        defaultValue={search}
        onChange={handleSearch}
      />
      <span className="app-access__info">{i18n.t('systemStatisticsView:appAccess.info')}</span>
    </div>
  )
}
