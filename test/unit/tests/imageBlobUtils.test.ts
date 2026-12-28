import { isHeicImage } from '@webapp/components/survey/SurveyForm/nodeDefs/components/types/imageBlobUtils'

const newBlob = (content: string, type = '') => new Blob([content], { type })

describe('isHeicImage', () => {
  it('recognizes HEIC images by MIME type or by content', async () => {
    expect(await isHeicImage(newBlob('', 'image/heic'))).toBe(true)
    expect(await isHeicImage(newBlob('', 'image/heif'))).toBe(true)
    expect(await isHeicImage(newBlob('\0\0\0\x18ftypheic\0\0'))).toBe(true)
  })

  it('does not recognize other images', async () => {
    expect(await isHeicImage(newBlob('\0\0\0\x18ftypavif\0\0'))).toBe(false)
    expect(await isHeicImage(newBlob('RIFF____WEBPVP8 ', 'image/webp'))).toBe(false)
    expect(await isHeicImage(newBlob(''))).toBe(false)
  })
})
