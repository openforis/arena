// resizes an image in the browser (canvas): WebP when supported, JPEG otherwise
export type ResizedImage = { blob: Blob; width: number; height: number; extension: string }

const canvasToBlob = (canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> =>
  new Promise((resolve) => canvas.toBlob(resolve, type, quality))

const computeSize = ({ width, height, maxSidePx }: { width: number; height: number; maxSidePx: number }) => {
  const scale = Math.min(1, maxSidePx / Math.max(width, height))
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) }
}

/**
 * Resizes the image to fit `maxSidePx` (EXIF orientation applied) and compresses it with the given quality.
 */
export const resizeImage = async (
  file: Blob,
  { maxSidePx, quality }: { maxSidePx: number; quality: number }
): Promise<ResizedImage> => {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const { width, height } = computeSize({ width: bitmap.width, height: bitmap.height, maxSidePx })
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  const webp = await canvasToBlob(canvas, 'image/webp', quality)
  if (webp?.type === 'image/webp') {
    return { blob: webp, width, height, extension: 'webp' }
  }
  // JPEG has no transparency: paint a white background behind the image
  context.globalCompositeOperation = 'destination-over'
  context.fillStyle = '#fff' // NOSONAR (canvas background, not a UI color)
  context.fillRect(0, 0, width, height)
  const jpeg = await canvasToBlob(canvas, 'image/jpeg', quality)
  return { blob: jpeg, width, height, extension: 'jpg' }
}
