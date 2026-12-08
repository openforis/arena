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
    // a span (not a button): the thumbnail can be inside a button (e.g. a code attribute checkbox)
    const onActivate = (event: React.MouseEvent | React.KeyboardEvent) => {
      event.preventDefault()
      event.stopPropagation()
      onClick(event as React.MouseEvent)
    }
    return (
      <span
        role="button"
        tabIndex={0}
        className={classNameFull}
        style={style}
        title={title}
        onClick={onActivate}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') onActivate(event)
        }}
      >
        {content}
      </span>
    )
  }
  return (
    <span className={classNameFull} style={style} title={title}>
      {content}
    </span>
  )
}
