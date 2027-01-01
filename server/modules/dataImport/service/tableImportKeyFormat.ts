import type { ArenaSurvey, ArenaUuid } from '@openforis/arena-core'

import * as NodeRefData from '@core/record/nodeRefData'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null

const isUuid = (value: unknown): value is ArenaUuid => typeof value === 'string'

const formatPrimitive = (value: unknown): string | null => {
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return String(value)
  return null
}

const readTaxonCode = (taxon: unknown): string | null => {
  if (!isRecord(taxon) || !isRecord(taxon.props)) return null
  return formatPrimitive(taxon.props.code)
}

/**
 * Formats a parsed key value for an import error.
 */
export const formatTableImportKeyValue = ({
  survey,
  value,
  refData,
}: {
  survey?: ArenaSurvey
  value: unknown
  refData?: Record<string, unknown> | null
}): string => {
  if (value === null || value === undefined) return ''

  const primitive = formatPrimitive(value)
  if (primitive !== null) return primitive
  if (!isRecord(value)) return ''

  const code = formatPrimitive(value.code)
  if (code !== null) return code

  const taxonFromRefData = readTaxonCode(refData?.[NodeRefData.keys.taxon])
  if (taxonFromRefData) return taxonFromRefData

  const taxonUuid = value.taxonUuid
  if (survey && isUuid(taxonUuid)) {
    const taxon = Survey.getTaxonByUuid(taxonUuid)(survey)
    const taxonCode = readTaxonCode(taxon)
    if (taxonCode) return taxonCode
  }

  return ''
}

/**
 * Formats the table key of an import row, for example `tree_id=12`.
 */
export const formatTableImportKeyValues = ({
  survey,
  nodeDefUuid,
  valuesByDefUuid,
  refDataByDefUuid = {},
}: {
  survey: ArenaSurvey
  nodeDefUuid: ArenaUuid
  valuesByDefUuid: Record<string, unknown>
  refDataByDefUuid?: Record<string, Record<string, unknown> | null>
}): string => {
  const tableDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
  return Survey.getNodeDefKeys(tableDef)(survey)
    .map((keyDef) => {
      const keyDefUuid = NodeDef.getUuid(keyDef)
      const keyValue = formatTableImportKeyValue({
        survey,
        value: valuesByDefUuid[keyDefUuid],
        refData: refDataByDefUuid[keyDefUuid],
      })
      return `${NodeDef.getName(keyDef)}=${keyValue}`
    })
    .join(', ')
}
