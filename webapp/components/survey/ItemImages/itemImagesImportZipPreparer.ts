import JSZip from 'jszip'

import * as ItemImage from '@core/survey/itemImage'
import { isPathTraversal } from '@webapp/utils/zipUtils'

import { resizeImage } from './imageResizer'

const maxFiles = 10000

const isImageFileName = (name: string): boolean =>
  ItemImage.acceptedExtensions.includes(name.slice(name.lastIndexOf('.') + 1).toLowerCase())

const resizeOrKeep = async (content: Blob, quality: ItemImage.ItemImageQuality): Promise<Blob> => {
  try {
    const { blob } = await resizeImage(content, ItemImage.qualityPresets[quality])
    return blob
  } catch {
    // not a valid image: sent as it is, the server reports the error
    return content
  }
}

/**
 * Resizes the images in an import ZIP file (table file + images) like the images uploaded in the editors,
 * keeping the entry names, so the file names in the table still match.
 */
export const prepareItemImagesImportZip = async ({
  file,
  quality,
}: {
  file: File
  quality: ItemImage.ItemImageQuality
}): Promise<File> => {
  const zip = await JSZip.loadAsync(file)
  const output = new JSZip()
  const entries = Object.values(zip.files).filter((entry) => !entry.dir && !entry.name.startsWith('__MACOSX'))
  if (entries.length > maxFiles) throw new Error('Reached max. number of files')

  for (const entry of entries) {
    if (isPathTraversal(entry.name)) throw new Error('Path traversal detected')
    const content = await entry.async('blob') // NOSONAR: one image at a time to limit the memory used
    const contentUpdated = isImageFileName(entry.name) ? await resizeOrKeep(content, quality) : content // NOSONAR
    output.file(entry.name, contentUpdated)
  }
  const blob = await output.generateAsync({ type: 'blob', compression: 'DEFLATE' })
  return new File([blob], file.name, { type: 'application/zip' })
}
