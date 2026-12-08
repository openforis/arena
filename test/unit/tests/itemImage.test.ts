import * as CategoryItem from '@core/survey/categoryItem'
import * as ItemImage from '@core/survey/itemImage'
import * as ItemImageImportColumns from '@core/survey/itemImageImportColumns'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import * as SurveyFile from '@core/survey/surveyFile'
import { SurveyMobilePackage } from '@core/survey/surveyMobilePackage'
import * as Taxon from '@core/survey/taxon'

describe('ItemImage', () => {
  test('images of category items and taxa', () => {
    const image = { fileUuid: 'f1', pictureType: ItemImage.pictureTypes.leaf }
    expect(CategoryItem.getImages({ uuid: 'i', props: {} } as any)).toEqual([])
    expect(CategoryItem.getImages({ uuid: 'i', props: { images: [image] } } as any)).toEqual([image])
    expect(Taxon.getImages({ uuid: 't', props: { images: [image] } } as any)).toEqual([image])
    expect(ItemImage.getImagesDraftOrPublished({ props: { images: [image] }, propsDraft: { images: [] } })).toEqual([])
  })

  test('list settings: defaults and limits', () => {
    expect(ItemImage.getQuality({ props: {} })).toBe(ItemImage.qualities.standard)
    expect(ItemImage.getMaxCount({ props: {} })).toBe(ItemImage.maxCountDefault)
    expect(ItemImage.getMaxCount({ props: { itemImages: { maxCount: 10 } } })).toBe(ItemImage.maxCountLimit)
    expect(ItemImage.cleanupSettings({ quality: 'compact', maxCount: '3', other: 1 })).toEqual({
      quality: 'compact',
      maxCount: 3,
    })
    expect(ItemImage.cleanupSettings({ quality: 'best', maxCount: 0 })).toEqual({ maxCount: 1 })
  })

  test('cleanupImages keeps only valid keys and non empty captions', () => {
    const images = [
      { fileUuid: 'a', captions: { en: 'Leaf', fr: ' ' }, credit: '', pictureType: 'leaf', unknown: true },
      { fileUuid: 'b', size: 100 },
    ]
    expect(ItemImage.cleanupImages(images)).toEqual([
      { fileUuid: 'a', captions: { en: 'Leaf' }, pictureType: 'leaf' },
      { fileUuid: 'b', size: 100 },
    ])
    expect(ItemImage.cleanupImages(null)).toEqual([])
  })

  test('cleanupImages rejects invalid images', () => {
    expect(() => ItemImage.cleanupImages({})).toThrow()
    expect(() => ItemImage.cleanupImages([{ name: 'no uuid' }])).toThrow()
    expect(() => ItemImage.cleanupImages([{ fileUuid: 'a', pictureType: 'unknown' }])).toThrow()
    expect(() => ItemImage.cleanupImages([{ fileUuid: 'a' }, { fileUuid: 'b' }], { maxCount: 1 })).toThrow()
  })

  test('accepted mime types', () => {
    expect(ItemImage.isAcceptedMimeType('image/JPEG')).toBe(true)
    expect(ItemImage.isAcceptedMimeType('image/webp')).toBe(true)
    expect(ItemImage.isAcceptedMimeType('image/heic')).toBe(false)
    expect(ItemImage.isAcceptedMimeType(null)).toBe(false)
  })

  test('node def layout: item images display', () => {
    const nodeDef = { uuid: 'n', type: 'code', props: { layout: {} } } as any
    expect(NodeDefLayout.getItemImagesDisplay('0')(nodeDef)).toBe(NodeDefLayout.itemImagesDisplayTypes.thumbnails)
    const layout = NodeDefLayout.assocItemImagesDisplay('0', NodeDefLayout.itemImagesDisplayTypes.tiles)({})
    const nodeDefUpdated = { ...nodeDef, props: { layout } }
    expect(NodeDefLayout.getItemImagesDisplay('0')(nodeDefUpdated)).toBe(NodeDefLayout.itemImagesDisplayTypes.tiles)
  })

  test('mobile package includes item images, except the excluded ones', () => {
    const survey = {
      info: { props: {} },
      refData: {
        categoryItemIndex: { i1: { uuid: 'i1', props: { images: [{ fileUuid: 'c1', name: 'c1.webp', size: 5 }] } } },
        taxonIndex: {
          t1: { uuid: 't1', props: { images: [{ fileUuid: 't1img', size: 7 }, { fileUuid: 'c1' }] } },
          t2: { uuid: 't2', props: {} },
        },
      },
    }
    expect(SurveyMobilePackage.getAllFileSummaries(survey)).toEqual([
      { uuid: 'c1', type: SurveyFile.SurveyFileType.categoryItemImage, name: 'c1.webp', size: 5 },
      { uuid: 't1img', type: SurveyFile.SurveyFileType.taxonImage, name: undefined, size: 7 },
    ])
    expect(SurveyMobilePackage.getAllFileSummaries(survey, { excludedFileUuids: ['c1'] })).toEqual([
      { uuid: 't1img', type: SurveyFile.SurveyFileType.taxonImage, name: undefined, size: 7 },
    ])
  })

  test('import file image columns', () => {
    expect(ItemImageImportColumns.getColumnNames({ count: 1, langs: ['en', 'fr'] })).toEqual([
      'image_1',
      'image_1_type',
      'image_1_caption_en',
      'image_1_caption_fr',
      'image_1_credit',
    ])
    expect(ItemImageImportColumns.isImageColumn('image_2_caption_en')).toBe(true)
    expect(ItemImageImportColumns.isImageColumn('image_extra')).toBe(false)

    // no image columns: existing images kept
    expect(ItemImageImportColumns.extractImageRefsFromRow({ code: '1' })).toBeNull()
    // empty image columns: no images
    expect(ItemImageImportColumns.extractImageRefsFromRow({ code: '1', image_1: ' ' })).toEqual([])
    expect(
      ItemImageImportColumns.extractImageRefsFromRow({
        code: '1',
        image_2: 'b.jpg',
        image_1: 'a.png',
        image_1_type: 'leaf',
        image_1_caption_en: 'Leaf',
        image_1_credit: 'Me',
        image_2_type: '',
      })
    ).toEqual([
      { index: 1, fileName: 'a.png', pictureType: 'leaf', captions: { en: 'Leaf' }, credit: 'Me' },
      { index: 2, fileName: 'b.jpg' },
    ])
    expect(
      ItemImageImportColumns.groupColumnsByImageIndex(['code', 'image_2', 'image_1_type', 'image_1', 'image_10'])
    ).toEqual([
      { index: 1, columns: ['image_1_type', 'image_1'] },
      { index: 2, columns: ['image_2'] },
      { index: 10, columns: ['image_10'] },
    ])
    expect(ItemImageImportColumns.isValidPictureType('leaf')).toBe(true)
    expect(ItemImageImportColumns.isValidPictureType('unknown')).toBe(false)
    expect(ItemImageImportColumns.getZipEntryNameCandidates('a.png')).toEqual(['images/a.png', 'a.png'])
    expect(ItemImageImportColumns.getZipEntryNameCandidates('images/a.png')).toEqual(['images/a.png'])
  })
})
