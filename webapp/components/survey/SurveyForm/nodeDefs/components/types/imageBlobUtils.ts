const heicMimeType = 'image/heic'
const heicMimeTypes = new Set([heicMimeType, 'image/heif'])
// "major brand" of the HEIC files (ISO base media file format)
const heicBrands = new Set(['heic', 'heix', 'heim', 'heis', 'hevc', 'hevx', 'mif1'])

/**
 * Says if an image is in HEIC format, looking also at its first bytes: the MIME type can be missing or generic.
 */
export const isHeicImage = async (blob: Blob): Promise<boolean> => {
  if (heicMimeTypes.has(blob.type)) return true
  const header = new TextDecoder('latin1').decode(await blob.slice(4, 12).arrayBuffer())
  return header.startsWith('ftyp') && heicBrands.has(header.slice(4))
}
