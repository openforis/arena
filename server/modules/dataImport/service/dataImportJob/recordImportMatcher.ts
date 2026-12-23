import {
  type ArenaAnyNodeDef,
  type ArenaRecord,
  type ArenaRecordNode,
  type ArenaSurvey,
  ArenaUuid,
  Dates,
  Objects,
  Records,
  Surveys,
} from '@openforis/arena-core'

import { ConflictResolutionStrategy } from '@common/dataImport'
import { RecordImportAction, RecordImportActionType } from '@common/dataImport/recordImportAction'
import * as Node from '@core/record/node'
import { NodeValueFormatter } from '@core/record/nodeValueFormatter'
import { NodeValues } from '@core/record/nodeValues'
import * as Record from '@core/record/record'
import { RecordSummary } from '@core/record/recordSummary'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as Taxon from '@core/survey/taxon'
import SystemError from '@core/systemError'
import { CategoryItemProviderDefault } from '@server/modules/category/manager/categoryItemProviderDefault'
import { TaxonProviderDefault } from '@server/modules/taxonomy/manager/taxonProviderDefault'

// record summary, with the root key values in its keys object (see RecordSummary.getKeyValueFromKeysObj)
type RecordSummaryItem = ArenaRecord & { [keyProp: string]: unknown }

const formatKeyValue = async ({
  survey,
  cycle,
  keyDef,
  value,
}: {
  survey: ArenaSurvey
  cycle: string
  keyDef: ArenaAnyNodeDef
  value: unknown
}): Promise<string | null> => {
  // items of big categories and taxa of big taxonomies are not in the survey ref data
  if (NodeDef.isTaxon(keyDef) && value) {
    const taxonUuid = value[Node.valuePropsTaxon.taxonUuid]
    const taxon = taxonUuid ? await TaxonProviderDefault.getOrFetchTaxon({ survey, nodeDef: keyDef, taxonUuid }) : null
    if (taxon) return Taxon.getCode(taxon)
  }
  const itemUuid = NodeDef.isCode(keyDef) && value ? NodeValues.getValueItemUuid(value) : null
  const categoryItem = itemUuid
    ? await CategoryItemProviderDefault.getOrFetchItem({ survey, nodeDef: keyDef, itemUuid })
    : null
  // only the ref data of the node is used by the formatter
  const node = categoryItem ? ({ refData: { categoryItem } } as unknown as ArenaRecordNode) : null
  return NodeValueFormatter.format({ survey, cycle, nodeDef: keyDef, node, value })
}

/**
 * Returns the formatted values of the root entity key attributes of a record, keyed by node def uuid,
 * so consumers don't need to rely on key def ordering.
 */
export const getRecordFormattedKeyValuesByDefUuid = async ({
  survey,
  record,
}: {
  survey: ArenaSurvey
  record: ArenaRecord
}): Promise<{ [nodeDefUuid: ArenaUuid]: string | null }> => {
  const rootDef = Surveys.getNodeDefRoot({ survey })
  const recordRootEntity = Records.getRoot(record)
  const recordKeyValuesByDefUuid = Records.getEntityKeyValuesByDefUuid(survey, recordRootEntity)(record)
  const keyDefs = Surveys.getNodeDefKeys({ survey, nodeDef: rootDef })
  const cycle = Record.getCycle(record)
  const keyValuesFormatted: { [nodeDefUuid: ArenaUuid]: string | null } = {}
  for (const keyDef of keyDefs) {
    const nodeDefUuid = NodeDef.getUuid(keyDef)
    const value = recordKeyValuesByDefUuid[nodeDefUuid]
    keyValuesFormatted[nodeDefUuid] = await formatKeyValue({ survey, cycle, keyDef, value }) // NOSONAR
  }
  return keyValuesFormatted
}

/**
 * Same as getRecordFormattedKeyValuesByDefUuid, but returns the values as an array, in node def key order.
 */
export const getRecordFormattedKeyValues = async ({
  survey,
  record,
}: {
  survey: ArenaSurvey
  record: ArenaRecord
}): Promise<(string | null)[]> => Object.values(await getRecordFormattedKeyValuesByDefUuid({ survey, record }))

// every imported record is compared with all the existing ones: their key values are formatted only once
const formattedKeyValuesBySummary = new WeakMap<RecordSummaryItem, unknown[]>()

const getSummaryFormattedKeyValues = ({
  survey,
  keyDefs,
  recordSummary,
}: {
  survey: ArenaSurvey
  keyDefs: ArenaAnyNodeDef[]
  recordSummary: RecordSummaryItem
}): unknown[] => {
  let keyValues = formattedKeyValuesBySummary.get(recordSummary)
  if (!keyValues) {
    // formatted like the record key values: the summary values are JSON values (e.g. numbers)
    keyValues = keyDefs.map((keyDef) =>
      NodeValueFormatter.format({
        survey,
        nodeDef: keyDef,
        value: RecordSummary.getKeyValueFromKeysObj(keyDef)(recordSummary),
      })
    )
    formattedKeyValuesBySummary.set(recordSummary, keyValues)
  }
  return keyValues
}

const findExistingRecordSummaryWithSameKeys = async ({
  survey,
  record,
  existingRecordsSummary,
}: {
  survey: ArenaSurvey
  record: ArenaRecord
  existingRecordsSummary: RecordSummaryItem[]
}): Promise<RecordSummaryItem | undefined> => {
  const rootDef = Surveys.getNodeDefRoot({ survey })
  const keyDefs = Surveys.getNodeDefKeys({ survey, nodeDef: rootDef })
  const recordKeyValues = await getRecordFormattedKeyValues({ survey, record })
  return existingRecordsSummary.find((recordSummary) =>
    Objects.isEqual(recordKeyValues, getSummaryFormattedKeyValues({ survey, keyDefs, recordSummary }))
  )
}

/**
 * Finds the existing record (summary) matching the given imported record: first by uuid,
 * then (only when the conflict resolution strategy is "merge") by key attribute values.
 */
export const findExistingRecordSummary = async ({
  survey,
  record,
  existingRecordsSummary,
  conflictResolutionStrategy,
}: {
  survey: ArenaSurvey
  record: ArenaRecord
  existingRecordsSummary: RecordSummaryItem[]
  conflictResolutionStrategy: string
}): Promise<RecordSummaryItem | null | undefined> => {
  const recordUuid = Record.getUuid(record)
  const existingRecordWithSameUuid = existingRecordsSummary.find(
    (recordSummary) => Record.getUuid(recordSummary) === recordUuid
  )
  if (existingRecordWithSameUuid) {
    return existingRecordWithSameUuid
  }
  if (ConflictResolutionStrategy.merge === conflictResolutionStrategy) {
    return findExistingRecordSummaryWithSameKeys({ survey, record, existingRecordsSummary })
  }
  return null
}

/**
 * Determines what action will be taken for the given imported record, given a possible existing match
 * and the chosen conflict resolution strategy. This mirrors exactly the branching logic used to actually
 * perform the import, so that a generated preview/summary can never disagree with the real import.
 * Throws an error if the record would be merged into a different record with the same keys
 * and the survey security settings do not allow it.
 */
export const determineRecordAction = async ({
  survey,
  record,
  existingRecordSummary,
  conflictResolutionStrategy,
}: {
  survey: ArenaSurvey
  record: ArenaRecord
  existingRecordSummary: RecordSummaryItem | null | undefined
  conflictResolutionStrategy: string
}): Promise<{ action: RecordImportActionType; existingRecordUuid: ArenaUuid | null }> => {
  if (!existingRecordSummary) {
    return { action: RecordImportAction.insert, existingRecordUuid: null }
  }

  const existingRecordUuid = Record.getUuid(existingRecordSummary)

  if (conflictResolutionStrategy === ConflictResolutionStrategy.skipExisting) {
    return { action: RecordImportAction.skip, existingRecordUuid }
  }

  if (conflictResolutionStrategy === ConflictResolutionStrategy.overwriteIfUpdated) {
    const willUpdate = Dates.isAfter(Record.getDateModified(record), Record.getDateModified(existingRecordSummary))
    return { action: willUpdate ? RecordImportAction.overwrite : RecordImportAction.skip, existingRecordUuid }
  }

  if (conflictResolutionStrategy === ConflictResolutionStrategy.merge) {
    if (
      existingRecordUuid !== Record.getUuid(record) &&
      !Surveys.isRecordsMergeWithSameKeysAllowed(Survey.getSurveyInfo(survey))
    ) {
      const recordKeyValues = await getRecordFormattedKeyValues({ survey, record })
      throw new SystemError('dataImport.recordMergeWithSameKeysNotAllowed', { recordKeyValues })
    }
    // applies both to a same-uuid record diverged on two clients, and to a different-uuid record matched by keys
    return { action: RecordImportAction.merge, existingRecordUuid }
  }

  return { action: RecordImportAction.skip, existingRecordUuid }
}
