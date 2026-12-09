import { ArenaServer } from '@openforis/arena-server'

import * as Category from '@core/survey/category'
import * as CategoryItem from '@core/survey/categoryItem'
import * as ItemImage from '@core/survey/itemImage'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as SurveyFile from '@core/survey/surveyFile'
import * as Taxon from '@core/survey/taxon'
import * as Taxonomy from '@core/survey/taxonomy'
import { uuidv4 } from '@core/uuid'
import ArenaImportJob from '@server/modules/arenaImport/service/arenaImport/arenaImportJob'
import * as CategoryManager from '@server/modules/category/manager/categoryManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import SurveyCloneJob from '@server/modules/survey/service/clone/surveyCloneJob'
import SurveyExportJob from '@server/modules/survey/service/surveyExport/surveyExportJob'
import * as SurveyFileService from '@server/modules/survey/service/surveyFileService'
import * as TaxonomyManager from '@server/modules/taxonomy/manager/taxonomyManager'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

const categoryName = 'tree_part'
const taxonomyName = 'trees'
const categoryItemCode = 'LEAF'
const taxonCode = 'AFZ/QUA'

const categoryImagesSettings: ItemImage.ItemImagesSettings = { quality: ItemImage.qualities.compact, maxCount: 3 }
const taxonomyImagesSettings: ItemImage.ItemImagesSettings = { quality: ItemImage.qualities.standard, maxCount: 4 }

const newImageFile = ({ name, type, pictureType, caption, credit }) => {
  const content = Buffer.from(`fake-image-content-${name}`)
  const fileUuid = uuidv4()
  const image: ItemImage.ItemImage = {
    fileUuid,
    name,
    size: content.length,
    width: 640,
    height: 480,
    pictureType,
    captions: { en: caption },
    credit,
  }
  const file = SurveyFile.createFile({ uuid: fileUuid, name, size: content.length, content, type })
  return { image, file, content }
}

const categoryItemImageFiles = [
  newImageFile({
    name: 'leaf_general.jpg',
    type: SurveyFile.SurveyFileType.categoryItemImage,
    pictureType: ItemImage.pictureTypes.general,
    caption: 'Leaf',
    credit: 'Photographer A',
  }),
  newImageFile({
    name: 'leaf_detail.png',
    type: SurveyFile.SurveyFileType.categoryItemImage,
    pictureType: ItemImage.pictureTypes.detail,
    caption: 'Leaf detail',
    credit: 'Photographer B',
  }),
]

const taxonImageFiles = [
  newImageFile({
    name: 'afzelia_bark.webp',
    type: SurveyFile.SurveyFileType.taxonImage,
    pictureType: ItemImage.pictureTypes.bark,
    caption: 'Bark',
    credit: 'Photographer C',
  }),
]

const fetchCategoryAndItem = async (surveyId: number) => {
  const categories = await CategoryManager.fetchCategoriesAndLevelsBySurveyId({ surveyId, draft: true })
  const category = Object.values(categories).find((cat) => Category.getName(cat) === categoryName)
  const items = await CategoryManager.fetchItemsByCategoryUuid({
    surveyId,
    categoryUuid: Category.getUuid(category),
    draft: true,
  })
  const item = items.find((itm) => CategoryItem.getCode(itm) === categoryItemCode)
  return { category, item }
}

const fetchTaxonomyAndTaxon = async (surveyId: number) => {
  const taxonomies = await TaxonomyManager.fetchTaxonomiesBySurveyId({ surveyId, draft: true })
  const taxonomy = taxonomies.find((tax) => Taxonomy.getName(tax) === taxonomyName)
  const taxa = await TaxonomyManager.fetchTaxaWithVernacularNames({
    surveyId,
    taxonomyUuid: Taxonomy.getUuid(taxonomy),
    draft: true,
  })
  const taxon = taxa.find((tx) => Taxon.getCode(tx) === taxonCode)
  return { taxonomy, taxon }
}

const expectSameFiles = async ({ surveyId, imageFiles }) => {
  for (const { image, file, content } of imageFiles) {
    const fileSummary = await SurveyFileService.fetchFileSummaryByUuid(surveyId, image.fileUuid) // NOSONAR
    expect(fileSummary).toBeTruthy()
    expect(SurveyFile.getName(fileSummary)).toBe(image.name)
    expect(SurveyFile.getType(fileSummary)).toBe(SurveyFile.getType(file))
    const contentInSurvey = await SurveyFileService.fetchFileContentAsBuffer({ surveyId, fileSummary }) // NOSONAR
    expect(Buffer.compare(contentInSurvey, content)).toBe(0)
  }
}

// the survey must have the same item images (props, settings and file content) as the source survey
const expectItemImagesPreserved = async (surveyId: number) => {
  const { category, item } = await fetchCategoryAndItem(surveyId)
  expect(ItemImage.getSettings(category)).toEqual(categoryImagesSettings)
  expect(item).toBeTruthy()
  expect(ItemImage.getImages(item)).toEqual(categoryItemImageFiles.map(({ image }) => image))

  const { taxonomy, taxon } = await fetchTaxonomyAndTaxon(surveyId)
  expect(ItemImage.getSettings(taxonomy)).toEqual(taxonomyImagesSettings)
  expect(taxon).toBeTruthy()
  expect(ItemImage.getImages(taxon)).toEqual(taxonImageFiles.map(({ image }) => image))

  await expectSameFiles({ surveyId, imageFiles: [...categoryItemImageFiles, ...taxonImageFiles] })
}

describe('Survey export/import - category item and taxon images', () => {
  let sourceSurveyId: number
  const createdSurveyIds: number[] = []

  beforeAll(async () => {
    // services (e.g. "userAuthToken", used by SurveyExportJob) are registered only by the app bootstrap
    ArenaServer.initServices()

    const user = getContextUser()

    const sourceSurvey = await SB.survey(
      user,
      SB.entity(
        'plot',
        SB.attribute('plot_no', NodeDef.nodeDefType.integer).key(),
        SB.attribute('tree_part', NodeDef.nodeDefType.code).category(categoryName),
        SB.attribute('tree_species', NodeDef.nodeDefType.taxon).taxonomy(taxonomyName)
      )
    )
      .categories(
        SB.category(categoryName)
          .itemImages(categoryImagesSettings)
          .items(
            SB.categoryItem(categoryItemCode)
              .label('Leaf')
              .images(...categoryItemImageFiles.map(({ image }) => image)),
            SB.categoryItem('BARK').label('Bark')
          )
      )
      .taxonomies(
        SB.taxonomy(taxonomyName)
          .itemImages(taxonomyImagesSettings)
          .taxa(
            SB.taxon(taxonCode, 'Fabaceae', 'Afzelia', 'Afzelia quanzensis').images(
              ...taxonImageFiles.map(({ image }) => image)
            ),
            SB.taxon('BAI/PLU', 'Fabaceae', 'Baikiaea', 'Baikiaea plurijuga')
          )
      )
      .buildAndStore()
    sourceSurveyId = Survey.getId(sourceSurvey)

    for (const { file } of [...categoryItemImageFiles, ...taxonImageFiles]) {
      await SurveyFileService.insertFile(sourceSurveyId, file) // NOSONAR
    }
  })

  afterAll(async () => {
    for (const surveyId of createdSurveyIds) {
      await SurveyManager.deleteSurvey(surveyId) // NOSONAR
    }
    if (sourceSurveyId) await SurveyManager.deleteSurvey(sourceSurveyId)
  })

  test('source survey has the item images', async () => {
    await expect(expectItemImagesPreserved(sourceSurveyId)).resolves.toBeUndefined()
  })

  test.each([true, false])('item images survive export/import (backup: %s)', async (backup) => {
    const user = getContextUser()

    const exportJob = new SurveyExportJob({ surveyId: sourceSurveyId, user, backup })
    await exportJob.start()
    expect(exportJob.isSucceeded()).toBe(true)

    // the job context is protected: read the path of the exported file
    const { filePath } = (exportJob as unknown as { context: { filePath: string } }).context

    const importJob = new ArenaImportJob({ filePath, user })
    await importJob.start()
    expect(importJob.isSucceeded()).toBe(true)

    const { surveyId: importedSurveyId } = importJob.result
    createdSurveyIds.push(importedSurveyId)

    await expectItemImagesPreserved(importedSurveyId)
  })

  test('item images survive survey cloning', async () => {
    const user = getContextUser()

    const cloneJob = new SurveyCloneJob({ surveyId: sourceSurveyId, user })
    await cloneJob.start()
    expect(cloneJob.isSucceeded()).toBe(true)

    const { surveyId: clonedSurveyId } = cloneJob.result
    createdSurveyIds.push(clonedSurveyId)

    await expectItemImagesPreserved(clonedSurveyId)
  })
})
