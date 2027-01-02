export type TableColumn = {
  key: string
  header?: string
  renderHeader?: (...args: any[]) => any
  headerIsTranslationKey?: boolean
  // extra content shown after the header text
  renderHeaderExtra?: () => React.ReactNode
  sortable?: boolean
  sortField?: string
  renderItem?: (...args: any[]) => any
  width?: string
  className?: string
}
