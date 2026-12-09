import type { Readable } from 'node:stream'

import { type ArenaSurvey, Objects, PointFactory, Points, SystemError } from '@openforis/arena-core'

import * as A from '@core/arena'
import * as Srs from '@core/geo/srs'
import * as StringUtils from '@core/stringUtils'
import * as CategoryImportSummary from '@core/survey/categoryImportSummary'
import { ExtraPropDef } from '@core/survey/extraPropDef'
import * as ItemImageImportColumns from '@core/survey/itemImageImportColumns'
import * as Survey from '@core/survey/survey'
import * as Validation from '@core/validation/validation'
import * as FlatDataReader from '@server/utils/file/flatDataReader'

const _checkSrs = ({ survey, srs, columnName }: { survey: ArenaSurvey; srs: string; columnName: string }) => {
  const surveyInfo = Survey.getSurveyInfo(survey)
  const surveySrss = Survey.getSRS(surveyInfo)
  if (!surveySrss.some((surveySrs) => Srs.getCode(surveySrs) === srs)) {
    throw new SystemError(Validation.messageKeys.categoryImport.srsNotDefined, { columnName, srs })
  }
}

const _getItemValue = ({
  survey,
  item,
  row,
}: {
  survey: ArenaSurvey
  item: CategoryImportSummary.CategoryImportSummaryItem
  row: Record<string, any>
}) => {
  // single column
  const itemColumns = CategoryImportSummary.getItemColumns(item)
  if (itemColumns.length === 1) {
    const itemColumn = itemColumns[0]
    const itemValue = row[itemColumn]
    if (
      CategoryImportSummary.isItemExtra(item) &&
      CategoryImportSummary.getItemDataType(item) === ExtraPropDef.dataTypes.geometryPoint
    ) {
      const point = Points.parse(itemValue)
      if (point) {
        _checkSrs({ survey, srs: point.srs, columnName: itemColumn })
      }
    }
    return itemValue
  }

  // multiple columns
  if (
    CategoryImportSummary.isItemExtra(item) &&
    CategoryImportSummary.getItemDataType(item) === ExtraPropDef.dataTypes.geometryPoint
  ) {
    const itemKey = CategoryImportSummary.getItemKey(item)
    const x = row[itemKey + '_x']
    const y = row[itemKey + '_y']
    const srsColumnName = itemKey + '_srs'
    let srs = row[srsColumnName]
    if (Objects.isNotEmpty(x) && Objects.isNotEmpty(y) && Objects.isNotEmpty(srs)) {
      srs = StringUtils.removePrefix(Srs.idPrefix)(srs)
      _checkSrs({ survey, srs, columnName: srsColumnName })
      return Points.toString(PointFactory.createInstance({ x, y, srs }))
    }
  }
  return null
}

export const createRowsReaderFromStream = ({
  stream,
  survey,
  summary,
  onRowItem,
  onTotalChange,
}: {
  stream: Readable
  survey: ArenaSurvey
  summary: CategoryImportSummary.CategoryImportSummary
  onRowItem: (item: {
    levelIndex?: number
    codes?: string[]
    labelsByLang?: { [lang: string]: string }
    descriptionsByLang?: { [lang: string]: string }
    extra?: { [key: string]: unknown }
    // null when the file has no images (the existing images are kept)
    imageRefs?: ItemImageImportColumns.ItemImageRef[] | null
    error?: unknown
  }) => Promise<void> | void
  onTotalChange: ((total: number) => void) | null
}) => {
  const fileFormat = CategoryImportSummary.getFileFormat(summary)
  const items = CategoryImportSummary.getItems(summary)
  const withImages = Boolean(CategoryImportSummary.getImagesFilePath(summary))

  return FlatDataReader.createReaderFromStream({
    stream,
    fileFormat,
    onRow: async (row) => {
      try {
        const codes = []
        const extra = {}
        const labelsByLang = {}
        const descriptionsByLang = {}

        items.forEach((item) => {
          const itemValue = _getItemValue({ survey, item, row })
          if (CategoryImportSummary.isItemCode(item)) {
            codes.push(String(itemValue ?? ''))
          }
          if (Objects.isEmpty(itemValue)) {
            return
          }
          if (CategoryImportSummary.isItemExtra(item)) {
            const itemKey = CategoryImportSummary.getItemKey(item)
            extra[itemKey] = itemValue
          } else {
            // Label or description
            const lang = CategoryImportSummary.getItemLang(item)

            if (CategoryImportSummary.isItemLabel(item)) {
              labelsByLang[lang] = itemValue
            } else if (CategoryImportSummary.isItemDescription(item)) {
              descriptionsByLang[lang] = itemValue
            }
          }
        })

        // Determine level
        const levelIndex = A.findLastIndex(StringUtils.isNotBlank)(codes)

        await onRowItem({
          levelIndex,
          codes: codes.slice(0, levelIndex + 1),
          labelsByLang,
          descriptionsByLang,
          extra,
          imageRefs: withImages ? ItemImageImportColumns.extractImageRefsFromRow(row) : null,
        })
      } catch (error) {
        await onRowItem({ error })
      }
    },
    onTotalChange,
  })
}
