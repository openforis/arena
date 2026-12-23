import type { ArenaUuid } from '@openforis/arena-core'

// messages exchanged with the Arena Mobile web preview (keep in sync with arena-mobile src/preview/previewProtocol.ts)
const prefix = 'arenaMobilePreview/'

export const MobilePreviewMessageType = {
  ready: `${prefix}ready`,
  survey: `${prefix}survey`,
  lang: `${prefix}lang`,
  error: `${prefix}error`,
  // the preview cannot call the API: category item / taxon image files are fetched by Arena
  itemImageRequest: `${prefix}itemImageRequest`,
  itemImage: `${prefix}itemImage`,
} as const

type MobilePreviewIncomingMessage =
  | { type: typeof MobilePreviewMessageType.ready }
  | { type: typeof MobilePreviewMessageType.error; message: string }
  | { type: typeof MobilePreviewMessageType.itemImageRequest; fileUuid: ArenaUuid }

const isNonEmptyString = (value: unknown): value is string => typeof value === 'string' && value.length > 0

const isIncomingMessage = (data: unknown): data is MobilePreviewIncomingMessage => {
  const message = data as { type?: unknown; fileUuid?: unknown } | null
  const type = message?.type
  if (type === MobilePreviewMessageType.itemImageRequest) return isNonEmptyString(message?.fileUuid)
  return type === MobilePreviewMessageType.ready || type === MobilePreviewMessageType.error
}

const getPreviewOrigin = (previewUrl: string): string => new URL(previewUrl, window.location.href).origin

const getPreviewSrc = (previewUrl: string): string => {
  const url = new URL(previewUrl, window.location.href)
  url.searchParams.set('preview', '1')
  url.searchParams.set('parentOrigin', window.location.origin)
  return url.toString()
}

export const MobilePreviewProtocol = {
  isIncomingMessage,
  getPreviewOrigin,
  getPreviewSrc,
}
