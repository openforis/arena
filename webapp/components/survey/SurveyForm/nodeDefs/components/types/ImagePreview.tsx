import './ImagePreview.scss'

import { useCallback, useEffect, useRef, useState } from 'react'
import axios from 'axios'

import { AppIcon } from '@webapp/components/AppIcon'
import LoadingBar from '@webapp/components/LoadingBar'
import { useI18n } from '@webapp/store/system'

import { isHeicImage } from './imageBlobUtils'

const initialState = { error: false, loading: true }

const jpegMimeType = 'image/jpeg'

const fetchFile = async ({ file, path }: { file?: File | null; path?: string }): Promise<Blob | null> => {
  if (file) {
    // use the file blob if specified, to avoid downloading the file from the path
    return file
  }
  if (path) {
    const { data } = await axios.get(path, { responseType: 'blob' })
    return data
  }
  return null
}

// Ensures that HEIC images are converted to JPEG before being displayed, as HEIC is not widely supported by browsers.
const ensureJpegConversion = async (blob: Blob): Promise<Blob> => {
  if (await isHeicImage(blob)) {
    // big library, loaded only when needed
    const { heicTo } = await import('heic-to')
    return heicTo({
      blob,
      type: jpegMimeType,
    })
  }
  return blob
}

type ImagePreviewProps = {
  alt?: string
  file?: File | null // if specified it avoids to fetch the file using the path
  onLoadComplete?: (...args: any[]) => any
  path: string
}

export const ImagePreview = ({ alt = '', path, onLoadComplete = null, file = null }: ImagePreviewProps) => {
  const i18n = useI18n()

  const imgRef = useRef(null)
  // used to store the image src to be able to revoke it on unmount
  const imgSrcRef = useRef(null)
  const [state, setState] = useState(initialState)
  const isMountedRef = useRef(true)
  const { error, loading } = state

  const fetchAndSetImage = useCallback(async () => {
    const blob = await fetchFile({ file, path })
    if (!blob || !isMountedRef.current) {
      return
    }
    const convertedBlob = await ensureJpegConversion(blob)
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
          alt={alt}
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
