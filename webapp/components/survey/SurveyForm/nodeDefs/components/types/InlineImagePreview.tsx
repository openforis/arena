import { useCallback, useEffect, useRef, useState } from 'react'
import classNames from 'classnames'

import { useI18nT } from '@webapp/store/system'

import { ImagePreview } from './ImagePreview'

type InlineImagePreviewProps = {
  alt: string
  // image just uploaded by this client: when missing, the image is downloaded from the url
  file?: File | null
  multiple: boolean
  onClick: () => void
  testId: string
  url: string
}

/**
 * Image preview shown in the form: the image is requested only when the preview comes into view the first time.
 */
export const InlineImagePreview = ({ alt, file = null, multiple, onClick, testId, url }: InlineImagePreviewProps) => {
  const t = useI18nT()
  const containerRef = useRef<HTMLDivElement>(null)
  const [viewed, setViewed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setViewed(true)
        observer.disconnect()
      }
    })
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  const onLoadComplete = useCallback(() => setLoaded(true), [])

  return (
    <div
      className={classNames('survey-form__node-def-file__inline-preview', {
        'survey-form__node-def-file__inline-preview--multiple': multiple,
        'survey-form__node-def-file__inline-preview--not-loaded': !loaded,
      })}
      data-testid={testId}
      ref={containerRef}
    >
      {viewed && (
        <button
          className="survey-form__node-def-file__inline-preview-btn"
          onClick={onClick}
          title={t('surveyForm:nodeDefFile.enlargeImage')}
          type="button"
        >
          <ImagePreview alt={alt} file={file} onLoadComplete={onLoadComplete} path={url} />
        </button>
      )}
    </div>
  )
}
