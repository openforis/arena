import type { Response as ExpressResponse } from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { PassThrough } from 'node:stream'

import { getExtensionByFileFormat } from '@core/fileFormats'
import { ENV as ProcessEnv } from '@core/processUtils'
import * as ItemImage from '@core/survey/itemImage'
import * as ItemImageImportColumns from '@core/survey/itemImageImportColumns'
import * as FlatDataWriter from '@server/utils/file/flatDataWriter'
import * as Response from '@server/utils/response'

// example photos of the import templates (public domain / CC0, see SOURCES.md there), read from the server folder (copied in the Docker image too)
const exampleImagesFolder = path.join(
  ProcessEnv.arenaRoot ?? process.cwd(),
  'server',
  'modules',
  'survey',
  'manager',
  'itemImagesTemplateExamples'
)

export type TemplateExampleImage = { file: string; pictureType: string; credit: string }

// example images by template row (the first rows only)
export const exampleImages: Record<'categoryItems' | 'taxa', TemplateExampleImage[][]> = {
  categoryItems: [
    [
      { file: 'forest.jpg', pictureType: ItemImage.pictureTypes.general, credit: 'W.carter (CC0)' },
      { file: 'bark.jpg', pictureType: ItemImage.pictureTypes.detail, credit: 'Titus Tscharntke (public domain)' },
    ],
    [{ file: 'grassland.jpg', pictureType: ItemImage.pictureTypes.general, credit: 'Yoshi Canopus (CC0)' }],
  ],
  taxa: [
    [
      { file: 'acacia.jpg', pictureType: ItemImage.pictureTypes.wholePlant, credit: 'Javier martin (public domain)' },
      { file: 'leaf.jpg', pictureType: ItemImage.pictureTypes.leaf, credit: 'JHenryW (CC0)' },
    ],
    [{ file: 'ceiba.jpg', pictureType: ItemImage.pictureTypes.wholePlant, credit: 'prodewald (CC0)' }],
  ],
}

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
  fileName,
  pictureType,
  credit,
}: {
  index: number
  rowName: string
  langs: string[]
  fileName: string
  pictureType: string
  credit: string
}): Record<string, string> => ({
  [ItemImageImportColumns.getFileNameColumn(index)]: fileName,
  [ItemImageImportColumns.getTypeColumn(index)]: pictureType,
  ...Object.fromEntries(
    langs.map((lang) => [ItemImageImportColumns.getCaptionColumn(index, lang), `${rowName} - image ${index} (${lang})`])
  ),
  [ItemImageImportColumns.getCreditColumn(index)]: credit,
})

const generateEmptyImageColumns = ({ index, langs }: { index: number; langs: string[] }): Record<string, string> =>
  Object.fromEntries(
    ItemImageImportColumns.getColumnNames({ count: 1, langs }).map((column) => [
      column.replace(/^image_1/, `image_${index}`),
      '',
    ])
  )

export type TemplateImageFile = { name: string; exampleFile: string }

/**
 * Adds the image columns to the rows of an import template; the first rows have the example images.
 */
export const addImageColumns = ({
  rows,
  count,
  langs,
  examples,
  getRowName,
}: {
  rows: Record<string, unknown>[]
  count: number
  langs: string[]
  examples: TemplateExampleImage[][]
  getRowName: (row: Record<string, unknown>) => string
}): { rows: Record<string, unknown>[]; imageFiles: TemplateImageFile[] } => {
  const imageFiles: TemplateImageFile[] = []
  const rowsUpdated = rows.map((row, rowIndex) => {
    const rowUpdated = { ...row }
    const rowName = getRowName(row)
    const rowExamples = examples[rowIndex] ?? []
    for (let index = 1; index <= count; index++) {
      const example = rowExamples[index - 1]
      if (example) {
        const fileName = `${toSafeFileName(rowName)}_${index}${path.extname(example.file)}`
        imageFiles.push({ name: fileName, exampleFile: example.file })
        const { pictureType, credit } = example
        Object.assign(rowUpdated, generateImageColumns({ index, rowName, langs, fileName, pictureType, credit }))
      } else {
        Object.assign(rowUpdated, generateEmptyImageColumns({ index, langs }))
      }
    }
    return rowUpdated
  })
  return { rows: rowsUpdated, imageFiles }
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
  imageFiles,
}: {
  res: ExpressResponse
  zipFileName: string
  tableFileName: string
  fileFormat: string
  rows: Record<string, unknown>[]
  imageFiles: TemplateImageFile[]
}): Promise<void> => {
  const tableContent = await writeTableToBuffer({ rows, fileFormat })
  const extension = getExtensionByFileFormat(fileFormat as Parameters<typeof getExtensionByFileFormat>[0])
  const folder = ItemImageImportColumns.imagesFolderName
  Response.sendFilesAsZip(res, zipFileName, [
    { name: `${tableFileName}.${extension}`, data: tableContent },
    ...(await Promise.all(
      imageFiles.map(async ({ name, exampleFile }) => ({
        name: `${folder}/${name}`,
        data: await fs.promises.readFile(path.join(exampleImagesFolder, exampleFile)),
      }))
    )),
    { name: 'README.txt', data: readmeContent },
  ])
}
