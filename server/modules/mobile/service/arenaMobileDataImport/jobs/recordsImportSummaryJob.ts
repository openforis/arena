import type { ArenaUuid } from '@openforis/arena-core'

import * as Record from '@core/record/record'
import SystemError from '@core/systemError'
import Job, { type JobParams } from '@server/job/job'
import * as ArenaSurveyFileZip from '@server/modules/arenaImport/service/arenaImport/model/arenaSurveyFileZip'
import {
  determineRecordAction,
  findExistingRecordSummary,
  getRecordFormattedKeyValuesByDefUuid,
} from '@server/modules/dataImport/service/dataImportJob/recordImportMatcher'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import type { ArenaMobileDataImportJobContext } from '../arenaMobileDataImportJobContext'

/**
 * Reads every record contained in an Arena format zip and, for each one, determines whether it's new,
 * or matches an existing record, and what action would be taken on it (insert/overwrite/merge/skip),
 * without persisting anything. Used to generate an import preview/summary.
 */
export default class RecordsImportSummaryJob extends Job<ArenaMobileDataImportJobContext> {
  static readonly type = 'RecordsImportSummaryJob'

  items: {
    recordUuid: ArenaUuid
    cycle: string
    keyValues: { [nodeDefUuid: ArenaUuid]: string | null }
    existingRecordUuid: ArenaUuid | null
    action: string
    dateModified: Date | null
    existingDateModified: Date | null
  }[]

  constructor(params?: Partial<JobParams>) {
    super(RecordsImportSummaryJob.type, params)
    this.items = []
  }

  async onStart() {
    await super.onStart()
    const { tx } = this
    const { context } = this
    const { surveyId } = context
    const recordsSummary = await RecordManager.fetchRecordsSummaryBySurveyId(
      {
        surveyId,
        offset: 0,
        limit: null,
      },
      tx
    )
    this.setContext({ existingRecordsSummary: recordsSummary.list })
  }

  async execute() {
    await super.execute()

    const { context } = this
    const { arenaSurveyFileZip, survey, existingRecordsSummary, conflictResolutionStrategy } = context

    const recordSummaries = await ArenaSurveyFileZip.getRecords(arenaSurveyFileZip)
    this.total = recordSummaries.length

    if (this.total === 0) {
      throw new SystemError('dataImport.noRecordsFound')
    }

    for (const recordSummary of recordSummaries) {
      if (this.isCancelRequestedOrNotRunning()) return

      const recordUuid = Record.getUuid(recordSummary)
      const record = await ArenaSurveyFileZip.getRecord(arenaSurveyFileZip, recordUuid) // NOSONAR

      const existingRecordSummary = /* NOSONAR */ await findExistingRecordSummary({
        survey,
        record,
        existingRecordsSummary,
        conflictResolutionStrategy,
      })
      const { action } = /* NOSONAR */ await determineRecordAction({
        survey,
        record,
        existingRecordSummary,
        conflictResolutionStrategy,
      })
      const keyValues = await getRecordFormattedKeyValuesByDefUuid({ survey, record }) // NOSONAR

      this.items.push({
        recordUuid,
        cycle: Record.getCycle(record),
        keyValues,
        existingRecordUuid: existingRecordSummary ? Record.getUuid(existingRecordSummary) : null,
        action,
        dateModified: Record.getDateModified(record),
        existingDateModified: existingRecordSummary ? Record.getDateModified(existingRecordSummary) : null,
      })

      this.incrementProcessedItems()
    }
  }

  generateResult(): Promise<{ [key: string]: unknown }> {
    return Promise.resolve({ items: this.items })
  }
}
