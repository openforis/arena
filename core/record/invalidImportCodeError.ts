import type { ArenaAnyNodeDef, ArenaSurvey } from '@openforis/arena-core'

import { templateExampleCode, templateExampleTaxonCode } from '@common/dataImport'
import * as CategoryItem from '@core/survey/categoryItem'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import SystemError from '@core/systemError'

const validCodesPreviewLimit = 12

/**
 * Lists the codes of a flat category, or of the first level of a hierarchical one.
 * Child levels are omitted: the same code can exist under different parents.
 * @returns {string[]} The codes, or an empty list when the category items are not loaded.
 */
const listImportCategoryCodes = ({ survey, nodeDef }: { survey: ArenaSurvey; nodeDef: ArenaAnyNodeDef }): string[] => {
  if (NodeDef.getParentCodeDefUuid(nodeDef)) return []
  // Big categories are not indexed on the survey: an empty list omits the codes from the message.
  const items = Survey.getNodeDefCategoryItems(nodeDef)(survey) ?? []
  return items.map((item) => CategoryItem.getCode(item)).filter((code) => code.length > 0)
}

/**
 * Formats category codes for an import error, shortening a long list.
 * @returns {string} The codes, or an empty string when there is nothing to show.
 */
const formatValidCodes = (codes: string[]): string => {
  if (codes.length === 0) return ''
  if (codes.length <= validCodesPreviewLimit) return codes.join(', ')
  return `${codes.slice(0, validCodesPreviewLimit).join(', ')}, …`
}

/**
 * Builds the import error for a code that is not in the attribute category.
 * @returns {SystemError} The error, naming the template example and the valid codes when they are known.
 */
export const createInvalidImportCodeError = ({
  survey,
  nodeDef,
  code,
}: {
  survey: ArenaSurvey
  nodeDef: ArenaAnyNodeDef
  code: string
}): SystemError => {
  const attributeName = NodeDef.getName(nodeDef)
  const validCodes = formatValidCodes(listImportCategoryCodes({ survey, nodeDef }))
  const templateExample = code === templateExampleCode

  if (templateExample && validCodes) {
    return new SystemError('validationErrors:dataImport.invalidTemplateExampleCodeValidCodes', {
      attributeName,
      code,
      validCodes,
    })
  }
  if (templateExample) {
    return new SystemError('validationErrors:dataImport.invalidTemplateExampleCode', { attributeName, code })
  }
  if (validCodes) {
    return new SystemError('validationErrors:dataImport.invalidCodeValidCodes', { attributeName, code, validCodes })
  }
  return new SystemError('validationErrors:dataImport.invalidCode', { attributeName, code })
}

/**
 * Builds the import error for a taxon code that is not in the taxonomy.
 * @returns {SystemError} The error, naming the template example when that is the value.
 */
export const createInvalidImportTaxonError = ({
  value,
  headers,
}: {
  value: string
  headers: string[]
}): SystemError => {
  if (value === templateExampleTaxonCode) {
    return new SystemError('validationErrors:dataImport.invalidTemplateExampleTaxonCode', { headers, value })
  }
  return new SystemError('validationErrors:dataImport.invalidTaxonCode', { headers, value })
}
