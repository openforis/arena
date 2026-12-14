import './ImportSummary.scss'

import * as CategoryImportSummary from '@core/survey/categoryImportSummary'
import * as ItemImageImportColumns from '@core/survey/itemImageImportColumns'
import { Button } from '@webapp/components/buttons'
import { FormItem } from '@webapp/components/form/Input'
import { Modal, ModalBody, ModalFooter } from '@webapp/components/Modal'
import { Typography } from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'
import { State, useActions } from '../store'

import ImageColumnsRow from './ImageColumnsRow'
import TableHeader from './TableHeader'
import TableRow from './TableRow'

type ImportSummaryProps = {
  state: Record<string, any>
  setState: (...args: any[]) => any
}

const ImportSummary = (props: ImportSummaryProps) => {
  const { state, setState } = props

  const Actions = useActions({ setState })
  const i18n = useI18n()

  const importSummary = State.getImportSummary(state)
  const items = CategoryImportSummary.getItems(importSummary)
  const withImages = CategoryImportSummary.isWithImages(importSummary)
  const imageColumnGroups = ItemImageImportColumns.groupColumnsByImageIndex(
    CategoryImportSummary.getImageColumns(importSummary)
  )

  return (
    <Modal
      className="category__import-summary"
      onClose={Actions.hideImportSummary}
      showCloseButton
      title="categories:categoryEdit.importSummary.title"
    >
      <ModalBody>
        <div className="table">
          <div className="table__content">
            <TableHeader />
            <div className="table__rows">
              {items.map((item, idx) => {
                const key = CategoryImportSummary.getItemKey(item)
                return (
                  <TableRow
                    key={key}
                    idx={idx}
                    item={item}
                    onDataTypeChange={(dataType) => Actions.setImportSummaryColumnDataType({ key, dataType })}
                  />
                )
              })}
              {imageColumnGroups.map(({ index, columns }, groupIdx) => (
                <ImageColumnsRow key={`image_${index}`} idx={items.length + groupIdx} index={index} columns={columns} />
              ))}
            </div>
          </div>
        </div>
        {withImages && (
          <Typography className="category__import-summary-images-info" variant="body2">
            {imageColumnGroups.length > 0
              ? i18n.t('categories:categoryEdit.importSummary.imagesInfo', {
                  count: CategoryImportSummary.getImageFilesCount(importSummary),
                })
              : i18n.t('categories:categoryEdit.importSummary.imagesInfoNoColumns')}
          </Typography>
        )}
      </ModalBody>
      <ModalFooter>
        <Button
          className="modal-footer__item btn-import"
          onClick={() => Actions.importCategory({ state })}
          iconName="upload"
          iconSize={14}
          label="common.import"
        />
        <FormItem className="total-items" label="common.totalItems">
          {CategoryImportSummary.getItemsCount(importSummary)}
        </FormItem>
      </ModalFooter>
    </Modal>
  )
}

export default ImportSummary
