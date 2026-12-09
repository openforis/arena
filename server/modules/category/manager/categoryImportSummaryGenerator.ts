import * as fs from 'node:fs'
import type { Readable } from 'node:stream'

import { Strings } from '@openforis/arena-core'

import * as A from '@core/arena'
import { FileFormats } from '@core/fileFormats'
import * as StringUtils from '@core/stringUtils'
import * as CategoryImportSummary from '@core/survey/categoryImportSummary'
import { ExtraPropDef } from '@core/survey/extraPropDef'
import * as ItemImageImportColumns from '@core/survey/itemImageImportColumns'
import SystemError from '@core/systemError'
import * as Validation from '@core/validation/validation'
import { ItemImagesImportZip } from '@server/modules/survey/manager/itemImagesImporter'
import * as FlatDataReader from '@server/utils/file/flatDataReader'

const defaultLevelName = 'level_1'

const columnProps = {
  [CategoryImportSummary.itemTypes.code]: { pattern: '(?:code|(.*)_code)', lang: false },
  [CategoryImportSummary.itemTypes.label]: { prefix: 'label', lang: true },
  [CategoryImportSummary.itemTypes.description]: { prefix: 'description', lang: true },
}

const locationColumnsSuffixes = ['_x', '_y', '_srs']

const columnPatternsDefault = Object.entries(columnProps).reduce((columnPatterns, [columnType, columnProp]) => {
  // columns will be like code (or level_name_code in case of hierarchical categories), label, label_en, description, description_en
  // the language suffix is optional
  const langSuffixPattern = columnProp.lang ? `(_([a-z]{2}))?` : ''
  const prefix = Strings.defaultIfEmpty('')(columnProp.prefix)
  const internalPattern = Strings.defaultIfEmpty('')(columnProp.pattern)
  const pattern = new RegExp(`^${prefix}${internalPattern}${langSuffixPattern}$`)
  return {
    ...columnPatterns,
    [columnType]: pattern,
  }
}, {})

// column name ends with x, y or srs and there are other columns with the other prefixes
const _getGeometryPointTypeItemName = ({ columnName }: { columnName: string }) => {
  const locationColSuffix = locationColumnsSuffixes.find((suffix) => columnName.endsWith(suffix))
  if (locationColSuffix) {
    return StringUtils.removeSuffix(locationColSuffix)(columnName)
  }
  return null
}

const _getGeometryPointTypeColumnNames = ({ itemName }: { itemName: string }) =>
  locationColumnsSuffixes.map((suffix) => itemName + suffix)

const _isGeometryPointType = ({ columnName, columnNames }: { columnName: string; columnNames: string[] }) => {
  if (!locationColumnsSuffixes.some((suffix) => columnName.endsWith(suffix))) {
    return false
  }
  const itemName = _getGeometryPointTypeItemName({ columnName })
  const locationColumnNames = _getGeometryPointTypeColumnNames({ itemName })
  return locationColumnNames.every((colName) => columnNames.includes(colName))
}

const _extractColumnTypeByName = ({
  columnName,
  columnPatterns,
  ignoreLabelsAndDescriptions = false,
}: {
  columnName: string
  columnPatterns: Record<string, RegExp>
  ignoreLabelsAndDescriptions?: boolean
}) => {
  // try to find column type by matching one of the column patterns
  const columnType = Object.keys(columnPatterns).find((type) => columnPatterns[type].test(columnName))

  // columns not matching any of the predefined patterns will be considered of type extra
  return columnType && (!ignoreLabelsAndDescriptions || columnType === CategoryImportSummary.itemTypes.code)
    ? columnType
    : CategoryImportSummary.itemTypes.extra
}

const _extractLevelName = ({
  columnPatterns,
  columnName,
  columnType,
}: {
  columnPatterns: Record<string, RegExp>
  columnName: string
  columnType: string
}) => {
  const pattern = columnPatterns[columnType]
  const match = pattern.exec(columnName)
  // normalized like the names entered in the category editor (level names are validated before saving)
  return match[1] ? StringUtils.normalizeName(match[1]) : defaultLevelName
}

const _extractLang = ({
  columnPatterns,
  columnName,
  columnType,
  defaultLang,
}: {
  columnPatterns: Record<string, RegExp>
  columnName: string
  columnType: string
  defaultLang: string
}) => {
  const pattern = columnPatterns[columnType]
  const match = pattern.exec(columnName)
  const lang = match[2]
  return lang || defaultLang
}

const _validateSummary = (summary: CategoryImportSummary.CategoryImportSummary) => {
  const items = CategoryImportSummary.getItems(summary)
  const atLeastOneCodeColumn = items.some(CategoryImportSummary.isItemCode)
  if (!atLeastOneCodeColumn) {
    throw new SystemError(Validation.messageKeys.categoryImport.codeColumnMissing)
  }
}

const _determineDataType = ({ isExtra, isGeometryPointType }: { isExtra: boolean; isGeometryPointType: boolean }) => {
  if (!isExtra) return null

  return isGeometryPointType ? ExtraPropDef.dataTypes.geometryPoint : ExtraPropDef.dataTypes.text
}

export const createImportSummaryFromColumnNames = ({
  columnNames,
  defaultLang,
  itemsCount = 0,
  codeColumnPattern = null,
  ignoreLabelsAndDescriptions = false,
  withImages = false,
}: {
  columnNames: string[]
  defaultLang: string
  itemsCount?: number
  codeColumnPattern?: RegExp
  ignoreLabelsAndDescriptions?: boolean
  // image columns (read by the import job) are not items of the summary
  withImages?: boolean
}) => {
  if (A.find(StringUtils.isBlank)(columnNames)) {
    throw new SystemError(Validation.messageKeys.categoryImport.emptyHeaderFound)
  }

  // if a codeColumnPattern is specified, use it to test if a column is of type code
  const columnPatterns = { ...columnPatternsDefault }
  if (codeColumnPattern) {
    columnPatterns[CategoryImportSummary.itemTypes.code] = codeColumnPattern
  }

  const levelsByName = {}

  const getOrCreateLevel = ({ columnName, columnType }) => {
    const columnProp = columnProps[columnType]
    if (columnProp && columnType === CategoryImportSummary.itemTypes.code) {
      const levelName = _extractLevelName({ columnPatterns, columnName, columnType })
      let level = levelsByName[levelName]
      if (!level) {
        level = { name: levelName, index: Object.keys(levelsByName).length }
        levelsByName[levelName] = level
      }
      return level
    }

    return { name: null, index: -1 }
  }

  let someExtraWasCreated = false // once an 'extra' info column is found, all other columns will be considered as extra

  const columnNamesToProcess = withImages
    ? columnNames.filter((columnName) => !ItemImageImportColumns.isImageColumn(columnName))
    : columnNames

  const items = columnNamesToProcess.reduce((acc, columnName) => {
    const isGeometryPointType = _isGeometryPointType({ columnName, columnNames })

    const columnType =
      someExtraWasCreated || isGeometryPointType
        ? CategoryImportSummary.itemTypes.extra
        : _extractColumnTypeByName({ columnName, columnPatterns, ignoreLabelsAndDescriptions })

    const isExtra = columnType === CategoryImportSummary.itemTypes.extra

    if (isExtra && !someExtraWasCreated) someExtraWasCreated = true

    const level = getOrCreateLevel({ columnName, columnType })
    const { name: levelName, index: levelIndex } = level

    const dataType = _determineDataType({ isExtra, isGeometryPointType })

    const key = StringUtils.normalizeName(
      isGeometryPointType ? _getGeometryPointTypeItemName({ columnName }) : columnName
    )

    if (acc.some((itm) => CategoryImportSummary.getItemKey(itm) === key)) {
      // item already generated (e.g. geometry point)
      return acc
    }

    const itemColumnNames = isGeometryPointType ? _getGeometryPointTypeColumnNames({ itemName: key }) : [columnName]
    const lang = isExtra ? null : _extractLang({ columnPatterns, columnName, columnType, defaultLang })

    const item = CategoryImportSummary.newItem({
      key,
      columns: itemColumnNames,
      type: columnType,
      levelName,
      levelIndex,
      lang,
      dataType,
      dataTypeReadOnly: isGeometryPointType,
    })

    acc.push(item)
    return acc
  }, [])

  const summary = CategoryImportSummary.newSummary({ items, itemsCount })

  _validateSummary(summary)

  return withImages
    ? {
        ...summary,
        [CategoryImportSummary.keys.imageColumns]: columnNames.filter(ItemImageImportColumns.isImageColumn),
      }
    : summary
}

export const createImportSummaryFromStream = async ({
  stream,
  fileFormat,
  defaultLang,
  codeColumnPattern = null,
  ignoreLabelsAndDescriptions = false,
  withImages = false,
}: {
  stream: Readable
  fileFormat?: string
  defaultLang: string
  codeColumnPattern?: RegExp
  ignoreLabelsAndDescriptions?: boolean
  withImages?: boolean
}) => {
  let columnNames = []
  let rowsCount = 0
  const reader = FlatDataReader.createReaderFromStream({
    stream,
    fileFormat,
    onHeaders: (headers) => {
      columnNames = headers
    },
    onTotalChange: (total) => {
      rowsCount = total
    },
  })
  await reader.start()
  const summary = createImportSummaryFromColumnNames({
    columnNames,
    defaultLang,
    itemsCount: rowsCount - 1, // exclude header row
    codeColumnPattern,
    ignoreLabelsAndDescriptions,
    withImages,
  })
  return CategoryImportSummary.assocFileFormat(fileFormat)(summary)
}

const extractTableFileFromZip = async (zipFilePath: string) => {
  const zip = new ItemImagesImportZip(zipFilePath)
  try {
    await zip.init()
    const { filePath, fileFormat } = await zip.extractTableFile()
    return { filePath, fileFormat, imageFilesCount: zip.countImageFiles() }
  } finally {
    zip.close()
  }
}

/**
 * Creates the import summary of a CSV / Excel file or of a ZIP file with the table file and the item images.
 */
export const createImportSummary = async ({
  filePath,
  fileFormat,
  defaultLang,
}: {
  filePath: string
  fileFormat: string
  defaultLang: string
}) => {
  const withImages = fileFormat === FileFormats.zip
  const {
    filePath: tableFilePath,
    fileFormat: tableFileFormat,
    imageFilesCount = 0,
  } = withImages ? await extractTableFileFromZip(filePath) : { filePath, fileFormat }

  const summary = await createImportSummaryFromStream({
    stream: fs.createReadStream(tableFilePath),
    fileFormat: tableFileFormat,
    defaultLang,
    withImages,
  })
  return {
    ...summary,
    [CategoryImportSummary.keys.filePath]: tableFilePath,
    [CategoryImportSummary.keys.imagesFilePath]: withImages ? filePath : null,
    ...(withImages ? { [CategoryImportSummary.keys.imageFilesCount]: imageFilesCount } : {}),
  }
}
