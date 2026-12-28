import sharp from 'sharp'

import { createImageThumbnail } from '@server/modules/record/service/imageThumbnail'

const createImage = ({ width, height }: { width: number; height: number }) =>
  sharp({ create: { width, height, channels: 3, background: 'green' } }).jpeg()

describe('createImageThumbnail', () => {
  it('reduces big images, keeping the aspect ratio', async () => {
    const thumbnail = await createImageThumbnail(await createImage({ width: 3000, height: 1500 }).toBuffer())
    expect(await sharp(thumbnail!).metadata()).toMatchObject({ format: 'webp', width: 800, height: 400 })
  })

  it('does not enlarge small images', async () => {
    const thumbnail = await createImageThumbnail(await createImage({ width: 60, height: 40 }).toBuffer())
    expect(await sharp(thumbnail!).metadata()).toMatchObject({ width: 60, height: 40 })
  })

  it('applies the EXIF orientation', async () => {
    const content = await createImage({ width: 60, height: 40 }).withMetadata({ orientation: 6 }).toBuffer()
    expect(await sharp((await createImageThumbnail(content))!).metadata()).toMatchObject({ width: 40, height: 60 })
  })

  it.each([
    ['text', 'not an image'],
    ['SVG', '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>'],
    ['empty', ''],
  ])('returns null for %s content', async (_type, content) => {
    expect(await createImageThumbnail(Buffer.from(content))).toBeNull()
  })
})
