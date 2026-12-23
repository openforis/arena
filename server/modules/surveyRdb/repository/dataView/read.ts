import camelize from 'camelize'

import {
  ArenaAnyNodeDef,
  type ArenaRecord,
  type ArenaRecordNode,
  type ArenaSurvey,
  ArenaUuid,
  Objects,
} from '@openforis/arena-core'

import { TableDataNodeDefColUtils } from '@common/model/db/tables/dataNodeDef/colUtils'
import * as A from '@core/arena'
import { quote } from '@core/stringUtils'
import type { DbClient } from '@server/db/db'
import * as NodeRepository from '@server/modules/record/repository/nodeRepository'
import type { UserGroupAccessFilters } from '@server/modules/surveyRdb/repository/dataView/userGroupAccessCondition'
import {
  ColumnNodeDef,
  Schemata,
  TableDataNodeDef,
  TableNode,
  TableRecord,
  ViewDataNodeDef,
} from '../../../../../common/model/db'
import SqlSelectBuilder from '../../../../../common/model/db/sql/sqlSelectBuilder'
import { Query, Sort } from '../../../../../common/model/query'
import * as NodeDefTable from '../../../../../common/surveyRdb/nodeDefTable'
import * as SchemaRdb from '../../../../../common/surveyRdb/schemaRdb'
import * as Expression from '../../../../../core/expressionParser/expression'
import * as Record from '../../../../../core/record/record'
import * as NodeDef from '../../../../../core/survey/nodeDef'
import * as Survey from '../../../../../core/survey/survey'
import { db } from '../../../../db/db'
import * as DbUtils from '../../../../db/dbUtils'

import { getUserGroupAccessCondition } from './userGroupAccessCondition'

const _getAncestorMultipleEntityUuidColumnName = (viewDataNodeDef: ViewDataNodeDef, nodeDef: ArenaAnyNodeDef) => {
  const { survey } = viewDataNodeDef
  const ancestorMultipleEntityDef = Survey.getNodeDefAncestorMultipleEntity(nodeDef)(survey)
  return ColumnNodeDef.getColumnName(ancestorMultipleEntityDef)
}

/**
 * Determines the Postgres TO_CHAR format to use to format a time column value.
 * @param {object} nodeDefCol - The time node definition column.
 * @returns {string} The TO_CHAR format, including seconds if the node definition includes them.
 */
export const getTimeColumnToCharFormat = (nodeDefCol: ArenaAnyNodeDef) =>
  NodeDef.isSecondsIncluded(nodeDefCol) ? 'HH24:MI:SS' : 'HH24:MI'

// params of the transformation of the columns of a node def in the data view select
type ColumnTransformParams = {
  streamMode: boolean
  viewAlias: string
  nodeDefCol: ArenaAnyNodeDef
  nameFull: string
  namesFull: string[]
  names: string[]
  alias: string
}

const columnTransformByNodeDefType: Record<string, (params: ColumnTransformParams) => string[]> = {
  [NodeDef.nodeDefType.boolean]: ({ streamMode, nameFull, namesFull, alias }) => {
    if (!streamMode) {
      // boolean value, not text
      return [`${nameFull}::boolean AS ${DbUtils.asName(alias)}`]
    }
    // transform not applied
    return namesFull
  },
  [NodeDef.nodeDefType.coordinate]: ({ viewAlias, names, nameFull, alias, streamMode }) => {
    const result = names
      .filter((colName) => colName !== alias || !streamMode) // include default column only when not in reading stream mode (e.g. in data explorer)
      .map((colName) => {
        if (colName === alias) {
          // not in stream mode: read default column as a geometry point string
          return DbUtils.geometryPointColumnAsText({ qualifiedColName: nameFull, alias: DbUtils.asName(alias) })
        }
        return `${DbUtils.asName(viewAlias)}.${DbUtils.asName(colName)} AS ${DbUtils.asName(colName)}`
      })
    return result
  },
  [NodeDef.nodeDefType.date]: ({ nameFull, alias }) => [
    `TO_CHAR(${nameFull}, 'YYYY-MM-DD') AS ${DbUtils.asName(alias)}`,
  ],
  [NodeDef.nodeDefType.time]: ({ nodeDefCol, nameFull, alias }) => [
    `TO_CHAR(${nameFull}, '${getTimeColumnToCharFormat(nodeDefCol)}') AS ${DbUtils.asName(alias)}`,
  ],
}

const _selectFieldsByNodeDefType =
  ({ viewDataNodeDef, streamMode }) =>
  (nodeDefCol) => {
    const columnNodeDef = new ColumnNodeDef(viewDataNodeDef, nodeDefCol)
    const {
      name: alias, // use column name as alias for easier mapping of transformed columns (e.g. coordinate) and default column in stream mode
      names,
      nameFull,
      namesFull,
    } = columnNodeDef

    const columnTransform = columnTransformByNodeDefType[NodeDef.getType(nodeDefCol)]
    if (columnTransform) {
      return columnTransform({
        streamMode,
        viewAlias: viewDataNodeDef.alias,
        nodeDefCol,
        nameFull,
        namesFull,
        names,
        alias,
      })
    }
    return namesFull
  }

const _prepareSelectFields = ({
  queryBuilder,
  viewDataNodeDef,
  columnNodeDefs,
  nodeDefCols,
  editMode,
  streamMode,
  includeFileAttributeDefs = true,
  includeDateCreated = false,
}: {
  queryBuilder: SqlSelectBuilder
  viewDataNodeDef: ViewDataNodeDef
  columnNodeDefs: boolean
  nodeDefCols: ArenaAnyNodeDef[]
  editMode: boolean
  streamMode: boolean
  includeFileAttributeDefs?: boolean
  includeDateCreated?: boolean
}) => {
  const alwaysIncludedFields = [
    viewDataNodeDef.columnRecordUuid,
    viewDataNodeDef.columnRecordOwnerUuid,
    `${viewDataNodeDef.columnRecordCycle}::integer + 1 AS ${ViewDataNodeDef.columnSet.recordCycle}`,
  ]
  if (columnNodeDefs) {
    queryBuilder.select(
      ...alwaysIncludedFields,
      ...viewDataNodeDef.columnNodeDefs
        .filter((columnNodeDef) => includeFileAttributeDefs || !NodeDef.isFile(columnNodeDef.nodeDef))
        .flatMap((columnNodeDef) => _selectFieldsByNodeDefType({ viewDataNodeDef, streamMode })(columnNodeDef.nodeDef))
    )
  } else if (A.isEmpty(nodeDefCols)) {
    queryBuilder.select('*')
  } else {
    queryBuilder.select(
      ...alwaysIncludedFields,
      viewDataNodeDef.columnUuid,
      // selected node def columns
      ...nodeDefCols.flatMap(_selectFieldsByNodeDefType({ viewDataNodeDef, streamMode })),
      // Add ancestor uuid columns
      ...viewDataNodeDef.columnUuids
    )
    if (includeDateCreated) {
      queryBuilder.select(viewDataNodeDef.columnDateCreated)
    }
    if (editMode) {
      const tableRecord = new TableRecord(viewDataNodeDef.surveyId)
      queryBuilder.select(
        // Node (every node is transformed into json in a column named with the nodeDefUuid)
        ...nodeDefCols.map((nodeDefCol, idx) => `row_to_json(n${idx + 1}.*) AS "${NodeDef.getUuid(nodeDefCol)}"`),
        // Record table fields
        `row_to_json(${tableRecord.getColumn('*')}) AS record`
      )
    }
  }
}

const _prepareFromClause = ({
  queryBuilder,
  viewDataNodeDef,
  nodeDefCols,
  editMode,
}: {
  queryBuilder: SqlSelectBuilder
  viewDataNodeDef: ViewDataNodeDef
  nodeDefCols: ArenaAnyNodeDef[]
  editMode: boolean
}) => {
  queryBuilder.from(viewDataNodeDef.nameAliased)
  if (editMode) {
    const { survey, surveyId } = viewDataNodeDef
    const tableRecord = new TableRecord(surveyId)
    queryBuilder.from(
      // Node table; one join per column def
      ...nodeDefCols.map((nodeDefCol, idx) => {
        const ancestorMultipleEntityUuidColumnName = _getAncestorMultipleEntityUuidColumnName(
          viewDataNodeDef,
          nodeDefCol
        )
        const nodeDefUuid = NodeDef.getUuid(nodeDefCol)
        const tableNode = new TableNode(survey)
        tableNode.alias = `n${idx + 1}`

        return `LEFT JOIN LATERAL ( 
          ${tableNode.getSelect({
            parentUuid: `${viewDataNodeDef.alias}.${ancestorMultipleEntityUuidColumnName}`,
            nodeDefUuid,
          })}
        ) AS ${tableNode.alias} ON TRUE`
      }),
      // Record table
      `LEFT JOIN ${tableRecord.nameAliased} 
        ON ${tableRecord.columnUuid} = ${viewDataNodeDef.columnRecordUuid}
      `
    )
  }
}

const _dbTransformCallbackSelect = ({ viewDataNodeDef, nodeDefCols, editMode }) => {
  if (!editMode) {
    return (row) => row
  }
  // computed once for all the rows
  const nodeColumns = nodeDefCols.map((nodeDefCol) => ({
    nodeDefColUuid: NodeDef.getUuid(nodeDefCol),
    parentColumnName: _getAncestorMultipleEntityUuidColumnName(viewDataNodeDef, nodeDefCol),
  }))
  const nodeDefColUuids = new Set(nodeColumns.map(({ nodeDefColUuid }) => nodeDefColUuid))
  const recordTransformCallback = TableRecord.transformCallback(viewDataNodeDef.surveyId)
  const parentColumnName = _getAncestorMultipleEntityUuidColumnName(viewDataNodeDef, viewDataNodeDef.nodeDef)

  return (row) => {
    // a new object without the node columns, instead of a copy of the row and "delete" (V8 dictionary mode)
    const rowUpdated: Record<string, any> = {}
    for (const [columnName, value] of Object.entries(row)) {
      if (!nodeDefColUuids.has(columnName)) {
        rowUpdated[columnName] = value
      }
    }
    // Node columns (one column for each selected node def)
    rowUpdated.cols = {}
    for (const { nodeDefColUuid, parentColumnName: nodeParentColumnName } of nodeColumns) {
      rowUpdated.cols[nodeDefColUuid] = {
        node: TableNode.dbTransformCallback(row[nodeDefColUuid]),
        parentUuid: row[nodeParentColumnName],
      }
    }
    // Record column
    rowUpdated.record = recordTransformCallback(row.record)
    // Parent node uuid column
    rowUpdated.parentUuid = row[parentColumnName]

    return rowUpdated
  }
}

/**
 * Adds the conditions filtering the records (cycle, record UUIDs, steps, owner and user group) to the query.
 * The record filters are applied also without a cycle (e.g. when exporting the data of all cycles).
 * @param {!object} params - The parameters.
 * @param {!ViewDataNodeDef} params.viewDataNodeDef - The queried data view.
 * @param {string} [params.cycle] - The survey cycle (all cycles if not specified).
 * @param {!object} params.query - The Query object (with the record UUID filters).
 * @param {Array} [params.recordSteps] - The record steps (all steps if empty).
 * @param {string} [params.recordOwnerUuid] - The record owner UUID (all owners if empty).
 * @param {object} [params.userGroupAccessFilters] - The user group access filters (see SurveyManager.fetchUserGroupAccessFilters).
 */
const _prepareRecordsWhereConditions = ({
  queryBuilder,
  viewDataNodeDef,
  cycle,
  query,
  recordSteps,
  recordOwnerUuid,
  userGroupAccessFilters,
}: {
  queryBuilder: SqlSelectBuilder
  viewDataNodeDef: ViewDataNodeDef
  cycle: string
  query: Query.QueryItem
  recordSteps: string[]
  recordOwnerUuid: ArenaUuid
  userGroupAccessFilters: UserGroupAccessFilters
}) => {
  if (!A.isNil(cycle)) {
    queryBuilder.where(`${viewDataNodeDef.columnRecordCycle} = $/cycle/`)
    queryBuilder.addParams({ cycle })
  }
  const recordUuid = Query.getFilterRecordUuid(query)
  if (recordUuid) {
    queryBuilder.where(`${viewDataNodeDef.columnRecordUuid} = $/recordUuid/`)
    queryBuilder.addParams({ recordUuid })
  }
  const recordUuids = Query.getFilterRecordUuids(query)
  if (recordUuids?.length > 0) {
    queryBuilder.where(`${viewDataNodeDef.columnRecordUuid} IN ($/recordUuids:csv/)`)
    queryBuilder.addParams({ recordUuids })
  }
  if (!Objects.isEmpty(recordSteps)) {
    queryBuilder.where(`${viewDataNodeDef.columnRecordStep} IN ($/recordSteps:csv/)`)
    queryBuilder.addParams({ recordSteps })
  }
  if (!Objects.isEmpty(recordOwnerUuid)) {
    queryBuilder.where(`${viewDataNodeDef.columnRecordOwnerUuid} = $/recordOwnerUuid/`)
    queryBuilder.addParams({ recordOwnerUuid })
  }
  const userGroupAccessCondition = getUserGroupAccessCondition({
    survey: viewDataNodeDef.survey,
    accessFilters: userGroupAccessFilters,
    recordUuidColumn: viewDataNodeDef.columnRecordUuid,
  })
  if (userGroupAccessCondition) {
    queryBuilder.where(userGroupAccessCondition.clause)
    queryBuilder.addParams(userGroupAccessCondition.params)
  }
}

// values farther than this many interquartile ranges from the quartiles are outliers (Tukey's fences)
const outlierIqrFactor = 1.5

const _isNumericNodeDef = (nodeDef: ArenaAnyNodeDef) => NodeDef.isDecimal(nodeDef) || NodeDef.isInteger(nodeDef)

const _getSampleNumericColumns = ({
  viewDataNodeDef,
  nodeDefCols,
}: {
  viewDataNodeDef: ViewDataNodeDef
  nodeDefCols: ArenaAnyNodeDef[]
}) =>
  nodeDefCols
    .filter(_isNumericNodeDef)
    // same X and Y axes used by the scatter chart: first 2 numeric attributes
    .slice(0, 2)
    .map((nodeDefCol) => {
      const { name } = new ColumnNodeDef(viewDataNodeDef, nodeDefCol)
      return `sample_base.${DbUtils.asName(name)}::double precision`
    })

const _getSampleOutlierExpressions = ({ values }: { values: string[] }) => {
  const conditions = []
  const scores = []
  for (const [idx, value] of values.entries()) {
    const q1 = `q1_${idx}`
    const q3 = `q3_${idx}`
    const iqr = `(${q3} - ${q1})`
    conditions.push(
      `${value} < ${q1} - ${outlierIqrFactor} * ${iqr}`,
      `${value} > ${q3} + ${outlierIqrFactor} * ${iqr}`
    )
    // distance from the nearest quartile, in interquartile ranges
    scores.push(`GREATEST(${q1} - ${value}, ${value} - ${q3}) / NULLIF(${iqr}, 0)`)
  }
  return {
    condition: `COALESCE(${conditions.join(' OR ')}, FALSE)`,
    score: `COALESCE(GREATEST(${scores.join(', ')}), 0)`,
  }
}

/**
 * Wraps the specified select into a query returning a random sample of rows (up to the limit), always including
 * (first, most extreme first) the outliers of the first 2 numeric attributes, so they can be spotted in the scatter chart.
 * Outliers are values outside the Tukey's fences of X, Y or of the residuals of the X/Y linear regression
 * (points far from the trend line, even if X and Y are in range).
 * @param {!object} params - The parameters.
 * @param {!string} params.baseSelect - The select query (without sort, offset and limit) to sample.
 * @param {!ViewDataNodeDef} params.viewDataNodeDef - The data view of the queried entity.
 * @param {!Array} params.nodeDefCols - The selected attribute definitions.
 * @returns {string} - The sampling select query (it uses the "limit" parameter), flagging the outlier rows.
 */
const _createSampleWithOutliersSelect = ({
  baseSelect,
  viewDataNodeDef,
  nodeDefCols,
}: {
  baseSelect: string
  viewDataNodeDef: ViewDataNodeDef
  nodeDefCols: ArenaAnyNodeDef[]
}) => {
  const columns = _getSampleNumericColumns({ viewDataNodeDef, nodeDefCols })
  if (columns.length === 0) {
    return `SELECT * FROM (${baseSelect}) AS sample_base ORDER BY random() LIMIT $/limit/`
  }
  const values = [...columns]
  const ctes = [`sample_base AS (${baseSelect})`]
  const joins = ['sample_base']
  if (columns.length === 2) {
    const [x, y] = columns
    ctes.push(
      `sample_regr AS (SELECT regr_slope(${y}, ${x}) AS slope, regr_intercept(${y}, ${x}) AS intercept FROM sample_base)`
    )
    joins.push('sample_regr')
    values.push(`(${y} - (intercept + slope * ${x}))`)
  }
  const statsFields = values.flatMap((value, idx) => [
    `percentile_cont(0.25) WITHIN GROUP (ORDER BY ${value}) AS q1_${idx}`,
    `percentile_cont(0.75) WITHIN GROUP (ORDER BY ${value}) AS q3_${idx}`,
  ])
  ctes.push(`sample_stats AS (SELECT ${statsFields.join(', ')} FROM ${joins.join(' CROSS JOIN ')})`)
  joins.push('sample_stats')

  const { condition, score } = _getSampleOutlierExpressions({ values })
  return `WITH ${ctes.join(', ')}
    SELECT sample_base.*, ${condition} AS ${DbUtils.asName(ViewDataNodeDef.columnSet.sampleOutlier)}
    FROM ${joins.join(' CROSS JOIN ')}
    ORDER BY CASE WHEN ${condition} THEN ${score} END DESC NULLS LAST, random()
    LIMIT $/limit/`
}

// params of the data view queries
export type ViewDataQueryParams = {
  survey: ArenaSurvey
  cycle: string
  query: Query.QueryItem
  columnNodeDefs?: boolean
  includeFileAttributeDefs?: boolean
  includeDateCreated?: boolean
  recordSteps?: string[] | null
  recordOwnerUuid?: ArenaUuid | null
  userGroupAccessFilters?: UserGroupAccessFilters | null
  offset?: number | null
  limit?: number | null
  randomize?: boolean
  stream?: boolean
}

const _createViewDataQuery = (params: ViewDataQueryParams) => {
  const {
    survey,
    cycle,
    query,
    columnNodeDefs,
    includeFileAttributeDefs = true,
    includeDateCreated = false,
    recordSteps,
    recordOwnerUuid = null,
    userGroupAccessFilters = null,
    offset = null,
    limit = null,
    randomize = false,
    stream = false,
  } = params

  const editMode = Query.isModeRawEdit(query)
  const nodeDef = Survey.getNodeDefByUuid(Query.getEntityDefUuid(query))(survey)
  const nodeDefCols = Survey.getNodeDefsByUuids(Query.getAttributeDefUuids(query))(survey)

  const viewDataNodeDef = new ViewDataNodeDef(survey, nodeDef)

  const queryBuilder = new SqlSelectBuilder()

  _prepareSelectFields({
    queryBuilder,
    viewDataNodeDef,
    columnNodeDefs,
    nodeDefCols,
    editMode,
    streamMode: stream,
    includeFileAttributeDefs,
    includeDateCreated,
  })

  _prepareFromClause({ queryBuilder, viewDataNodeDef, nodeDefCols, editMode })

  // WHERE clause
  _prepareRecordsWhereConditions({
    queryBuilder,
    viewDataNodeDef,
    cycle,
    query,
    recordSteps,
    recordOwnerUuid,
    userGroupAccessFilters,
  })

  const filter = Query.getFilter(query)
  const { clause: filterClause, params: filterParams } = filter ? Expression.toSql(filter) : {}
  if (!A.isNil(filterClause)) {
    queryBuilder.where(filterClause)
    queryBuilder.addParams(filterParams)
  }

  if (randomize && !A.isNil(limit)) {
    // random sampling: the requested sort and offset are ignored
    const select = _createSampleWithOutliersSelect({ baseSelect: queryBuilder.build(), viewDataNodeDef, nodeDefCols })
    return { select, selectFields: queryBuilder.selectFields, queryParams: { ...queryBuilder.params, limit } }
  }

  // SORT clause
  const sort = Query.getSort(query)
  const { clause: sortClause, params: sortParams } = Sort.toSql(sort)
  if (!A.isEmpty(sortParams)) {
    queryBuilder.orderBy(sortClause)
    queryBuilder.addParams(sortParams)
  }
  if (!A.isNil(limit)) {
    queryBuilder.limit('$/limit/')
    queryBuilder.addParams({ limit })
  }
  if (!A.isNil(offset)) {
    queryBuilder.offset('$/offset/')
    queryBuilder.addParams({ offset })
  }

  const { selectFields } = queryBuilder
  const select = queryBuilder.build()
  const queryParams = queryBuilder.params

  return { select, selectFields, queryParams }
}

/**
 * Runs a select query on a data view associated to an entity node definition.
 * @param {!object} params - The query parameters.
 * @param {!Query} [params.query] - The Query to execute.
 * @param {boolean} [params.columnNodeDefs] - Whether to select only columnNodes.
 * @param {boolean} [params.includeFileAttributeDefs] - Whether to include file attribute column node defs.
 * @param {Array} [params.recordSteps] - The record steps used to filter data. If null or empty, data in all steps will be fetched.
 * @param {string} [params.recordOwnerUuid] - The record owner UUID. If null, data from all records will be fetched, otherwise only the ones owned by the specified user.
 * @param {object} [params.userGroupAccessFilters] - The user group access filters: if specified, only the records readable by the user will be considered.
 * @param {boolean} [params.randomize] - Whether to return a random sample of rows (up to limit) always including the outliers of the first 2 numeric attributes. Ignored when no limit is specified.
 * @param {boolean} [params.stream] - Whether to fetch rows to be streamed.
 * @returns {Promise<any[]>} - An object with fetched rows and selected fields.
 */
export const fetchViewData = (params: ViewDataQueryParams, client: DbClient = db) => {
  const { survey, query, stream = false } = params

  const editMode = Query.isModeRawEdit(query)
  const nodeDef = Survey.getNodeDefByUuid(Query.getEntityDefUuid(query))(survey)
  const nodeDefCols = Survey.getNodeDefsByUuids(Query.getAttributeDefUuids(query))(survey)

  const viewDataNodeDef = new ViewDataNodeDef(survey, nodeDef)

  const { select, queryParams } = _createViewDataQuery(params)

  return stream
    ? Promise.resolve(new DbUtils.QueryStream(DbUtils.formatQuery(select, queryParams)))
    : client.map(select, queryParams, _dbTransformCallbackSelect({ viewDataNodeDef, nodeDefCols, editMode }))
}

export const countViewData = async (params: ViewDataQueryParams, client: DbClient = db) => {
  const { select, selectFields, queryParams } = _createViewDataQuery(params)
  const query = DbUtils.formatQuery(select, queryParams)
  const countQuery = `SELECT COUNT(*) AS count FROM (${query}) AS count_query`
  const countResult = await client.one(countQuery)
  return { selectFields, count: Number(countResult.count) }
}

/**
 * Counts the rows of a data table or view in the specified cycle.
 * @param {!object} params - The parameters.
 * @param {!string} params.tableName - The name of the data table or view.
 * @param {object} [params.filter] - The filter expression.
 * @param {string} [params.recordOwnerUuid] - If specified, only the records owned by this user are considered.
 * @param {object} [params.survey] - The survey (required only with userGroupAccessFilters).
 * @param {object} [params.userGroupAccessFilters] - The user group access filters: if specified, only the records readable by the user are considered.
 * @returns {Promise<number>} - The count of rows.
 */
export const countDataTableRows = async (
  {
    surveyId,
    cycle,
    tableName,
    filter = null,
    recordOwnerUuid = null,
    survey = null,
    userGroupAccessFilters = null,
  }: {
    surveyId: number
    cycle: string
    tableName: string
    filter?: Query.QueryItem['filter'] | null
    recordOwnerUuid?: ArenaUuid
    survey?: ArenaSurvey
    userGroupAccessFilters?: UserGroupAccessFilters
  },
  client: DbClient = db
) => {
  const schemaName = SchemaRdb.getName(surveyId)
  const { clause: filterClause, params: filterParams } = filter ? Expression.toSql(filter) : {}
  const userGroupAccessCondition = getUserGroupAccessCondition({
    survey,
    accessFilters: userGroupAccessFilters,
    recordUuidColumn: TableDataNodeDef.columnSet.recordUuid,
  })

  const countRS = await client.one(
    `
    SELECT 
        count(*)
    FROM 
        $/schemaName:name/.$/tableName:name/
    WHERE 
      ${TableDataNodeDef.columnSet.recordCycle} = $/cycle/
      ${recordOwnerUuid ? ` AND ${TableDataNodeDef.columnSet.recordOwnerUuid} = $/recordOwnerUuid/` : ''}
      ${A.isNil(filterClause) ? '' : ` AND ${filterClause}`}
      ${userGroupAccessCondition ? ` AND ${userGroupAccessCondition.clause}` : ''}
    `,
    {
      ...filterParams,
      ...userGroupAccessCondition?.params,
      cycle,
      recordOwnerUuid,
      schemaName,
      tableName,
    }
  )

  return Number(countRS.count)
}

// column values are primitives (objects, if any, are compared as JSON)
const _valueToLiteralString = (value: unknown): string | null => {
  if (Objects.isNil(value)) return null
  if (typeof value === 'string') return value
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') return String(value)
  return JSON.stringify(value)
}

const countDuplicateRecordsByNodeDefs = (
  { survey, record, nodeDefsUnique }: { survey: ArenaSurvey; record: ArenaRecord; nodeDefsUnique: ArenaAnyNodeDef[] },
  client: DbClient = db
) => {
  const surveyId = Survey.getId(survey)
  const nodeDefRoot = Survey.getNodeDefRoot(survey)
  const nodeRoot = Record.getRootNode(record)

  const tableName = NodeDefTable.getViewName(nodeDefRoot)

  const recordNotEqualCondition = Expression.newBinary({
    left: Expression.newIdentifier(TableDataNodeDef.columnSet.recordUuid),
    right: Expression.newLiteral(Record.getUuid(record)),
    operator: Expression.operators.comparison.notEq.value,
  })

  const filter = A.reduce(
    (whereExprAcc, nodeDefUnique) => {
      const nodeUnique = Record.getNodeChildByDefUuid(nodeRoot, NodeDef.getUuid(nodeDefUnique))(record)

      const identifier = Expression.newIdentifier(NodeDefTable.getColumnName(nodeDefUnique))
      const colValue = TableDataNodeDefColUtils.getValue(survey, nodeDefUnique, nodeUnique)
      const colValueString = _valueToLiteralString(colValue)
      const value = Expression.newLiteral(colValueString)

      const condition = Expression.newBinary({
        left: identifier,
        right: value,
        operator: Expression.operators.comparison.eq.value,
      })

      return Expression.newBinary({
        left: whereExprAcc,
        right: condition,
        operator: Expression.operators.logical.and.value,
      })
    },
    recordNotEqualCondition,
    nodeDefsUnique
  )

  return countDataTableRows({ surveyId, cycle: Record.getCycle(record), tableName, filter }, client)
}

export const isRecordUniqueByKeys = async (
  { survey, record }: { survey: ArenaSurvey; record: ArenaRecord },
  client: DbClient = db
) => {
  const nodeDefsUnique = Survey.getNodeDefRootKeys(survey)
  const duplicateCount = await countDuplicateRecordsByNodeDefs({ survey, record, nodeDefsUnique }, client)
  return duplicateCount === 0
}

export const isRecordUniqueByUniqueNodes = async (
  { survey, record }: { survey: ArenaSurvey; record: ArenaRecord },
  client: DbClient = db
) => {
  const nodeDefsUnique = Survey.getNodeDefsRootUnique(survey)
  const duplicateCount = await countDuplicateRecordsByNodeDefs({ survey, record, nodeDefsUnique }, client)
  return duplicateCount === 0
}

export const fetchRecordsCountByRootNodesValue = (
  {
    survey,
    cycle,
    nodeDefs,
    nodes,
    recordUuidsExcluded = [],
  }: {
    survey: ArenaSurvey
    cycle: string
    nodeDefs: ArenaAnyNodeDef[]
    nodes: ArenaRecordNode[]
    recordUuidsExcluded?: ArenaUuid[]
  },
  client: DbClient = db
) => {
  const nodeDefRoot = Survey.getNodeDefRoot(survey)
  const surveyId = Survey.getId(survey)
  const schemaRdb = Schemata.getSchemaSurveyRdb(surveyId)
  const schema = Schemata.getSchemaSurvey(surveyId)
  const rootTable = `${schemaRdb}.${NodeDefTable.getViewName(nodeDefRoot)}`
  const rootTableAlias = 'r'

  const nodeValues = nodeDefs.map((nodeDef, idx) => {
    const value = TableDataNodeDefColUtils.getValue(survey, nodeDef, nodes[idx])
    return _valueToLiteralString(value)
  })

  const filterColumns = nodeDefs.map((nodeDef) => NodeDefTable.getColumnName(nodeDef))
  const filterColumnsString = filterColumns.join(', ')

  const filterCondition = nodeDefs
    .map((nodeDef, idx) => {
      const value = nodeValues[idx]
      const fullColumnName = `${rootTableAlias}.${NodeDefTable.getColumnName(nodeDef)}`
      if (Objects.isNil(value)) {
        return `${fullColumnName} IS NULL`
      }
      if (NodeDef.isCoordinate(nodeDef)) {
        return `${fullColumnName} = ST_GeomFromEWKT($/attr_${idx}/)`
      }
      return `${fullColumnName}::text = $/attr_${idx}/`
    })
    .join(' AND ')

  const filterQueryParams = nodeDefs.reduce((acc, _nodeDef, idx) => {
    acc[`attr_${idx}`] = nodeValues[idx]
    return acc
  }, {})

  const rootTableRecordUuidAliasedCol = `${rootTableAlias}.${TableDataNodeDef.columnSet.recordUuid}`

  const excludeSomeRecords = recordUuidsExcluded?.length > 0

  const query = `
    WITH count_records AS (
      SELECT
        ${filterColumnsString}, COUNT(*) AS count
      FROM
        ${rootTable}
      WHERE 
        ${TableDataNodeDef.columnSet.recordCycle} = $/cycle/
        ${excludeSomeRecords ? ` AND ${TableDataNodeDef.columnSet.recordUuid} NOT IN ($/recordUuidsExcluded:csv/)` : ''}
      GROUP BY 
        ${filterColumnsString}
    )
    SELECT
      ${rootTableRecordUuidAliasedCol}, jsonb_agg(n.uuid) as nodes_key_uuids, cr.count
    FROM
        ${rootTable} ${rootTableAlias}
    JOIN count_records cr
      ON ${filterColumns.map((keyCol) => `cr."${keyCol}" = ${rootTableAlias}."${keyCol}"`).join(' AND ')}
    JOIN ${schema}.node n
      ON n.record_uuid = r.record_uuid
      AND ${NodeRepository.getNodeDefIdInUuidsCondition({ schema, uuidsParam: nodeDefs.map((nodeDefKey) => quote(NodeDef.getUuid(nodeDefKey))).join(', ') })}
    WHERE
      ${rootTableAlias}.${TableDataNodeDef.columnSet.recordCycle} = $/cycle/
      AND ${filterCondition}
      ${excludeSomeRecords ? `AND ${rootTableRecordUuidAliasedCol} NOT IN ($/recordUuidsExcluded:csv/)` : ''}
    GROUP BY ${rootTableRecordUuidAliasedCol}, cr.count
  `
  return client.map(
    query,
    {
      recordUuidsExcluded,
      cycle,
      ...filterQueryParams,
    },
    camelize
  )
}
