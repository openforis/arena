import * as ItemImage from '@core/survey/itemImage'
import * as SurveyFile from '@core/survey/surveyFile'
import { uuidv4 } from '@core/uuid'
import * as API from '@webapp/service/api'

import { resizeImage } from './imageResizer'
import { putSurveyFileObjectUrl } from './useSurveyFileObjectUrl'

export class ItemImageUploadError extends Error {
  key: string
  params: Record<string, unknown>

  constructor(key: string, params: Record<string, unknown> = {}) {
    super(key)
    this.key = key
    this.params = params
  }
}

const formatMB = (bytes: number) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`

const baseName = (fileName: string) => {
  const dotIndex = fileName.lastIndexOf('.')
  return (dotIndex > 0 ? fileName.slice(0, dotIndex) : fileName) || 'image'
}

/**
 * Checks, resizes and uploads an image file, returning the image to store in the item / taxon `images` prop.
 */
export const uploadItemImage = async ({
  surveyId,
  file,
  quality,
  fileType,
}: {
  surveyId: number
  file: File
  quality: ItemImage.ItemImageQuality
  fileType: string
}): Promise<ItemImage.ItemImage> => {
  if (!ItemImage.isAcceptedMimeType(file.type)) {
    throw new ItemImageUploadError('itemImages.errors.formatNotSupported')
  }
  const maxOriginalBytes = ItemImage.maxOriginalFileSizeMB * 1024 * 1024
  if (file.size > maxOriginalBytes) {
    throw new ItemImageUploadError('itemImages.errors.originalTooBig', {
      size: formatMB(file.size),
      maxSize: formatMB(maxOriginalBytes),
    })
  }
  let resized
  try {
    resized = await resizeImage(file, ItemImage.qualityPresets[quality])
  } catch {
    throw new ItemImageUploadError('itemImages.errors.readError')
  }
  const { blob, width, height, extension } = resized
  const fileUuid = uuidv4()
  const name = `${baseName(file.name)}.${extension}`
  const surveyFile = SurveyFile.createFile({ uuid: fileUuid, name, size: blob.size, type: fileType })
  await API.insertSurveyFile({ surveyId, file: new File([blob], name, { type: blob.type }), surveyFile })
  putSurveyFileObjectUrl({ surveyId, fileUuid, blob })
  return { fileUuid, name, size: blob.size, width, height }
}
