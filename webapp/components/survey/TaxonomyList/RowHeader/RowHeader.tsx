import { useI18n } from '@webapp/store/system'

const RowHeader = () => {
  const i18n = useI18n()
  return (
    <>
      <div>{i18n.t('common.name')}</div>
      <div>{i18n.t('common.description')}</div>
      <div>{i18n.t('extraProp.label_other')}</div>
      <div>{i18n.t('itemImages.listColumn')}</div>
      <div>{i18n.t('taxonomy:taxaCount')}</div>
    </>
  )
}

export default RowHeader
