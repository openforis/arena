import { useState } from 'react'
import classNames from 'classnames'

import * as ItemImageUtils from '@core/survey/itemImage'
import { AppIcon } from '@webapp/components/AppIcon'
import { useI18nT } from '@webapp/store/system'

import { ItemImagesViewer } from './ItemImagesViewer'
import { ItemImageThumbnail } from './ItemImageThumbnail'

type ItemImagesPreviewProps = {
  className?: string
  // the viewer opens with an "enlarge" button on the image, not with a click on it (e.g. in selectable tiles)
  enlargeButton?: boolean
  item: unknown // category item or taxon
  itemLabel: string
  // empty box of the same size when the item has no images (keeps the labels aligned)
  placeholder?: boolean
  // null: no fixed size, set by the CSS
  size?: number | null
}

const stopPropagation = (event: React.SyntheticEvent) => event.stopPropagation()

// thumbnail of the main image of a category item / taxon: a click opens the viewer with all its images
export const ItemImagesPreview = (props: ItemImagesPreviewProps) => {
  const { className, enlargeButton = false, item, itemLabel, placeholder = false, size = 28 } = props

  const t = useI18nT()
  const [viewerOpen, setViewerOpen] = useState(false)
  const images = ItemImageUtils.getImages(item)

  if (images.length === 0) {
    if (!placeholder) return null
    const style = size === null ? undefined : { width: size, height: size }
    return <span className={classNames('item-image-thumbnail', 'empty', className)} style={style} />
  }

  const viewerTitle = t('itemImages.viewerTitle', { item: itemLabel })
  const openViewer = (event: React.MouseEvent) => {
    // the click must not reach the item (e.g. select a checkbox)
    event.preventDefault()
    event.stopPropagation()
    setViewerOpen(true)
  }

  return (
    <>
      {enlargeButton ? (
        <span className={classNames('item-images-preview', className)}>
          <ItemImageThumbnail alt={itemLabel} count={images.length} image={images[0]} size={size} />
          <button type="button" className="item-images-preview__enlarge" onClick={openViewer} title={viewerTitle}>
            <AppIcon name="expand" />
          </button>
        </span>
      ) : (
        <ItemImageThumbnail
          alt={itemLabel}
          className={className}
          count={images.length}
          image={images[0]}
          onClick={() => setViewerOpen(true)}
          size={size}
          title={viewerTitle}
        />
      )}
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
