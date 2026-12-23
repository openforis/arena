import type { ArenaUuid } from '@openforis/arena-core'

import * as A from '@core/arena'

/**
 * Image associated to a category item or a taxon (stored in the `images` prop of the item / taxon).
 * The image content is stored as a survey file with uuid `fileUuid`.
 */
export interface ItemImage {
  fileUuid: ArenaUuid
  name?: string
  size?: number
  width?: number
  height?: number
  pictureType?: string
  captions?: Record<string, string>
  credit?: string
}

export const keys = {
  fileUuid: 'fileUuid',
  name: 'name',
  size: 'size',
  width: 'width',
  height: 'height',
  pictureType: 'pictureType',
  captions: 'captions',
  credit: 'credit',
} as const

// what the picture shows (fixed list, so it can be translated and used as a filter)
export const pictureTypes = {
  wholePlant: 'wholePlant',
  leaf: 'leaf',
  bark: 'bark',
  flower: 'flower',
  fruit: 'fruit',
  seed: 'seed',
  general: 'general',
  detail: 'detail',
  other: 'other',
} as const

export const pictureTypesForTaxa: string[] = [
  pictureTypes.wholePlant,
  pictureTypes.leaf,
  pictureTypes.bark,
  pictureTypes.flower,
  pictureTypes.fruit,
  pictureTypes.seed,
  pictureTypes.other,
]

export const pictureTypesForCategoryItems: string[] = [pictureTypes.general, pictureTypes.detail, pictureTypes.other]

export const acceptedMimeTypes = ['image/jpeg', 'image/png', 'image/webp']
export const acceptedExtensions = ['jpg', 'jpeg', 'png', 'webp']

// limits of the original (not resized) file selected by the user
export const maxOriginalFileSizeMB = 25
// limit of the stored (resized) file, checked by the server
export const maxStoredFileSizeBytes = 1024 * 1024

export const maxCountDefault = 2
export const maxCountLimit = 5

export const qualities = {
  standard: 'standard',
  compact: 'compact',
} as const

export type ItemImageQuality = (typeof qualities)[keyof typeof qualities]

export const qualityPresets: Record<ItemImageQuality, { maxSidePx: number; quality: number }> = {
  standard: { maxSidePx: 1280, quality: 0.8 },
  compact: { maxSidePx: 800, quality: 0.75 },
}

// how the images are shown in data entry (layout prop of code and taxon node defs)
export const displayTypes = {
  none: 'none',
  thumbnails: 'thumbnails',
  tiles: 'tiles', // only for code attributes rendered as checkbox / radio buttons
} as const

// ===== settings of a list (category or taxonomy): stored in its `itemImages` prop

export interface ItemImagesSettings {
  quality?: ItemImageQuality
  maxCount?: number
}

export const settingsPropKey = 'itemImages'

export const getSettings = (list: unknown): ItemImagesSettings =>
  (A.pathOr({}, ['props', settingsPropKey])(list) as ItemImagesSettings) ?? {}

export const getQuality = (list: unknown): ItemImageQuality => getSettings(list).quality ?? qualities.standard

export const getMaxCount = (list: unknown): number => {
  const maxCount = getSettings(list).maxCount
  if (A.isNil(maxCount)) return maxCountDefault
  return Math.min(Math.max(1, Number(maxCount)), maxCountLimit)
}

// ===== READ (image)

export const getFileUuid = (image: ItemImage): ArenaUuid => image.fileUuid
export const getPictureType = (image: ItemImage): string | undefined => image.pictureType
export const getCaption =
  (lang: string) =>
  (image: ItemImage): string =>
    image.captions?.[lang] ?? ''
export const getCredit = (image: ItemImage): string => image.credit ?? ''

// ===== READ (item / taxon)

export const imagesPropKey = 'images'

/**
 * Returns the images of a category item or taxon (from props).
 */
export const getImages = (item: unknown): ItemImage[] => {
  const images = A.pathOr([], ['props', imagesPropKey])(item)
  return Array.isArray(images) ? (images as ItemImage[]) : []
}

/**
 * Returns the images of a category item or taxon taking into account the draft props.
 */
export const getImagesDraftOrPublished = (item: unknown): ItemImage[] => {
  const draft = A.path(['propsDraft', imagesPropKey])(item)
  if (Array.isArray(draft)) return draft as ItemImage[]
  return getImages(item)
}

export const getMainImage = (item: unknown): ItemImage | undefined => getImages(item)[0]

export const hasImages = (item: unknown): boolean => getImages(item).length > 0

export const getFileUuids = (images: ItemImage[] | null | undefined): ArenaUuid[] =>
  (images ?? []).map(getFileUuid).filter(Boolean)

export const isAcceptedMimeType = (mimeType: string | null | undefined): boolean =>
  !!mimeType && acceptedMimeTypes.includes(mimeType.toLowerCase())

// ===== VALIDATION

const isValidImage = (image: unknown): image is ItemImage => {
  if (!image || typeof image !== 'object') return false
  const { fileUuid, captions, credit, pictureType } = image as Record<string, unknown>
  if (typeof fileUuid !== 'string' || !fileUuid) return false
  if (!A.isNil(credit) && typeof credit !== 'string') return false
  if (!A.isNil(pictureType) && !Object.values(pictureTypes).includes(pictureType as any)) return false
  if (!A.isNil(captions) && (typeof captions !== 'object' || Array.isArray(captions))) return false
  return true
}

/**
 * Returns the images cleaned up (only known keys) or throws an error if they are not valid.
 */
export const cleanupImages = (images: unknown, { maxCount = maxCountLimit }: { maxCount?: number } = {}) => {
  if (A.isNil(images)) return []
  if (!Array.isArray(images)) throw new Error('images must be an array')
  if (images.length > maxCount) throw new Error(`too many images: maximum ${maxCount} allowed`)
  return images.map((image) => {
    if (!isValidImage(image)) throw new Error('invalid image')
    const cleaned: ItemImage = { fileUuid: image.fileUuid }
    for (const key of [keys.name, keys.size, keys.width, keys.height, keys.pictureType, keys.credit] as const) {
      const value = image[key]
      if (!A.isNil(value) && value !== '') (cleaned as any)[key] = value
    }
    const captions = Object.fromEntries(
      Object.entries(image.captions ?? {}).filter(([, value]) => typeof value === 'string' && value.trim() !== '')
    )
    if (Object.keys(captions).length > 0) cleaned.captions = captions
    return cleaned
  })
}

/**
 * Returns the item images settings of a list cleaned up (only known keys and valid values).
 */
export const cleanupSettings = (settings: unknown): ItemImagesSettings => {
  const { quality, maxCount } = (settings ?? {}) as Record<string, unknown>
  const cleaned: ItemImagesSettings = {}
  if (Object.values(qualities).includes(quality as ItemImageQuality)) cleaned.quality = quality as ItemImageQuality
  const maxCountNumber = Number(maxCount)
  if (!A.isNil(maxCount) && Number.isInteger(maxCountNumber)) {
    cleaned.maxCount = Math.min(Math.max(1, maxCountNumber), maxCountLimit)
  }
  return cleaned
}
