import './ImagePreview.scss'

import { useCallback, useEffect, useRef, useState } from 'react'
import axios from 'axios'

import { AppIcon } from '@webapp/components/AppIcon'
import LoadingBar from '@webapp/components/LoadingBar'
import { useI18n } from '@webapp/store/system'

const initialState = { error: false, loading: true }

const mimeTypes = {
  jpeg: 'image/jpeg',
  heic: 'image/heif',
}

const fetchFile = async ({ file, path }) => {
  if (file) {
    // use the file blob if specified, to avoid downloading the file from the path
    return { blob: file, contentType: file.type }
  }
  if (path) {
    const { data, headers } = await axios.get(path, { responseType: 'blob' })
    const contentType = headers['content-type']
    return { blob: data, contentType }
  }
  return null
}

// Ensures that HEIC images are converted to JPEG before being displayed, as HEIC is not widely supported by browsers.
const ensureJpegConversion = async ({ blob, contentType }: { blob: Blob; contentType: string }): Promise<Blob> => {
  if (contentType === mimeTypes.heic) {
    // big library, loaded only when needed
    const { heicTo } = await import('heic-to')
    return heicTo({
      blob,
      type: mimeTypes.jpeg as `image/${string}`,
    })
  }
  return blob
}

type ImagePreviewProps = {
  file?: Record<string, any> // if specified it avoids to fetch the file using the path
  onLoadComplete?: (...args: any[]) => any
  path: string
}

export const ImagePreview = ({ path, onLoadComplete = null, file = null }: ImagePreviewProps) => {
  const i18n = useI18n()

  const imgRef = useRef(null)
  // used to store the image src to be able to revoke it on unmount
  const imgSrcRef = useRef(null)
  const [state, setState] = useState(initialState)
  const isMountedRef = useRef(true)
  const { error, loading } = state

  const fetchAndSetImage = useCallback(async () => {
    const { blob, contentType } = (await fetchFile({ file, path })) ?? {}
    if (!blob || !isMountedRef.current) {
      return
    }
    const convertedBlob = await ensureJpegConversion({ blob, contentType })
    if (isMountedRef.current) {
      const imgUrl = URL.createObjectURL(convertedBlob)
      imgSrcRef.current = imgUrl
      imgRef.current.src = imgUrl
    }
  }, [file, path])

  useEffect(() => {
    fetchAndSetImage().catch(() => {
      if (isMountedRef.current) {
        setState({ loading: false, error: true })
      }
    })
    return () => {
      isMountedRef.current = false
      // revoke object URL to avoid memory leaks
      const imgSrc = imgSrcRef.current
      if (imgSrc?.startsWith('blob:')) {
        URL.revokeObjectURL(imgSrc)
      }
    }
  }, [path, file, fetchAndSetImage])

  const onLoad = useCallback(() => {
    if (isMountedRef.current) {
      setState({ loading: false, error: false })
    }
    onLoadComplete?.()
  }, [onLoadComplete])

  const onError = useCallback(() => {
    if (isMountedRef.current) {
      setState({ loading: false, error: true })
    }
  }, [])

  return (
    <div className="survey-form__node-def-file__preview-image">
      {loading && <LoadingBar />}
      {!error && (
        <img
          ref={imgRef}
          alt=""
          className={`image-preview__img${loading ? ' image-preview__img--hidden' : ''}`}
          onLoad={onLoad}
          onError={onError}
        />
      )}
      {error && (
        <span className="image-preview__error">
          <AppIcon name="warning" className="error" />
          {i18n.t('surveyForm:nodeDefFile.errorLoadingPreview')}
        </span>
      )}
    </div>
  )
}
