import { useState } from 'react'

import type { ItemImage } from '@core/survey/itemImage'
import * as ItemImageUtils from '@core/survey/itemImage'
import { Button } from '@webapp/components/buttons'
import { Modal, ModalBody } from '@webapp/components/Modal'
import { useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18nT } from '@webapp/store/system'

import { useSurveyFileObjectUrl } from './useSurveyFileObjectUrl'

type ItemImagesViewerProps = {
  images: ItemImage[]
  initialIndex?: number
  itemLabel: string
  onClose: () => void
}

// shows the images of a category item / taxon one at a time, with picture type, caption and credit
export const ItemImagesViewer = (props: ItemImagesViewerProps) => {
  const { images, initialIndex = 0, itemLabel, onClose } = props

  const t = useI18nT()
  const lang = useSurveyPreferredLang()
  const [index, setIndex] = useState(Math.min(initialIndex, images.length - 1))

  const image = images[index]
  const url = useSurveyFileObjectUrl(image?.fileUuid)
  if (!image) return null

  const pictureType = ItemImageUtils.getPictureType(image)
  const caption = ItemImageUtils.getCaption(lang)(image)
  const credit = ItemImageUtils.getCredit(image)
  const multiple = images.length > 1

  return (
    <Modal
      className="item-images-viewer"
      onClose={onClose}
      showCloseButton
      title="itemImages.viewerTitle"
      titleParams={{ item: itemLabel }}
    >
      <ModalBody>
        <div className="item-images-viewer__image-wrapper">
          {multiple && (
            <Button
              className="item-images-viewer__nav prev"
              iconName="previous"
              onClick={() => setIndex((index - 1 + images.length) % images.length)}
              title="common.previous"
              variant="text"
            />
          )}
          {url ? <img alt={caption || itemLabel} src={url} /> : <div className="item-images-viewer__loading" />}
          {multiple && (
            <Button
              className="item-images-viewer__nav next"
              iconName="next"
              onClick={() => setIndex((index + 1) % images.length)}
              title="common.next"
              variant="text"
            />
          )}
        </div>
        <div className="item-images-viewer__info">
          {pictureType && (
            <span className="item-images-viewer__type">{t(`itemImages.pictureTypes.${pictureType}`)}</span>
          )}
          {caption && <span className="item-images-viewer__caption">{caption}</span>}
          {credit && <span className="item-images-viewer__credit">© {credit}</span>}
          {multiple && (
            <span className="item-images-viewer__counter">
              {index + 1} / {images.length}
            </span>
          )}
        </div>
      </ModalBody>
    </Modal>
  )
}
