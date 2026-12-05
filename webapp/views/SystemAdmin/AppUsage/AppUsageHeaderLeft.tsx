import { TextInput } from '@webapp/components/form'
import { useI18n } from '@webapp/store/system'

type AppUsageHeaderLeftProps = {
  search?: string
  handleSearch: (...args: any[]) => any
}

export const AppUsageHeaderLeft = (props: AppUsageHeaderLeftProps) => {
  const { search, handleSearch } = props
  const i18n = useI18n()
  return (
    <div className="app-usage__header-left">
      <TextInput
        className="app-usage__search"
        placeholder="systemStatisticsView:appUsage.searchPlaceholder"
        defaultValue={search}
        onChange={handleSearch}
      />
      <span className="app-usage__info">{i18n.t('systemStatisticsView:appUsage.info')}</span>
    </div>
  )
}
