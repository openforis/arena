import * as ItemImage from './itemImage'

/**
 * Columns of the category / taxonomy import files used to import the item images.
 * The import file is a ZIP file with the table (CSV or Excel) and the image files in the `images` folder;
 * for every image (index from 1 to the max number of images per item) there are the columns:
 * image_N (file name), image_N_type (picture type), image_N_caption_LANG and image_N_credit.
 */

export const imagesFolderName = 'images'

const columnPrefix = 'image_'
const typeSuffix = '_type'
const creditSuffix = '_credit'
const captionInfix = '_caption_'

const columnPattern = /^image_(\d+)(_type|_credit|_caption_([a-z]{2,3}))?$/

export const getFileNameColumn = (index: number): string => `${columnPrefix}${index}`
export const getTypeColumn = (index: number): string => `${getFileNameColumn(index)}${typeSuffix}`
export const getCaptionColumn = (index: number, lang: string): string =>
  `${getFileNameColumn(index)}${captionInfix}${lang}`
export const getCreditColumn = (index: number): string => `${getFileNameColumn(index)}${creditSuffix}`

export const isImageColumn = (columnName: string): boolean => columnPattern.test(columnName)

/**
 * Groups the image columns by image index (sorted by index).
 */
export const groupColumnsByImageIndex = (columnNames: string[]): { index: number; columns: string[] }[] => {
  const columnsByIndex = new Map<number, string[]>()
  for (const columnName of columnNames) {
    const match = columnPattern.exec(columnName)
    if (!match) continue
    const index = Number(match[1])
    columnsByIndex.set(index, [...(columnsByIndex.get(index) ?? []), columnName])
  }
  return [...columnsByIndex.entries()]
    .sort(([indexA], [indexB]) => indexA - indexB)
    .map(([index, columns]) => ({ index, columns }))
}

/**
 * Returns the names of the image columns for the specified number of images and languages.
 */
export const getColumnNames = ({ count, langs }: { count: number; langs: string[] }): string[] =>
  Array.from({ length: count }, (_, i) => i + 1).flatMap((index) => [
    getFileNameColumn(index),
    getTypeColumn(index),
    ...langs.map((lang) => getCaptionColumn(index, lang)),
    getCreditColumn(index),
  ])

// image of an item read from a row of the import file: the content is in the file `fileName` of the ZIP file
export interface ItemImageRef {
  index: number
  fileName: string
  pictureType?: string
  captions?: Record<string, string>
  credit?: string
}

const trimValue = (value: unknown): string => {
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  return ''
}

const getOrCreateRef = (refsByIndex: Map<number, Partial<ItemImageRef>>, index: number) => {
  let ref = refsByIndex.get(index)
  if (!ref) {
    ref = { index }
    refsByIndex.set(index, ref)
  }
  return ref
}

const assignColumnValue = ({
  ref,
  match,
  value,
}: {
  ref: Partial<ItemImageRef>
  match: RegExpExecArray
  value: string
}) => {
  const [, , suffix, lang] = match
  if (!suffix) {
    ref.fileName = value
  } else if (suffix === typeSuffix) {
    ref.pictureType = value
  } else if (suffix === creditSuffix) {
    ref.credit = value
  } else {
    ref.captions = { ...ref.captions, [lang]: value }
  }
}

/**
 * Extracts the images of an item from a row of the import file (sorted by index; images without file name skipped).
 * Returns null when the row has no image columns (the existing images are kept).
 */
export const extractImageRefsFromRow = (row: Record<string, unknown>): ItemImageRef[] | null => {
  const refsByIndex = new Map<number, Partial<ItemImageRef>>()
  let hasImageColumns = false
  for (const [columnName, rawValue] of Object.entries(row)) {
    const match = columnPattern.exec(columnName)
    if (!match) continue
    hasImageColumns = true
    const value = trimValue(rawValue)
    if (!value) continue
    assignColumnValue({ ref: getOrCreateRef(refsByIndex, Number(match[1])), match, value })
  }
  if (!hasImageColumns) return null
  return [...refsByIndex.values()]
    .filter((ref): ref is ItemImageRef => Boolean(ref.fileName))
    .sort((refA, refB) => refA.index - refB.index)
}

/**
 * Tells if the picture type of an image ref is valid (empty or one of the known picture types).
 */
export const isValidPictureType = (pictureType: string | undefined): boolean =>
  !pictureType || Object.values(ItemImage.pictureTypes).includes(pictureType as any)

/**
 * Returns the entry names to look for an image file in the import ZIP file (images folder first, then root).
 */
export const getZipEntryNameCandidates = (fileName: string): string[] => {
  const normalized = fileName.replaceAll('\\', '/').replace(/^\/+/, '')
  return normalized.startsWith(`${imagesFolderName}/`)
    ? [normalized]
    : [`${imagesFolderName}/${normalized}`, normalized]
}
