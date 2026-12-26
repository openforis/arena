import camelize from 'camelize'

import type { ArenaSurvey } from '@openforis/arena-core'

import * as A from '@core/arena'
import * as Survey from '../../../../../core/survey/survey'
import Table from '../table'
import TableSurvey from '../tableSurvey'

import { getSelect, GetSelectParams } from './select'

const columnSet = {
  uuid: Table.columnSetCommon.uuid,
  id: Table.columnSetCommon.id,
  recordUuid: 'record_uuid',
  parentUuid: 'parent_uuid',
  nodeDefId: 'node_def_id',
  value: 'value',
  meta: 'meta',
  dateCreated: Table.columnSetCommon.dateCreated,
  dateModified: Table.columnSetCommon.dateModified,
}

// cache of camelized column names: "camelize" is too slow when running on thousands of rows
const keyByColumnName = new Map<string, string>()

const _toKey = (columnName: string): string => {
  let key = keyByColumnName.get(columnName)
  if (key === undefined) {
    key = A.camelize(columnName)
    keyByColumnName.set(columnName, key)
  }
  return key
}

// reference data (category item or taxon) is built in the query with snake case keys
const refDataColumnName = 'ref_data'

export default class TableNode extends TableSurvey {
  static readonly columnSet = columnSet

  /**
   * Transforms a node row into a node in a single object: column names camelized, meta and value kept as they are
   * (value props are already camel case), reference data camelized.
   * @param node - The node row (or JSON), null if missing.
   * @returns The node.
   */
  static readonly dbTransformCallback = (node: Record<string, any> | null): Record<string, any> => {
    const result: Record<string, any> = {}
    // missing node (e.g. empty data explorer cell): empty object, as before
    if (!node) return result
    for (const [columnName, value] of Object.entries(node)) {
      result[_toKey(columnName)] = columnName === refDataColumnName ? camelize(value) : value
    }
    return result
  }

  private readonly _survey: ArenaSurvey
  getSelect: (params: GetSelectParams) => string

  constructor(survey: ArenaSurvey) {
    super(Survey.getId(survey), 'node', columnSet)
    this._survey = survey
    this.getSelect = getSelect.bind(this)
  }

  get survey(): ArenaSurvey {
    return this._survey
  }

  get columnRecordUuid(): string {
    return super.getColumn(columnSet.recordUuid)
  }

  get columnParentUuid(): string {
    return super.getColumn(columnSet.parentUuid)
  }

  get columnNodeDefId(): string {
    return super.getColumn(columnSet.nodeDefId)
  }

  // only the node def id is stored: the node def uuid comes from node_def
  get columnNodeDefUuidSelect(): string {
    return `(SELECT nd_u.uuid FROM ${this.schema}.node_def nd_u WHERE nd_u.id = ${this.columnNodeDefId}) AS node_def_uuid`
  }

  // condition on the node def of the nodes, given its uuid
  getNodeDefUuidCondition(nodeDefUuidSql: string): string {
    return `${this.columnNodeDefId} = (SELECT nd_c.id FROM ${this.schema}.node_def nd_c WHERE nd_c.uuid = ${nodeDefUuidSql})`
  }

  get columnValue(): string {
    return super.getColumn(columnSet.value)
  }

  get columnMeta(): string {
    return super.getColumn(columnSet.meta)
  }
}
