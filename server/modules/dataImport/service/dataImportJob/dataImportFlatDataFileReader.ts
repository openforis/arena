import type { Readable } from 'node:stream'

import { type ArenaAnyNodeDef, type ArenaSurvey, ArenaUuid, FlatDataExportModel, Objects } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import {
  type CategoryItemProvider,
  parseNodeValueProps,
  type TaxonProvider,
  VALUE_PROP_DEFAULT,
} from '@core/record/nodeValueParser'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import SystemError from '@core/systemError'
import * as FlatDataReader from '@server/utils/file/flatDataReader'

import { omitAncestorKeyColumns } from '../tableImportTemplateColumns'

const checkAllHeadersAreValid =
  ({ possibleHeaders }: { possibleHeaders: string[] }) =>
  (headers) => {
    const invalidHeaders = headers.filter((header) => !possibleHeaders.includes(header))
    if (invalidHeaders.length > 0) {
      throw new SystemError('validationErrors:dataImport.invalidHeaders', { invalidHeaders: invalidHeaders.join(', ') })
    }
  }

// value props required for key attributes; other columns of the same attribute are optional
// (coordinate additional fields, taxon scientific and vernacular names used only for unlisted taxa)
const requiredValuePropsByNodeDefType = {
  [NodeDef.nodeDefType.coordinate]: [
    Node.valuePropsCoordinate.x,
    Node.valuePropsCoordinate.y,
    Node.valuePropsCoordinate.srs,
  ],
  [NodeDef.nodeDefType.taxon]: [Node.valuePropsTaxon.code],
}

type ImportColumn = {
  key?: boolean
  nodeDef?: ArenaAnyNodeDef
  valueProp?: string
  header: string
}

const isRequiredColumn = (column: ImportColumn) => {
  const { key, nodeDef, valueProp } = column
  if (!nodeDef) return false
  if (!key) return false
  const requiredValueProps = requiredValuePropsByNodeDefType[NodeDef.getType(nodeDef)]
  return !requiredValueProps || requiredValueProps.includes(valueProp)
}

const checkRequiredHeadersNotMissing =
  ({ columns }: { columns: ImportColumn[] }) =>
  (headers) => {
    const requiredHeaders = columns.filter(isRequiredColumn).map((col) => col.header)
    const missingRequiredHeaders = requiredHeaders.filter((header) => !headers.includes(header))
    if (missingRequiredHeaders.length > 0) {
      throw new SystemError('validationErrors:dataImport.missingRequiredHeaders', { missingRequiredHeaders })
    }
  }

const _validateHeaders =
  ({
    columns,
    possibleHeaders,
  }: {
    columns: ImportColumn[]
    possibleHeaders: string[]
  }) =>
  (headers) => {
    checkAllHeadersAreValid({ possibleHeaders })(headers)
    checkRequiredHeadersNotMissing({ columns })(headers)
  }

/**
 * Creates a reader that transforms every row extracting a node value for each column associated to a node definition.
 * @param {!object} params - The parameters object.
 * @param {!string} [params.stream] - File stream to be read.
 * @param {!string} [params.fileFormat] - Format of the input file (csv or xlsx).
 * @param {!object} [params.categoryItemProvider] - The category item provider module.
 * @param {!object} [params.taxonProvider] - The taxon provider module.
 * @param {!string} [params.nodeDefUuid] - The UUID of the node definition where data will be imported.
 * @param {!Function} [params.onRowItem] - Function invoked when a row is read.
 * @param {boolean} [params.includeAnalysis] - Whether to include analysis attributes or not.
 * @param {boolean} [params.validateHeaders] - Whether to validate input file headers or not.
 * @param {boolean} [params.includeFiles] - Whether to include file attributes or not.
 * @param {Function} [params.onTotalChange] - Function invoked when total number of rows is calculated.
 * @returns {{start: function(): Promise<*>, cancel: function(): void}} - Object with start and cancel functions to control the reader.
 */
const createReaderFromStream = ({
  stream,
  fileFormat,
  survey,
  categoryItemProvider,
  taxonProvider,
  cycle,
  nodeDefUuid,
  onRowItem,
  onTotalChange,
  includeAnalysis = false,
  validateHeaders = true,
  includeFiles = false,
  omitAncestorKeys = false,
}: {
  stream: Readable
  fileFormat: string
  survey: ArenaSurvey
  categoryItemProvider: CategoryItemProvider
  taxonProvider?: TaxonProvider
  cycle: string
  nodeDefUuid: ArenaUuid
  onRowItem: (item: {
    row: { [header: string]: unknown }
    valuesByDefUuid: { [nodeDefUuid: ArenaUuid]: unknown }
    refDataByDefUuid: { [nodeDefUuid: ArenaUuid]: unknown }
    errors: unknown[]
    hasInvalidKeys: boolean
  }) => Promise<void> | void
  onTotalChange?: (total: number) => void
  includeAnalysis?: boolean
  validateHeaders?: boolean
  includeFiles?: boolean
  omitAncestorKeys?: boolean
}) => {
  const nodeDefContext = Survey.getNodeDefByUuid(nodeDefUuid)(survey)

  const csvDataExportModel = new FlatDataExportModel({
    survey,
    cycle,
    nodeDefContext,
    options: {
      includeCategoryItemsLabels: false,
      includeFiles,
      includeAnalysis,
    },
  })

  const columns = omitAncestorKeys
    ? omitAncestorKeyColumns({ survey, nodeDefUuid, columns: csvDataExportModel.columns })
    : csvDataExportModel.columns
  const possibleHeaders = columns.map((column) => column.header)

  return FlatDataReader.createReaderFromStream({
    stream,
    fileFormat,
    onHeaders: (headers) => {
      if (validateHeaders) {
        _validateHeaders({ columns, possibleHeaders })(headers)
      }
    },
    onRow: async (row) => {
      // combine several columns into single values for every attribute definition
      const valuesByDefUuidTemp: Record<string, Record<string, any>> = {}
      // kept apart from the values: removing them from the values later would need a delete
      const headersByDefUuid: Record<ArenaUuid, string[]> = {}
      for (const column of columns) {
        const { header, nodeDef, valueProp = VALUE_PROP_DEFAULT } = column
        if (!nodeDef) continue

        if (!Object.hasOwn(row, header)) continue

        const cellValue = row[header]
        if (Objects.isEmpty(cellValue)) continue

        const nodeDefUuid = NodeDef.getUuid(nodeDef)
        const valueTemp = valuesByDefUuidTemp[nodeDefUuid] ?? {}
        let valueHeaders = headersByDefUuid[nodeDefUuid]
        if (!valueHeaders) {
          valueHeaders = []
          headersByDefUuid[nodeDefUuid] = valueHeaders
        }
        valueHeaders.push(header)
        valueTemp[valueProp] = cellValue
        valuesByDefUuidTemp[nodeDefUuid] = valueTemp
      }

      // prepare attribute values
      const errors = []
      let hasInvalidKeys = false
      const valuesByDefUuid = {}
      const refDataByDefUuid = {}
      for (const [nodeDefUuid, valueTemp] of Object.entries(valuesByDefUuidTemp)) {
        const headers = headersByDefUuid[nodeDefUuid]
        const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
        try {
          const { value: nodeValue, refData } = Objects.isEmpty(valueTemp)
            ? { value: null, refData: null }
            : /* NOSONAR: the providers may query the import transaction, one at a time */ await parseNodeValueProps({
                survey,
                nodeDef,
                valueProps: valueTemp,
                headers,
                categoryItemProvider,
                taxonProvider,
              })
          valuesByDefUuid[nodeDefUuid] = nodeValue
          refDataByDefUuid[nodeDefUuid] = refData
        } catch (error) {
          errors.push(error)
          hasInvalidKeys ||= NodeDef.isKey(nodeDef)
        }
      }
      await onRowItem({ row, valuesByDefUuid, refDataByDefUuid, errors, hasInvalidKeys })
    },
    onTotalChange,
  })
}

export const DataImportFlatDataFileReader = {
  createReaderFromStream,
}
