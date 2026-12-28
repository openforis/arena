import type { ArenaUuid } from '@openforis/arena-core'

import {
  type PrintableExportFormat,
  type PrintableExportScope,
  PrintableExportScopes,
  type PrintOrientation,
  PrintOrientations,
} from '@common/record/printableExport'

export type { PrintableExportFormat, PrintableExportScope, PrintOrientation }
export { PrintableExportScopes, PrintOrientations }
export { PrintableExportFormats } from '@common/record/printableExport'

export type RecordPrintableExportUrlParams = {
  surveyId: number | string
  recordUuid: ArenaUuid
  lang: string
  format: PrintableExportFormat
  exportScope?: PrintableExportScope
  entityDefUuid?: ArenaUuid
  entityNodeUuid?: ArenaUuid
  orientation?: PrintOrientation
  includeQrCode?: boolean
}

export const getRecordPrintableExportUrl = ({
  surveyId,
  recordUuid,
  lang,
  format,
  exportScope = PrintableExportScopes.full,
  entityDefUuid,
  entityNodeUuid,
  orientation = PrintOrientations.portrait,
  includeQrCode = false,
}: RecordPrintableExportUrlParams): string => {
  const query = new URLSearchParams({ lang, exportScope, orientation })
  if (exportScope === PrintableExportScopes.currentPage) {
    if (entityDefUuid) query.set('entityDefUuid', entityDefUuid)
    if (entityNodeUuid) query.set('entityNodeUuid', entityNodeUuid)
  }
  if (includeQrCode) {
    query.set('includeQrCode', 'true')
  }
  return `/api/survey/${surveyId}/record/${recordUuid}/export/${format}?${query}`
}
