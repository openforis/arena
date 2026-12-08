import classNames from 'classnames'

import type { ItemImage } from '@core/survey/itemImage'

import { useSurveyFileObjectUrl } from './useSurveyFileObjectUrl'

type ItemImageThumbnailProps = {
  alt?: string
  className?: string
  image: ItemImage
  onClick?: (event: React.MouseEvent) => void
  size?: number
  title?: string
}

export const ItemImageThumbnail = (props: ItemImageThumbnailProps) => {
  const { alt = '', className, image, onClick, size = 32, title } = props

  const url = useSurveyFileObjectUrl(image?.fileUuid)

  const content = url ? (
    <img alt={alt} src={url} draggable={false} />
  ) : (
    <span className="item-image-thumbnail__placeholder" />
  )
  const style = { width: size, height: size }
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
