import { useState } from 'react'

import * as ItemImageUtils from '@core/survey/itemImage'
import { useI18nT } from '@webapp/store/system'

import { ItemImagesViewer } from './ItemImagesViewer'
import { ItemImageThumbnail } from './ItemImageThumbnail'

type ItemImagesPreviewProps = {
  className?: string
  item: unknown // category item or taxon
  itemLabel: string
  size?: number
}

const stopPropagation = (event: React.SyntheticEvent) => event.stopPropagation()

// thumbnail of the main image of a category item / taxon: a click opens the viewer with all its images
export const ItemImagesPreview = (props: ItemImagesPreviewProps) => {
  const { className, item, itemLabel, size = 28 } = props

  const t = useI18nT()
  const [viewerOpen, setViewerOpen] = useState(false)
  const images = ItemImageUtils.getImages(item)

  if (images.length === 0) return null

  return (
    <>
      <ItemImageThumbnail
        alt={itemLabel}
        className={className}
        image={images[0]}
        onClick={() => setViewerOpen(true)}
        size={size}
        title={t('itemImages.viewerTitle', { item: itemLabel })}
      />
      {viewerOpen && (
        // the viewer is in a portal, but its React events bubble up to the item (e.g. a dropdown option): stop them
        <span
          role="presentation"
          className="item-images-preview__viewer"
          onClick={stopPropagation}
          onKeyDown={stopPropagation}
        >
          <ItemImagesViewer images={images} itemLabel={itemLabel} onClose={() => setViewerOpen(false)} />
        </span>
      )}
    </>
  )
}
