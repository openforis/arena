import type { ArenaUuid } from '@openforis/arena-core'

import { FileFormats } from '@core/fileFormats'
import * as ItemImage from '@core/survey/itemImage'
import * as ItemImageImportColumns from '@core/survey/itemImageImportColumns'
import * as SurveyFile from '@core/survey/surveyFile'
import SystemError from '@core/systemError'
import * as Validation from '@core/validation/validation'
import type { DbClient } from '@server/db/db'
import * as FileUtils from '@server/utils/file/fileUtils'
import FileZip from '@server/utils/file/fileZip'

import * as SurveyFileManager from './surveyFileManager'

/**
 * Returns the file extension of a supported image (JPEG, PNG or WebP), checking the file signature; null otherwise.
 */
export const detectImageExtension = (content: Buffer): string | null => {
  if (content.length > 3 && content[0] === 0xff && content[1] === 0xd8 && content[2] === 0xff) return 'jpg'
  if (content.length > 8 && content.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'png'
  const isWebp =
    content.length > 12 &&
    content.subarray(0, 4).toString('ascii') === 'RIFF' &&
    content.subarray(8, 12).toString('ascii') === 'WEBP'
  return isWebp ? 'webp' : null
}

/**
 * Tells if the content is a supported image (JPEG, PNG or WebP), checking the file signature.
 */
export const isSupportedImageContent = (content: Buffer): boolean => detectImageExtension(content) !== null

// name of the stored file: the extension matches the content (the images are converted when resized in the browser)
const toStoredFileName = (entryName: string, content: Buffer): string => {
  const fileName = entryName.split('/').pop()
  const dotIndex = fileName.lastIndexOf('.')
  const baseName = dotIndex > 0 ? fileName.slice(0, dotIndex) : fileName
  return `${baseName}.${detectImageExtension(content)}`
}

const tableFileFormatByExtension: Record<string, string> = {
  csv: FileFormats.csv,
  xlsx: FileFormats.xlsx,
}

export type ItemImagesImportError = { key: string; params?: Record<string, unknown> }

/**
 * Import file (ZIP) with the table (CSV or Excel) and the image files of the category items or taxa.
 */
export class ItemImagesImportZip {
  readonly fileZip: FileZip
  constructor(zipFilePath: string) {
    this.fileZip = new FileZip(zipFilePath)
  }

  async init(): Promise<void> {
    await this.fileZip.init()
  }

  /**
   * Extracts the table file (first CSV or Excel file in the root folder) into a temp file.
   */
  async extractTableFile(): Promise<{ filePath: string; fileFormat: string }> {
    const entryName = this.fileZip
      .getEntryNames()
      .find((name) => tableFileFormatByExtension[FileUtils.getFileExtension(name).toLowerCase()])
    if (!entryName) {
      throw new SystemError(Validation.messageKeys.itemImagesImport.tableFileNotFound)
    }
    const filePath = FileUtils.newTempFilePath()
    await FileUtils.writeFile(filePath, this.fileZip.getEntryData(entryName))
    return { filePath, fileFormat: tableFileFormatByExtension[FileUtils.getFileExtension(entryName).toLowerCase()] }
  }

  /**
   * Counts the image files (by extension) in the ZIP file, in any folder.
   */
  countImageFiles(): number {
    return this.fileZip
      .getEntryNames({ onlyFirstLevel: false })
      .filter((name) => ItemImage.acceptedExtensions.includes(FileUtils.getFileExtension(name).toLowerCase())).length
  }

  getImageEntryName(fileName: string): string | null {
    return (
      ItemImageImportColumns.getZipEntryNameCandidates(fileName).find((name) => this.fileZip.hasEntry(name)) ?? null
    )
  }

  getEntryData(entryName: string): Buffer | null {
    return this.fileZip.getEntryData(entryName)
  }

  close(): void {
    this.fileZip.close()
  }
}

/**
 * Stores the images of the category items or taxa read from the import ZIP file as survey files.
 */
export class ItemImagesImporter {
  availableSpace = 0
  readonly fileType: string
  // the same image file can be used by more items: stored only once
  readonly fileUuidByEntryName: Record<string, ArenaUuid> = {}
  readonly maxCount: number
  readonly surveyId: number
  readonly tx: DbClient
  readonly zip: ItemImagesImportZip

  constructor({
    surveyId,
    fileType,
    maxCount,
    zip,
    tx,
  }: {
    surveyId: number
    fileType: string
    maxCount: number
    zip: ItemImagesImportZip
    tx: DbClient
  }) {
    this.surveyId = surveyId
    this.fileType = fileType
    this.maxCount = maxCount
    this.zip = zip
    this.tx = tx
  }

  async init(): Promise<void> {
    const { surveyId } = this
    const totalSpace = await SurveyFileManager.fetchSurveyFilesTotalSpace({ surveyId })
    const { total: usedSpace } = await SurveyFileManager.fetchCountAndTotalFilesSize({ surveyId })
    this.availableSpace = Math.max(0, totalSpace - usedSpace)
  }

  private checkContent(content: Buffer, fileName: string): ItemImagesImportError | null {
    const keys = Validation.messageKeys.itemImagesImport
    if (!isSupportedImageContent(content)) return { key: keys.formatNotSupported, params: { fileName } }
    if (content.length > ItemImage.maxStoredFileSizeBytes) {
      return {
        key: keys.fileTooBig,
        params: {
          fileName,
          size: `${Math.ceil(content.length / 1024)} KB`,
          maxSize: `${ItemImage.maxStoredFileSizeBytes / 1024} KB`,
        },
      }
    }
    if (content.length > this.availableSpace) return { key: keys.filesSpaceExceeded, params: { fileName } }
    return null
  }

  private async storeImageFile(
    ref: ItemImageImportColumns.ItemImageRef
  ): Promise<{ image?: ItemImage.ItemImage; error?: ItemImagesImportError }> {
    const { fileName } = ref
    const entryName = this.zip.getImageEntryName(fileName)
    if (!entryName) {
      return { error: { key: Validation.messageKeys.itemImagesImport.fileNotFound, params: { fileName } } }
    }
    const content = this.zip.getEntryData(entryName)
    let fileUuid = this.fileUuidByEntryName[entryName]
    if (!fileUuid) {
      const error = this.checkContent(content, fileName)
      if (error) return { error }
      const file = SurveyFile.createFile({
        name: toStoredFileName(entryName, content),
        size: content.length,
        content,
        type: this.fileType,
      })
      await SurveyFileManager.insertFile(this.surveyId, file, this.tx)
      this.availableSpace -= content.length
      fileUuid = SurveyFile.getUuid(file)
      this.fileUuidByEntryName[entryName] = fileUuid
    }
    const image: ItemImage.ItemImage = {
      fileUuid,
      name: toStoredFileName(entryName, content),
      size: content.length,
      pictureType: ref.pictureType,
      captions: ref.captions,
      credit: ref.credit,
    }
    return { image }
  }

  /**
   * Stores the image files referenced in a row of the import file and returns the images to associate to the item.
   */
  async importImages(
    refs: ItemImageImportColumns.ItemImageRef[]
  ): Promise<{ images: ItemImage.ItemImage[]; errors: ItemImagesImportError[] }> {
    const keys = Validation.messageKeys.itemImagesImport
    if (refs.length > this.maxCount) {
      return { images: [], errors: [{ key: keys.tooManyImages, params: { maxCount: this.maxCount } }] }
    }
    const invalidTypeRef = refs.find((ref) => !ItemImageImportColumns.isValidPictureType(ref.pictureType))
    if (invalidTypeRef) {
      const { pictureType, fileName } = invalidTypeRef
      return { images: [], errors: [{ key: keys.invalidPictureType, params: { pictureType, fileName } }] }
    }
    const images: ItemImage.ItemImage[] = []
    const errors: ItemImagesImportError[] = []
    for (const ref of refs) {
      const { image, error } = await this.storeImageFile(ref) // NOSONAR: files stored one at a time in the transaction
      if (image) images.push(image)
      if (error) errors.push(error)
    }
    return { images: ItemImage.cleanupImages(images), errors }
  }
}
