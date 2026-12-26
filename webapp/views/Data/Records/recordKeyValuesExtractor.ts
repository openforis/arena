import { ArenaUuid, Numbers, Objects, Points } from '@openforis/arena-core'

import { ColumnNodeDef } from '@common/model/db'
import * as DateUtils from '@core/dateUtils'
import * as Record from '@core/record/record'
import * as CategoryItem from '@core/survey/categoryItem'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import * as Survey from '@core/survey/survey'
import { type CodeViewOptions, hasCodeAndLabel } from '@webapp/components/survey/codeViewOptions'

// Items at a hierarchical category level can reuse the same code under different parent items
// (e.g. per-plot numbering restarting at each sampling point), so matching by code alone is not
// enough: disambiguate using the ancestor codes actually selected in this record.
const _getSelectedAncestorCodes = ({ survey, nodeDef, keysOrSummaryFields }) => {
  const ancestorCodes = []
  let parentCodeDef = Survey.getNodeDefParentCode(nodeDef)(survey)
  while (parentCodeDef) {
    ancestorCodes.unshift(keysOrSummaryFields[NodeDef.getName(parentCodeDef)])
    parentCodeDef = Survey.getNodeDefParentCode(parentCodeDef)(survey)
  }
  return ancestorCodes
}

const _findCategoryItem = ({ survey, nodeDef, code, categoryItemsByCodeDefUuid, keysOrSummaryFields }) => {
  const items = categoryItemsByCodeDefUuid[NodeDef.getUuid(nodeDef)] ?? []
  const candidates = items.filter((item) => CategoryItem.getCode(item) === code)
  if (candidates.length <= 1) return candidates[0]

  const selectedAncestorCodes = _getSelectedAncestorCodes({ survey, nodeDef, keysOrSummaryFields })
  return (
    candidates.find((candidate) => {
      const candidateAncestorCodes = CategoryItem.getAncestorCodes(candidate)
      return (
        candidateAncestorCodes.length === selectedAncestorCodes.length &&
        candidateAncestorCodes.every((ancestorCode, index) => ancestorCode === selectedAncestorCodes[index])
      )
    }) ?? candidates[0]
  )
}

// keepTimeZone: false avoids convertDate's default parseZone-based parsing, which treats a
// timezone-less "HH:mm:ss" string as UTC and shifts it by the local UTC offset on format (e.g.
// "14:30:45" -> "16:30:45" on a UTC+2 host). Time values have no timezone component, so they
// must be parsed and formatted consistently in the local zone.
/**
 * Formats a time value for display as a record key or summary field, applying the node definition's time format.
 * @param {object} params - The function parameters.
 * @param {string} params.value - The stored time value (HH:mm:ss).
 * @param {object} params.nodeDef - The time node definition the value belongs to.
 * @returns {string} The formatted time value.
 */
export const formatTimeKeyValue = ({ value, nodeDef }) =>
  DateUtils.convertDate({
    dateStr: value,
    formatFrom: DateUtils.formats.timeWithSeconds,
    formatTo: DateUtils.getTimeFormat(NodeDef.isSecondsIncluded(nodeDef)),
    keepTimeZone: false,
  })

const valueFormattersByType = {
  [NodeDef.nodeDefType.code]: ({
    survey,
    cycle,
    nodeDef,
    value: code,
    categoryItemsByCodeDefUuid = null,
    keysOrSummaryFields,
    lang = null,
    codeView = null,
  }) => {
    if (!categoryItemsByCodeDefUuid) return code

    const item = _findCategoryItem({ survey, nodeDef, code, categoryItemsByCodeDefUuid, keysOrSummaryFields })
    if (!item) return code

    const codeShown = codeView?.codesVisible ?? NodeDefLayout.isCodeShown(cycle)(nodeDef)
    const result = codeShown ? CategoryItem.getLabelWithCode(lang)(item) : CategoryItem.getLabel(lang)(item)
    return result ?? CategoryItem.getCode(item)
  },
  [NodeDef.nodeDefType.coordinate]: ({ value, srsIndex }) => {
    const point = Points.parse(value)
    if (!point) return ''
    const pointLatLon = Points.toLatLong(point, srsIndex)
    if (!pointLatLon) return ''
    return `${Numbers.roundToPrecision(point.y, 6)}, ${Numbers.roundToPrecision(point.x, 6)}`
  },
  [NodeDef.nodeDefType.date]: ({ value }) =>
    DateUtils.convertDate({
      dateStr: value,
      formatFrom: DateUtils.formats.datetimeISO,
      formatTo: DateUtils.formats.dateDefault,
    }),
  [NodeDef.nodeDefType.taxon]: ({ nodeDef, value: code, keysOrSummaryFields, codeView = null }) => {
    if (!codeView) return code
    const scientificName =
      keysOrSummaryFields[`${NodeDef.getName(nodeDef)}${ColumnNodeDef.columnSuffixTaxonScientificName}`]
    if (Objects.isEmpty(scientificName)) return code
    return codeView.codesVisible ? `${scientificName} (${code})` : scientificName
  },
  [NodeDef.nodeDefType.time]: formatTimeKeyValue,
}

const isOnlyCodeVisible = ({ nodeDef, codeView }: { nodeDef: any; codeView: CodeViewOptions | null }) =>
  codeView !== null && !codeView.codeLabelsVisible && hasCodeAndLabel(nodeDef)

const extractKeyOrSummaryValue = ({
  survey,
  nodeDef,
  record,
  srsIndex,
  categoryItemsByCodeDefUuid = null,
  lang = null,
  codeView = null,
}: {
  survey: any
  nodeDef: any
  record: any
  srsIndex?: any
  categoryItemsByCodeDefUuid?: { [codeDefUuid: ArenaUuid]: any[] } | null
  lang?: string | null
  // null: codes shown according to the "Show code" setting of every attribute
  codeView?: CodeViewOptions | null
}) => {
  const name = NodeDef.getName(nodeDef)
  let field = name
  if (NodeDef.isCode(nodeDef) && !categoryItemsByCodeDefUuid) {
    field = `${field}_label`
  }
  const keysOrSummaryFields = { ...Record.getKeysObj(record), ...Record.getSummaryAttributesObj(record) }
  const value = keysOrSummaryFields[field]
  if (Objects.isEmpty(value)) {
    return ''
  }
  if (isOnlyCodeVisible({ nodeDef, codeView })) return String(keysOrSummaryFields[name] ?? value)
  const cycle = Record.getCycle(record)
  const formatter = valueFormattersByType[NodeDef.getType(nodeDef)]
  if (!formatter) {
    return String(value)
  }
  const result = formatter({
    survey,
    srsIndex,
    cycle,
    nodeDef,
    value,
    categoryItemsByCodeDefUuid,
    keysOrSummaryFields,
    lang,
    codeView,
  })
  if ((result === null || result === value) && NodeDef.isCode(nodeDef)) {
    const label = keysOrSummaryFields[`${name}_label`]
    if (!Objects.isEmpty(label)) {
      return label
    }
  }
  return result
}

/**
 * Extracts the values of the root key attributes of a record.
 * @param {object} params - The parameters.
 * @param {object} [params.categoryItemsByCodeDefUuid] - Category items by code attribute definition UUID.
 * @param {string} [params.lang] - The language of the labels.
 * @returns {Array} The key values.
 */
const extractKeyValues = ({
  survey,
  record,
  categoryItemsByCodeDefUuid = null,
  lang = null,
}: {
  survey: any
  record: any
  categoryItemsByCodeDefUuid?: { [codeDefUuid: ArenaUuid]: any[] } | null
  lang?: string | null
}) => {
  const nodeDefKeys = Survey.getNodeDefRootKeys(survey)
  const srsIndex = Survey.getSRSIndex(survey)
  return nodeDefKeys.map((nodeDef) =>
    extractKeyOrSummaryValue({ survey, srsIndex, nodeDef, record, categoryItemsByCodeDefUuid, lang })
  )
}

const extractKeyValuesAndLabels = ({
  survey,
  record,
  categoryItemsByCodeDefUuid = null,
  lang = null,
}: {
  survey: any
  record: any
  categoryItemsByCodeDefUuid?: { [codeDefUuid: ArenaUuid]: any[] } | null
  lang?: string | null
}) => {
  const nodeDefKeys = Survey.getNodeDefRootKeys(survey)
  const srsIndex = Survey.getSRSIndex(survey)
  return nodeDefKeys.map((nodeDef) => {
    const label = NodeDef.getLabel(nodeDef, lang)
    const keyValue = extractKeyOrSummaryValue({ survey, srsIndex, nodeDef, record, categoryItemsByCodeDefUuid, lang })
    return `${label}=${keyValue}`
  })
}

export const RecordKeyValuesExtractor = {
  extractKeyOrSummaryValue,
  extractKeyValues,
  extractKeyValuesAndLabels,
}
