import { useI18n } from '@webapp/store/system'

type ImageColumnsRowProps = {
  idx: number
  index: number
  columns: string[]
}

// columns of an image (file name, type, captions, credit) of a ZIP import file
const ImageColumnsRow = (props: ImageColumnsRowProps) => {
  const { idx, index, columns } = props

  const i18n = useI18n()

  return (
    <div className="table__row">
      <div>{idx + 1}</div>
      <div title={columns.join(', ')}>{columns.join(', ')}</div>
      <div>{i18n.t('categories:categoryEdit.importSummary.columnTypeImage', { index })}</div>
      <div />
    </div>
  )
}

export default ImageColumnsRow
