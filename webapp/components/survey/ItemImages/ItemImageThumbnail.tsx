import classNames from 'classnames'

import type { ItemImage } from '@core/survey/itemImage'

import { useSurveyFileObjectUrl } from './useSurveyFileObjectUrl'

type ItemImageThumbnailProps = {
  alt?: string
  className?: string
  // number of images of the item: shown when more than one
  count?: number
  image: ItemImage
  onClick?: (event: React.MouseEvent) => void
  // null: no fixed size, set by the CSS (e.g. tiles)
  size?: number | null
  title?: string
}

export const ItemImageThumbnail = (props: ItemImageThumbnailProps) => {
  const { alt = '', className, count = 1, image, onClick, size = 32, title } = props

  const url = useSurveyFileObjectUrl(image?.fileUuid)

  const content = (
    <>
      {url ? <img alt={alt} src={url} draggable={false} /> : <span className="item-image-thumbnail__placeholder" />}
      {count > 1 && <span className="item-image-thumbnail__count">{count}</span>}
    </>
  )
  const style = size === null ? undefined : { width: size, height: size }
  const classNameFull = classNames('item-image-thumbnail', className, { clickable: !!onClick })

  if (onClick) {
    // must not be inside another button; the click must not reach the item (e.g. a dropdown option)
    const onButtonClick = (event: React.MouseEvent) => {
      event.preventDefault()
      event.stopPropagation()
      onClick(event)
    }
    return (
      <button type="button" className={classNameFull} style={style} title={title} onClick={onButtonClick}>
        {content}
      </button>
    )
  }
  return (
    <span className={classNameFull} style={style} title={title}>
      {content}
    </span>
  )
}
