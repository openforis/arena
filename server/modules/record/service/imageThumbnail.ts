import sharp from 'sharp'

import * as Log from '@server/log/log'

const logger = Log.getLogger('ImageThumbnail')

export const imageThumbnailContentType = 'image/webp'

// big enough for the preview in the form, also on high density screens
const maxSize = 800
const quality = 75

// raster formats only: e.g. SVG files are not rendered on the server
const supportedFormats = new Set(['jpeg', 'png', 'webp', 'gif', 'tiff', 'heif'])

/**
 * Creates a small WebP version of an image, rotated according to its EXIF orientation.
 * Returns null when the content is not an image that can be read (e.g. HEIC photos: their codec is not available).
 */
export const createImageThumbnail = async (content: Buffer): Promise<Buffer | null> => {
  try {
    const image = sharp(content)
    const { format } = await image.metadata()
    if (!supportedFormats.has(format)) return null
    return await image
      .autoOrient()
      .resize({ width: maxSize, height: maxSize, fit: 'inside', withoutEnlargement: true })
      .webp({ quality })
      .toBuffer()
  } catch (error) {
    logger.debug(`Thumbnail not created: ${error}`)
    return null
  }
}
