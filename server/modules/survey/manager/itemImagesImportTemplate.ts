import type { Response as ExpressResponse } from 'express'
import { PassThrough } from 'node:stream'

import { getExtensionByFileFormat } from '@core/fileFormats'
import * as ItemImageImportColumns from '@core/survey/itemImageImportColumns'
import * as FlatDataWriter from '@server/utils/file/flatDataWriter'
import * as Response from '@server/utils/response'

// small PNG used as example image in the import templates
const exampleImageContent = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAAZUlEQVR42u3ZwQkAIAwDwM4njuZguohzOEMLguBB3qH3DI25Vyp9tFRu9wcAAAAAAAAAAAAAQBnw2kHZfgAAAAAAAAAAAACAOsAiAwAAAAAAAAAAAPAfsMgAAAAAAAAAAAAAvgMc6c/JpaK7oPAAAAAASUVORK5CYII=',
  'base64'
)

const readmeContent = `Import file with images

This ZIP file contains:
- the table file (CSV or Excel) in the root folder;
- the image files (JPEG, PNG or WebP) in the "${ItemImageImportColumns.imagesFolderName}" folder.

For every image (N from 1 to the maximum number of images per item) the table has the columns:
- image_N: name of the image file in the "${ItemImageImportColumns.imagesFolderName}" folder (leave it empty for no image);
- image_N_type: picture type (optional);
- image_N_caption_LANG: caption in the language LANG (optional);
- image_N_credit: credit or author of the picture (optional).

When the image columns are empty, the item will have no images.
Large images are resized in the browser before the upload (maximum 1 MB per image after resizing).
`

const toSafeFileName = (value: string): string => value.replaceAll(/[^\w-]+/g, '_')

const generateImageColumns = ({
  index,
  rowName,
  langs,
  pictureType,
}: {
  index: number
  rowName: string
  langs: string[]
  pictureType: string
}): Record<string, string> => ({
  [ItemImageImportColumns.getFileNameColumn(index)]: `${toSafeFileName(rowName)}_${index}.png`,
  [ItemImageImportColumns.getTypeColumn(index)]: pictureType,
  ...Object.fromEntries(
    langs.map((lang) => [ItemImageImportColumns.getCaptionColumn(index, lang), `${rowName} - image ${index} (${lang})`])
  ),
  [ItemImageImportColumns.getCreditColumn(index)]: 'Author name',
})

const generateEmptyImageColumns = ({ index, langs }: { index: number; langs: string[] }): Record<string, string> =>
  Object.fromEntries(
    ItemImageImportColumns.getColumnNames({ count: 1, langs }).map((column) => [
      column.replace(/^image_1/, `image_${index}`),
      '',
    ])
  )

/**
 * Adds the image columns to the rows of an import template; the first rows have example images.
 */
export const addImageColumns = ({
  rows,
  count,
  langs,
  pictureTypes,
  getRowName,
  rowsWithImages = 2,
}: {
  rows: Record<string, unknown>[]
  count: number
  langs: string[]
  pictureTypes: string[]
  getRowName: (row: Record<string, unknown>) => string
  rowsWithImages?: number
}): { rows: Record<string, unknown>[]; imageFileNames: string[] } => {
  const imageFileNames: string[] = []
  const rowsUpdated = rows.map((row, rowIndex) => {
    const rowUpdated = { ...row }
    const rowName = getRowName(row)
    // the first row has all the images, the next ones only one
    const imagesInRow = rowIndex === 0 ? count : 1
    for (let index = 1; index <= count; index++) {
      const withImage = rowIndex < rowsWithImages && index <= imagesInRow
      const imageColumns = withImage
        ? generateImageColumns({ index, rowName, langs, pictureType: pictureTypes[(index - 1) % pictureTypes.length] })
        : generateEmptyImageColumns({ index, langs })
      if (withImage) imageFileNames.push(imageColumns[ItemImageImportColumns.getFileNameColumn(index)])
      Object.assign(rowUpdated, imageColumns)
    }
    return rowUpdated
  })
  return { rows: rowsUpdated, imageFileNames }
}

const writeTableToBuffer = async ({
  rows,
  fileFormat,
}: {
  rows: Record<string, unknown>[]
  fileFormat: string
}): Promise<Buffer> => {
  const outputStream = new PassThrough()
  const chunks: Buffer[] = []
  outputStream.on('data', (chunk) => chunks.push(Buffer.from(chunk)))
  const ended = new Promise((resolve, reject) => {
    outputStream.on('end', resolve)
    outputStream.on('error', reject)
  })
  await FlatDataWriter.writeItemsToStream({ outputStream, fileFormat, items: rows })
  if (!outputStream.writableEnded) outputStream.end()
  await ended
  return Buffer.concat(chunks)
}

/**
 * Sends a ZIP file with the table file (CSV or Excel), the example images and a README file.
 */
export const sendTemplateZip = async ({
  res,
  zipFileName,
  tableFileName,
  fileFormat,
  rows,
  imageFileNames,
}: {
  res: ExpressResponse
  zipFileName: string
  tableFileName: string
  fileFormat: string
  rows: Record<string, unknown>[]
  imageFileNames: string[]
}): Promise<void> => {
  const tableContent = await writeTableToBuffer({ rows, fileFormat })
  const extension = getExtensionByFileFormat(fileFormat as Parameters<typeof getExtensionByFileFormat>[0])
  const folder = ItemImageImportColumns.imagesFolderName
  Response.sendFilesAsZip(res, zipFileName, [
    { name: `${tableFileName}.${extension}`, data: tableContent },
    ...imageFileNames.map((name) => ({ name: `${folder}/${name}`, data: exampleImageContent })),
    { name: 'README.txt', data: readmeContent },
  ])
}
