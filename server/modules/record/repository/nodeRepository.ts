import { type ArenaRecordNode, Dates } from '@openforis/arena-core'

import { Schemata } from '@common/model/db'
import * as A from '@core/arena'
import { RecordNodesCompactor } from '@core/record/_record/recordNodesCompactor'
import { RecordNodesHierarchy } from '@core/record/_record/recordNodesHierarchy'
import * as Node from '@core/record/node'
import * as NodeRefData from '@core/record/nodeRefData'
import * as CategoryItem from '@core/survey/categoryItem'
import * as NodeDef from '@core/survey/nodeDef'
import * as Taxon from '@core/survey/taxon'
import { isUuid, uuidPattern } from '@core/uuid'
import { db, DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'

import * as NodeDefIdsCache from './nodeDefIdsCache'

const { keys: refDataKeys } = NodeRefData
const { keys: categoryItemKeys } = CategoryItem
const { keys: taxonKeys } = Taxon

const tableColumnsSelect = [
  'id',
  'uuid',
  'date_created',
  'date_modified',
  'record_uuid',
  'parent_uuid',
  'value',
  'meta',
]

// only the node def id is stored: the nodes read get the node def uuid from node_def (see getNodeDefUuidSelectField)
const nodeDefIdColumnName = 'node_def_id'

const tableColumnsInsert = [...tableColumnsSelect.slice(1), nodeDefIdColumnName]

// computed column with the node hierarchy (not stored in the db), moved into meta by dbTransformCallback
const hierarchyColumnName = 'hierarchy'

// ============== UTILS

// cache of camelized keys
const nodeKeyByColumnName: Record<string, string> = {}

const _toISOString = (date: unknown) => (date instanceof Date ? date.toISOString() : date)

const dbTransformCallback = (row: Record<string, unknown>): ArenaRecordNode => {
  // use a cache of camelized keys; "camelize" is too slow when running on thousands of objects
  // (do not camelize meta properties);
  // build a new object instead of deleting the row keys: "delete" would switch it to the (much bigger) V8 dictionary mode
  const node: Record<string, any> = {}
  for (const [columnName, value] of Object.entries(row)) {
    if (columnName === hierarchyColumnName || columnName === nodeDefIdColumnName) continue
    let nodeKey = nodeKeyByColumnName[columnName]
    if (!nodeKey) {
      nodeKey = A.camelize(columnName)
      nodeKeyByColumnName[columnName] = nodeKey
    }
    node[nodeKey] = value
  }
  // cast id to Number
  node.id = Number(node.id)
  // ISO strings (as in arena-core nodes) take much less memory than Date objects
  node.dateCreated = _toISOString(node.dateCreated)
  node.dateModified = _toISOString(node.dateModified)
  const hierarchy = row[hierarchyColumnName]
  if (hierarchy !== undefined) {
    // meta is parsed from this row only: modified in place
    node.meta = node.meta ?? {}
    node.meta[Node.metaKeys.hierarchy] = hierarchy
  }
  return node as ArenaRecordNode
}

// shares identical uuid strings and ref data objects among the fetched nodes (see RecordNodesCompactor)
const createDbTransformCallbackCompacting = () => {
  const compact = RecordNodesCompactor.createCompactor()
  return (row) => compact(dbTransformCallback(row))
}

const _toValueQueryParam = (value: unknown) => (value === null || A.isEmpty(value) ? null : JSON.stringify(value))

const emptyNodeDefIdByUuid: ReadonlyMap<string, string> = new Map()

// node def ids by uuid, used to store the node meta dictionaries indexed by child def id (see Node.toStoredMeta)
// and the node_def_id column
const _fetchNodeDefIdByUuid = async (
  {
    surveyId,
    metas,
    nodeDefUuids: nodeDefUuidsParam = [],
  }: { surveyId: number; metas: Iterable<ArenaRecordNode['meta']>; nodeDefUuids?: Iterable<string> },
  client: DbClient
): Promise<ReadonlyMap<string, string>> => {
  const nodeDefUuids = new Set<string>(nodeDefUuidsParam)
  for (const meta of metas) {
    for (const uuid of Node.getMetaNodeDefUuidsToStore(meta)) nodeDefUuids.add(uuid)
  }
  if (nodeDefUuids.size === 0) return emptyNodeDefIdByUuid
  const { idByUuid } = await NodeDefIdsCache.getNodeDefIds({ surveyId, nodeDefUuids }, client)
  return idByUuid
}

// stored meta and node def id of the nodes to write
const _toStoredNodes = async (
  { surveyId, nodes }: { surveyId: number; nodes: ArenaRecordNode[] },
  client: DbClient
): Promise<{ meta: Record<string, unknown>; nodeDefId: string | null }[]> => {
  const metas = nodes.map(Node.getMeta)
  const nodeDefIdByUuid = await _fetchNodeDefIdByUuid(
    { surveyId, metas, nodeDefUuids: nodes.map((node) => Node.getNodeDefUuid(node)) },
    client
  )
  return nodes.map((node, index) => {
    const nodeDefUuid = Node.getNodeDefUuid(node)
    const nodeDefId = nodeDefIdByUuid.get(nodeDefUuid)
    if (!nodeDefId) throw new Error(`Node def not found: ${nodeDefUuid}`)
    return { meta: Node.toStoredMeta(metas[index], nodeDefIdByUuid), nodeDefId }
  })
}

/**
 * Select field with the node def uuid (as node_def_uuid) of the nodes with the given alias: only the node def id is stored.
 */
export const getNodeDefUuidSelectField = ({
  schema,
  nodeAlias = 'n',
}: {
  schema: string
  nodeAlias?: string
}): string =>
  `(SELECT nd_u.uuid FROM ${schema}.node_def nd_u WHERE nd_u.id = ${nodeAlias}.${nodeDefIdColumnName}) AS node_def_uuid`

/**
 * SQL condition on the node def of the nodes with the given alias: node_def_id among the ids of the node defs with the given uuids.
 * @param uuidsParam - SQL expression (query parameter or quoted values) with the node def uuids.
 */
export const getNodeDefIdInUuidsCondition = ({
  schema,
  alias = 'n',
  uuidsParam,
  not = false,
}: {
  schema: string
  alias?: string
  uuidsParam: string
  not?: boolean
}): string =>
  `${alias}.${nodeDefIdColumnName} ${not ? 'NOT IN' : 'IN'} (SELECT nd_ids.id FROM ${schema}.node_def nd_ids WHERE nd_ids.uuid IN (${uuidsParam}))`

const _nodeDefIdInUuids = getNodeDefIdInUuidsCondition

// converts in place the meta of the nodes just read from the db (short keys, dictionaries indexed by child def id)
// into the in-memory one
const _fromStoredNodesMeta = async <T extends ArenaRecordNode | null>(
  { surveyId, nodes }: { surveyId: number; nodes: T[] },
  client: DbClient
): Promise<T[]> => {
  const nodeDefIds = new Set<string>()
  for (const node of nodes) {
    for (const id of Node.getStoredMetaNodeDefIds(node?.meta as Record<string, unknown>)) nodeDefIds.add(id)
  }
  // node def ids fetched only when needed: nodes with only stored flags (e.g. dV) are converted too
  const uuidById =
    nodeDefIds.size === 0
      ? emptyNodeDefIdByUuid
      : (await NodeDefIdsCache.getNodeDefIds({ surveyId, nodeDefIds }, client)).uuidById
  for (const node of nodes) {
    if (node) node.meta = Node.fromStoredMeta(node.meta as Record<string, unknown>, uuidById) as ArenaRecordNode['meta']
  }
  return nodes
}

const _fromStoredNodeMeta = async <T extends ArenaRecordNode | null>(
  { surveyId, node }: { surveyId: number; node: T },
  client: DbClient
): Promise<T> => (await _fromStoredNodesMeta({ surveyId, nodes: [node] }, client))[0]

/**
 * Returns the SQL expression of the hierarchy (ancestor uuids, root first, as a jsonb array) of the node with the given alias,
 * following the parent uuids (one primary key lookup per level). Use it when fetching only some nodes of a record:
 * when fetching all of them, the hierarchy is rebuilt in memory (see RecordNodesHierarchy).
 * @param {!object} params - The parameters.
 * @param {!string} params.schema - The survey schema.
 * @param {string} [params.nodeAlias] - The alias of the node table.
 * @returns {string} - The SQL expression (a scalar subquery).
 */
const _getHierarchySelectField = ({ schema, nodeAlias = 'n' }: { schema: string; nodeAlias?: string }) =>
  `(WITH RECURSIVE ancestor AS (
      SELECT a.uuid, a.parent_uuid, 1 AS level FROM ${schema}.node a WHERE a.uuid = ${nodeAlias}.parent_uuid
      UNION ALL
      SELECT a.uuid, a.parent_uuid, ancestor.level + 1 FROM ${schema}.node a JOIN ancestor ON a.uuid = ancestor.parent_uuid
    )
    SELECT coalesce(jsonb_agg(ancestor.uuid ORDER BY ancestor.level DESC), '[]'::jsonb) FROM ancestor
  ) AS ${hierarchyColumnName}`

/**
 * Builds the select field and the joins to get the uuid of an ancestor of the selected nodes (n),
 * found going up by a number of levels that depends on the node definition (n.node_def_id).
 * @param {!object} params - The parameters.
 * @param {!string} params.schema - The survey schema.
 * @param {!object} params.ancestorLevelsByNodeDefUuid - Number of levels (>= 1) between the nodes and their ancestor, by node def uuid.
 * @returns {{field: string, joins: string[]}} - The select field and the joins.
 */
const _addToMapArray = <K, V>(map: Map<K, V[]>, key: K, value: V): void => {
  const values = map.get(key)
  if (values) {
    values.push(value)
  } else {
    map.set(key, [value])
  }
}

const _getAncestorUuidSelect = ({
  schema,
  ancestorLevelsByNodeDefUuid,
}: {
  schema: string
  ancestorLevelsByNodeDefUuid: Record<string, number>
}): { field: string; joins: string[] } => {
  const nodeDefUuidsByLevels = new Map<number, string[]>()
  for (const [nodeDefUuid, levels] of Object.entries(ancestorLevelsByNodeDefUuid)) {
    if (!isUuid(nodeDefUuid)) throw new Error(`Invalid node def uuid: ${nodeDefUuid}`)
    if (levels < 1) continue
    _addToMapArray(nodeDefUuidsByLevels, levels, nodeDefUuid)
  }
  if (nodeDefUuidsByLevels.size === 0) {
    return { field: 'NULL::uuid', joins: [] }
  }
  const maxLevels = Math.max(...nodeDefUuidsByLevels.keys())
  // a{k} is the ancestor of n k levels above it
  const joins = []
  for (let k = 1; k < maxLevels; k++) {
    const childAlias = k === 1 ? 'n' : 'a' + (k - 1)
    joins.push(`LEFT JOIN ${schema}.node a${k} ON a${k}.uuid = ${childAlias}.parent_uuid`)
  }
  const getAncestorUuid = (levels: number) => (levels === 1 ? 'n.parent_uuid' : `a${levels - 1}.parent_uuid`)
  if (nodeDefUuidsByLevels.size === 1) {
    return { field: getAncestorUuid(maxLevels), joins }
  }
  const cases = [...nodeDefUuidsByLevels.entries()].map(([levels, nodeDefUuids]) => {
    const nodeDefUuidsSql = nodeDefUuids.map((uuid) => "'" + uuid + "'").join(', ')
    return `WHEN ${_nodeDefIdInUuids({ schema, uuidsParam: nodeDefUuidsSql })} THEN ${getAncestorUuid(levels)}`
  })
  return { field: `CASE ${cases.join(' ')} END`, joins }
}

/**
 * It builds the node select query.
 * @param {!object} params - The parameters.
 * @param {boolean} [params.includeRefData] - If true, category item and taxon item associated to the node value will be fetched.
 * @param {boolean} [params.includeRecordUuid] - If true, the record uuid will be included in the fetch (useful when selecting by record_uuid to make the query faster).
 * @param {boolean} [params.includeSurveyUuid] - If true, the survey uuid will be included in the fetch (useful when selecting by survey_uuid to make the query faster).
 * @param {boolean} [params.includeRecordInfo] - If true, record info will be included in the fetch.
 * @param {object} [params.ancestorLevelsByNodeDefUuid] - Used with includeRecordInfo to populate the ancestorUuid field: number of levels between the nodes and their ancestor, by node def uuid.
 * @param {boolean} [params.includeHierarchy] - If true, the node hierarchy (not stored in the db) will be computed in the query (see _getHierarchySelectField).
 * @param {boolean} [params.draft] - If true, draft category and taxonomy item props will be fetched, otherwise only published props.
 * @returns {string} - The SQL SELECT query for fetching nodes.
 */
export const getNodeSelectQuery = ({
  surveyId,
  includeRefData = true,
  includeRecordUuid = true,
  includeRecordInfo = false,
  includeSurveyUuid = true,
  ancestorLevelsByNodeDefUuid = {},
  includeHierarchy = false,
  draft = true,
}: {
  surveyId: number
  includeRefData?: boolean
  includeRecordUuid?: boolean
  includeRecordInfo?: boolean
  includeSurveyUuid?: boolean
  ancestorLevelsByNodeDefUuid?: Record<string, number>
  includeHierarchy?: boolean
  draft?: boolean
}) => {
  const schema = Schemata.getSchemaSurvey(surveyId)

  const selectFields = (includeRecordUuid ? tableColumnsSelect : A.without(['record_uuid'], tableColumnsSelect)).map(
    (field) => `n.${field}`
  )
  selectFields.push(getNodeDefUuidSelectField({ schema }))

  const fromParts = [`${schema}.node n`]
  if (includeHierarchy) {
    selectFields.push(_getHierarchySelectField({ schema }))
  }
  if (includeSurveyUuid) {
    selectFields.push('si.survey_uuid')
    fromParts.push(`CROSS JOIN survey_info si`)
  }

  if (includeRecordInfo) {
    const ancestorUuidSelect = _getAncestorUuidSelect({ schema, ancestorLevelsByNodeDefUuid })
    selectFields.push(
      'r.cycle AS record_cycle',
      'r.step AS record_step',
      'r.owner_uuid AS record_owner_uuid',
      `${ancestorUuidSelect.field} AS ancestor_uuid`
    )
    fromParts.push(
      `JOIN ${schema}.record r 
      ON r.uuid = n.record_uuid
      -- exclude merged records
      AND r.merged_into_record_uuid IS NULL`,
      ...ancestorUuidSelect.joins
    )
  }

  if (includeRefData) {
    // include ref data (category items, taxa, etc.)

    const propsTaxon = DbUtils.getPropsCombined(draft, 't.', null)
    const propsVernacularName = DbUtils.getPropsCombined(draft, 'v.', null)
    const propsCategoryItem = DbUtils.getPropsCombined(draft, 'c.', null)

    selectFields.push(
      ` CASE
          WHEN val_taxon IS NOT NULL
          THEN json_build_object('${refDataKeys.taxon}', json_build_object('id',t.id, 'uuid',t.uuid, '${taxonKeys.taxonomyUuid}',t.taxonomy_uuid, 'props',${propsTaxon}, '${taxonKeys.vernacularNameUuid}',v.uuid, '${taxonKeys.vernacularLanguage}',(${propsVernacularName})->>'lang', '${taxonKeys.vernacularName}', (${propsVernacularName})->>'name') )
          WHEN val_item IS NOT NULL
          THEN json_build_object('${refDataKeys.categoryItem}', json_build_object('id',c.id, 'uuid', c.uuid, '${categoryItemKeys.levelUuid}', c.level_uuid, '${categoryItemKeys.parentUuid}', c.parent_uuid, 'props',${propsCategoryItem}) )
          ELSE NULL
      END AS ref_data`
    )
    fromParts.push(`
      -- Extracting the UUIDs once in the LATERAL join to avoid repeating JSON logic
      LEFT JOIN LATERAL (SELECT (n.value ->> '${Node.valuePropsCode.itemUuid}')::uuid AS val_item) vi ON TRUE
      LEFT JOIN LATERAL (SELECT (n.value ->> '${Node.valuePropsTaxon.taxonUuid}')::uuid AS val_taxon) vt ON TRUE
      LEFT JOIN LATERAL (SELECT (n.value ->> '${Node.valuePropsTaxon.vernacularNameUuid}')::uuid AS val_vernacular) vv ON TRUE
      -- Now join using the pre-extracted UUIDs
      LEFT JOIN ${schema}.category_item c ON c.uuid = vi.val_item
      LEFT JOIN ${schema}.taxon t ON t.uuid = vt.val_taxon
      LEFT JOIN ${schema}.taxon_vernacular_name v ON v.uuid = vv.val_vernacular
    `)
  }

  const surveyInfoQuery = `WITH survey_info AS (
    SELECT uuid AS survey_uuid 
    FROM survey 
    WHERE id = $/surveyId/ 
    LIMIT 1
  )`

  return `${includeSurveyUuid ? surveyInfoQuery : ''}
  SELECT ${selectFields.join(', ')} FROM ${fromParts.join(' ')}`
}

export const countNodesWithMissingFile = (
  {
    surveyId,
    nodeDefFileUuids,
    recordUuid = null,
  }: { surveyId: number; nodeDefFileUuids: string[]; recordUuid?: string },
  client: DbClient = db
) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const whereConditions = [
    _nodeDefIdInUuids({ schema, uuidsParam: '$/nodeDefFileUuids:csv/' }),
    `n.value IS NOT NULL`,
    `n.value->>'${Node.valuePropsFile.fileUuid}' IS NOT NULL`,
    `NOT EXISTS (SELECT 1 FROM ${schema}.file f WHERE f.uuid = (n.value->>'${Node.valuePropsFile.fileUuid}')::uuid)`,
  ]
  if (recordUuid) {
    whereConditions.push(`n.record_uuid = $/recordUuid/`)
  }
  const whereClause = DbUtils.getWhereClause(...whereConditions)
  return client.one(
    `SELECT COUNT(n.*) 
    FROM ${schema}.node n
    ${whereClause}`,
    { recordUuid, nodeDefFileUuids },
    (row) => Number(row.count)
  )
}

/**
 * Counts the file attribute nodes whose file is missing, for each of the specified records.
 * @param {!object} params - The parameters.
 * @param {!string[]} params.nodeDefFileUuids - The uuids of the file attribute definitions.
 * @param {!string[]} params.recordUuids - The uuids of the records.
 * @returns {Promise<object>} - Counts indexed by record uuid (only records with missing files).
 */
export const countNodesWithMissingFileByRecordUuids = async (
  { surveyId, nodeDefFileUuids, recordUuids }: { surveyId: number; nodeDefFileUuids: string[]; recordUuids: string[] },
  client: DbClient = db
) => {
  if (nodeDefFileUuids.length === 0 || recordUuids.length === 0) return {}
  const schema = Schemata.getSchemaSurvey(surveyId)
  const rows = await client.any(
    `SELECT n.record_uuid, COUNT(n.*)
    FROM ${schema}.node n
    WHERE ${_nodeDefIdInUuids({ schema, uuidsParam: '$/nodeDefFileUuids:csv/' })}
      AND n.record_uuid IN ($/recordUuids:csv/)
      AND n.value->>'${Node.valuePropsFile.fileUuid}' IS NOT NULL
      AND NOT EXISTS (SELECT 1 FROM ${schema}.file f WHERE f.uuid = (n.value->>'${Node.valuePropsFile.fileUuid}')::uuid)
    GROUP BY n.record_uuid`,
    { nodeDefFileUuids, recordUuids }
  )
  return Object.fromEntries(rows.map((row) => [row.record_uuid, Number(row.count)]))
}

/**
 * Finds file-attribute-value nodes belonging to PREVIEW records only, that either have one of the
 * given node def UUIDs themselves, or are descendants of a node that does (found going down the
 * parent uuids with a recursive query).
 * Used by deleteNodesByNodeDefUuids, whose delete is NOT scoped to a single record (it can affect
 * nodes - and therefore files - across many records of the survey at once), which is why this needs
 * a DB-wide query rather than filtering an in-memory record's nodes.
 * Must be called BEFORE the node delete, since ON DELETE CASCADE silently removes descendant
 * rows with no RETURNING visibility.
 * @param {object} params - The parameters.
 * @param {Array<string>} params.nodeDefUuids - Node def UUIDs being purged wholesale.
 * @returns {Promise<Array<{fileUuid: string, recordUuid: string}>>} - The matching file-attribute nodes.
 */
export const fetchFileValueNodesByNodeDefUuids = (
  { surveyId, nodeDefUuids }: { surveyId: number; nodeDefUuids: string[] },
  client: DbClient = db
) => {
  if (A.isEmpty(nodeDefUuids)) return []

  const schema = Schemata.getSchemaSurvey(surveyId)

  // UNION (not UNION ALL) visits once the nodes found both as roots and as descendants of other roots
  return client.manyOrNone(
    `
    WITH RECURSIVE subtree AS (
      SELECT n.uuid, n.record_uuid, n.node_def_id, n.value
      FROM ${schema}.node n
      JOIN ${schema}.record r ON r.uuid = n.record_uuid AND r.preview = true
      WHERE ${_nodeDefIdInUuids({ schema, uuidsParam: '$/nodeDefUuids:csv/' })}
      UNION
      SELECT c.uuid, c.record_uuid, c.node_def_id, c.value
      FROM ${schema}.node c
      JOIN subtree ON c.parent_uuid = subtree.uuid
    )
    SELECT n.record_uuid AS "recordUuid", n.value ->> '${Node.valuePropsFile.fileUuid}' AS "fileUuid"
    FROM subtree n
    JOIN ${schema}.node_def nd ON nd.id = n.node_def_id AND nd.type = '${NodeDef.nodeDefType.file}'
    WHERE n.value ->> '${Node.valuePropsFile.fileUuid}' IS NOT NULL`,
    { nodeDefUuids }
  )
}

// ============== CREATE

export const insertNode = async (surveyId: number, node: ArenaRecordNode, draft: boolean, client: DbClient = db) => {
  // items with default values (e.g. empty child applicability) and the hierarchy are not stored to save space
  const [{ meta, nodeDefId }] = await _toStoredNodes({ surveyId, nodes: [node] }, client)

  await client.query(
    `
    INSERT INTO ${Schemata.getSchemaSurvey(surveyId)}.node
        (uuid, record_uuid, parent_uuid, value, meta, node_def_id)
    VALUES ($1, $2, $3, $4::jsonb, $5::jsonb, $6)
    `,
    [
      Node.getUuid(node),
      Node.getRecordUuid(node),
      Node.getParentUuid(node),
      _toValueQueryParam(Node.getValue(node, null)),
      meta,
      nodeDefId,
    ]
  )

  // reload node to get node ref data
  const nodeAdded = await fetchNodeWithRefDataByUuid({ surveyId, nodeUuid: Node.getUuid(node), draft }, client)

  return { ...nodeAdded, [Node.keys.created]: true }
}

export const insertNodesInBatch = async (
  { surveyId, nodes = [] }: { surveyId: number; nodes?: ArenaRecordNode[] },
  client: DbClient = db
) => {
  if (nodes.length === 0) return []

  const nodesStored = await _toStoredNodes({ surveyId, nodes }, client)
  const query = DbUtils.insertAllQueryBatch(
    Schemata.getSchemaSurvey(surveyId),
    'node',
    tableColumnsInsert,
    nodes.map((node, index) => ({
      ...node,
      date_created: Dates.formatForStorage(Node.getDateCreated(node)),
      date_modified: Dates.formatForStorage(Node.getDateModified(node)),
      record_uuid: Node.getRecordUuid(node),
      parent_uuid: Node.getParentUuid(node),
      value: _toValueQueryParam(Node.getValue(node)),
      meta: nodesStored[index].meta,
      [nodeDefIdColumnName]: nodesStored[index].nodeDefId,
    }))
  )
  // RETURNING id sets the ids of the inserted nodes; empty values are stored as SQL NULL (not JSON null).
  // Passing no parameters (rather than []) tells pg-promise to send the query as-is: `query` was
  // already built with every value embedded as a literal (see DbUtils.insertAllQueryBatch above),
  // so re-running it through pg-promise's own $N parameter substitution - which scans the raw SQL
  // text for "$" followed by digits, even inside string/JSON literals - would misinterpret a node
  // value like "It costs $90" as a placeholder reference and throw "Variable $90 out of range".
  await client.map(query + ' RETURNING id', undefined, (row, index) => (nodes[index].id = row.id))
  return nodes
}

// ============== READ

export const fetchNodesByRecordUuid = async (
  {
    surveyId,
    recordUuid,
    includeRefData = true,
    includeSurveyUuid = true,
    includeRecordUuid = true,
    draft = true,
  }: {
    surveyId: number
    recordUuid: string
    includeRefData?: boolean
    includeSurveyUuid?: boolean
    includeRecordUuid?: boolean
    draft?: boolean
  },
  client: DbClient = db
) =>
  RecordNodesHierarchy.assocHierarchies(
    await _fromStoredNodesMeta(
      {
        surveyId,
        nodes: await client.map(
          `${getNodeSelectQuery({ surveyId, includeRefData, includeSurveyUuid, includeRecordUuid, draft })}
          WHERE n.record_uuid = $/recordUuid/
          ORDER BY n.date_created`,
          { surveyId, recordUuid },
          createDbTransformCallbackCompacting()
        ),
      },
      client
    )
  )

export const fetchNodeByUuid = async (surveyId: number, uuid: string, client: DbClient = db) =>
  _fromStoredNodeMeta(
    {
      surveyId,
      node: await client.one(
        `
        SELECT n.*, ${getNodeDefUuidSelectField({ schema: Schemata.getSchemaSurvey(surveyId) })},
          ${_getHierarchySelectField({ schema: Schemata.getSchemaSurvey(surveyId) })}
        FROM ${Schemata.getSchemaSurvey(surveyId)}.node n
        WHERE n.uuid = $1`,
        [uuid],
        dbTransformCallback
      ),
    },
    client
  )

// Returns the uuid of the record owning the node, or null when the node does not exist.
export const fetchNodeRecordUuid = (surveyId: number, uuid: string, client: DbClient = db): Promise<string | null> =>
  client.oneOrNone(
    `
    SELECT record_uuid FROM ${Schemata.getSchemaSurvey(surveyId)}.node
    WHERE uuid = $1`,
    [uuid],
    (row) => row?.record_uuid ?? null
  )

export const fetchNodesWithRefDataByUuids = async (
  { surveyId, nodeUuids, draft }: { surveyId: number; nodeUuids: string[]; draft: boolean },
  client: DbClient = db
) =>
  _fromStoredNodesMeta(
    {
      surveyId,
      nodes: await client.map(
        `
        ${getNodeSelectQuery({ surveyId, draft, includeHierarchy: true })}
        WHERE n.uuid IN ($/nodeUuids:list/)
      `,
        { surveyId, nodeUuids },
        createDbTransformCallbackCompacting()
      ),
    },
    client
  )

export const fetchNodeWithRefDataByUuid = async (
  { surveyId, nodeUuid, draft }: { surveyId: number; nodeUuid: string; draft: boolean },
  client: DbClient = db
) => (await fetchNodesWithRefDataByUuids({ surveyId, nodeUuids: [nodeUuid], draft }, client))[0]

export const fetchChildNodesByNodeDefUuids = async (
  surveyId: number,
  recordUuid: string,
  nodeUuid: string,
  childDefUuids: string[],
  client: DbClient = db
) =>
  _fromStoredNodesMeta(
    {
      surveyId,
      nodes: await client.map(
        `
        ${getNodeSelectQuery({ surveyId, draft: false, includeHierarchy: true })}
        WHERE n.record_uuid = $/recordUuid/
          AND n.parent_uuid ${nodeUuid ? '= $/nodeUuid/' : 'is null'}
          AND ${_nodeDefIdInUuids({ schema: Schemata.getSchemaSurvey(surveyId), uuidsParam: '$/childDefUuids:csv/' })}`,
        { surveyId, recordUuid, nodeUuid, childDefUuids },
        createDbTransformCallbackCompacting()
      ),
    },
    client
  )

// ============== UPDATE
export const updateNode = async (
  {
    surveyId,
    nodeUuid,
    value = null,
    meta = {},
    draft,
    reloadNode = true,
  }: {
    surveyId: number
    nodeUuid: string
    value?: unknown
    meta?: Record<string, any>
    draft: boolean
    reloadNode?: boolean
  },
  client: DbClient = db
) => {
  // meta is merged into the stored one: items with default values and the hierarchy are deleted instead of stored, to save space
  const nodeDefIdByUuid = await _fetchNodeDefIdByUuid({ surveyId, metas: [meta] }, client)
  const { meta: metaStored, keysToDelete } = Node.toStoredMetaUpdate(meta, nodeDefIdByUuid)
  await client.query(
    `
    UPDATE ${Schemata.getSchemaSurvey(surveyId)}.node
    SET value = $1::jsonb,
    meta = (meta - $4::text[]) || $2::jsonb, 
    date_modified = ${DbUtils.now}
    WHERE uuid = $3
    `,
    [_toValueQueryParam(value), metaStored, nodeUuid, keysToDelete]
  )
  if (!reloadNode) return null

  // fetch node with ref data
  const node = await fetchNodeWithRefDataByUuid({ surveyId, nodeUuid, draft }, client)
  node[Node.keys.updated] = true
  return node
}

export const updateNodes = async (
  { surveyId, nodes }: { surveyId: number; nodes: ArenaRecordNode[] },
  client: DbClient = db
) => {
  // meta is replaced as a whole: items with default values and the hierarchy are not stored to save space
  const nodesStored = await _toStoredNodes({ surveyId, nodes }, client)
  const values = nodes.map((node, index) => [
    Node.getId(node),
    _toValueQueryParam(Node.getValue(node)),
    nodesStored[index].meta,
    Dates.formatForStorage(Node.getDateModified(node)),
  ])
  await client.none(
    DbUtils.updateAllQuery(
      Schemata.getSchemaSurvey(surveyId),
      'node',
      { name: 'id', cast: 'bigint' },
      [
        { name: 'value', cast: 'jsonb' },
        { name: 'meta', cast: 'jsonb' },
        { name: 'date_modified', cast: 'timestamp' },
      ],
      values
    )
  )
}

// ============== DELETE
export const deleteNode = async (surveyId: number, nodeUuid: string, client: DbClient = db) =>
  _fromStoredNodeMeta(
    {
      surveyId,
      node: await client.one(
        `
        DELETE FROM ${Schemata.getSchemaSurvey(surveyId)}.node n
        WHERE n.uuid = $1
        RETURNING n.*, ${getNodeDefUuidSelectField({ schema: Schemata.getSchemaSurvey(surveyId) })},
          ${_getHierarchySelectField({ schema: Schemata.getSchemaSurvey(surveyId) })}, true as ${Node.keys.deleted}
        `,
        [nodeUuid],
        dbTransformCallback
      ),
    },
    client
  )

/**
 * Deletes all nodes belonging to the given node def uuids, survey-wide. Callers of this delete
 * are cleaning up nodes for node defs that no longer exist (e.g. RecordCheckJob, at publish time),
 * not tracking individual affected nodes, so this intentionally skips RETURNING: on a large survey
 * this delete can match millions of rows, and pulling them all back (with their JSONB value/meta
 * payloads) into memory at once is enough on its own to exhaust a job worker's heap.
 * @param {Array<string>} nodeDefUuids - Node def UUIDs being purged wholesale.
 * @returns {Promise<number>} - The number of nodes deleted.
 */
export const deleteNodesByNodeDefUuids = (surveyId: number, nodeDefUuids: string[], client: DbClient = db) =>
  client.result(
    `
    DELETE FROM ${Schemata.getSchemaSurvey(surveyId)}.node n
    WHERE ${_nodeDefIdInUuids({ schema: Schemata.getSchemaSurvey(surveyId), uuidsParam: '$1:csv' })}
    `,
    [nodeDefUuids],
    A.prop('rowCount')
  )

export const deleteNodesByUuids = async (surveyId: number, nodeUuids: string[], client: DbClient = db) =>
  _fromStoredNodesMeta(
    {
      surveyId,
      nodes: await client.map(
        // the hierarchy subquery still sees the ancestors deleted by the same statement (statement snapshot)
        `DELETE FROM ${Schemata.getSchemaSurvey(surveyId)}.node n
        WHERE n.uuid IN ($1:csv)
        RETURNING n.*, ${getNodeDefUuidSelectField({ schema: Schemata.getSchemaSurvey(surveyId) })},
          ${_getHierarchySelectField({ schema: Schemata.getSchemaSurvey(surveyId) })}, true as ${Node.keys.deleted}`,
        [nodeUuids],
        dbTransformCallback
      ),
    },
    client
  )

// ============== MAINTENANCE

// SQL condition on the dictionary entry value (e.value) for each value stored (see NodeMetaStorage)
const storedDictionaryValueConditionByMetaKey: Record<string, string> = {
  [Node.metaKeys.childApplicability]: `e.value = 'false'::jsonb`,
  [Node.metaKeys.childEditability]: `e.value = 'false'::jsonb`,
  [Node.metaKeys.childVisibility]: `e.value = 'false'::jsonb`,
  [Node.metaKeys.childRequired]: `e.value = 'true'::jsonb`,
  [Node.metaKeys.childrenMinCount]: `e.value <> 'null'::jsonb`,
  [Node.metaKeys.childrenMaxCount]: `e.value <> 'null'::jsonb`,
}

/**
 * Moves the node meta items under their stored keys: the dictionaries indexed by child def uuid (legacy keys) under their
 * short keys, indexed by child def id, and the flags (e.g. defaultValueApplied) under their short keys.
 * Entries with the default value or of node defs no longer in the survey are dropped; a legacy item replaces the stored one.
 * @returns {Promise<number>} - The number of updated nodes.
 */
export const migrateNodeMetaToStoredKeys = ({ surveyId }: { surveyId: number }, client: DbClient = db) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const dictionaries = Node.storedMetaDictionaries
  const flags = Node.storedMetaFlags
  const items = [...dictionaries, ...flags]
  const legacyKeys = items.map(({ metaKey }) => metaKey)
  const storedKeysToReplace = items.map(
    ({ metaKey, storedKey }) => `CASE WHEN n.meta ? '${metaKey}' THEN '${storedKey}' END`
  )
  const storedDictionaries = dictionaries.map(
    ({ metaKey, storedKey }) => `'${storedKey}', (
      SELECT jsonb_object_agg(nd.id::text, e.value)
      FROM jsonb_each(n.meta -> '${metaKey}') e
      -- the key is cast only when it is a uuid, so that the join uses the node_def uuid index
      JOIN ${schema}.node_def nd ON nd.uuid = (CASE WHEN e.key ~* '${uuidPattern}' THEN e.key::uuid END)
      WHERE ${storedDictionaryValueConditionByMetaKey[metaKey]}
    )`
  )
  // flags are stored only when true
  const storedFlags = flags.map(
    ({ metaKey, storedKey }) =>
      `'${storedKey}', CASE WHEN n.meta -> '${metaKey}' = 'true'::jsonb THEN 'true'::jsonb END`
  )
  return client.result(
    `UPDATE ${schema}.node n
    SET meta = (n.meta - $/legacyKeys/::text[] - array_remove(ARRAY[${storedKeysToReplace.join(', ')}], NULL))
      || jsonb_strip_nulls(jsonb_build_object(${[...storedDictionaries, ...storedFlags].join(', ')}))
    WHERE n.meta ?| $/legacyKeys/::text[]`,
    { legacyKeys },
    A.prop('rowCount')
  )
}

/**
 * Rewrites the node table of the specified survey reclaiming the space of dead rows (it locks the table while running).
 * It cannot be run inside a transaction.
 * @param {DbClient} [client] - The database client (not a transaction).
 * @returns {Promise<null>} - The query result.
 */
export const vacuumFullNodeTable = ({ surveyId }: { surveyId: number }, client: DbClient = db) =>
  DbUtils.vacuumTable({ schema: Schemata.getSchemaSurvey(surveyId), table: 'node', full: true, analyze: true }, client)

/**
 * Sets meta.hCode (the uuids of the ancestor code attribute nodes) of the non-preview record nodes of a dependent code
 * attribute def, as arena-core computes it: the parent code attribute is the only child of the parent code def found in
 * the nearest ancestor (or self) of the node parent. Only the nodes with a broken meta.hCode (not an array, or with items
 * that are not uuids of nodes of the same record) are updated.
 * @param {!object} params - The parameters.
 * @param {!number} params.surveyId - The survey id.
 * @param {!string} params.nodeDefUuid - The uuid of the dependent code attribute def.
 * @param {!string} params.parentCodeDefUuid - The uuid of its parent code attribute def.
 * @param {!boolean} params.parentCodeDefHasParent - Whether the parent code def depends on another code def: then its
 * nodes meta.hCode (already fixed) is the beginning of the hierarchy, otherwise the hierarchy starts with them.
 * @param {DbClient} [client] - The database client.
 * @returns {Promise<number>} - The number of updated nodes.
 */
export const updateCodeAttributesHierarchyCode = (
  {
    surveyId,
    nodeDefUuid,
    parentCodeDefUuid,
    parentCodeDefHasParent,
  }: { surveyId: number; nodeDefUuid: string; parentCodeDefUuid: string; parentCodeDefHasParent: boolean },
  client: DbClient = db
): Promise<number> => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const hierarchyCodeKey = Node.metaKeys.hierarchyCode
  const parentHierarchyCode = parentCodeDefHasParent
    ? `coalesce(p.meta -> '${hierarchyCodeKey}', '[]'::jsonb)`
    : `'[]'::jsonb`
  return client.result(
    `
    WITH RECURSIVE dependent AS (
      -- only the nodes with a broken hCode: not an array, or with an item that is not the uuid of a node of the same record
      -- (the Collect import stored category item uuids or codes in it); a missing hCode is rebuilt when loading the record
      SELECT n.uuid
      FROM ${schema}.node n
      JOIN ${schema}.record r ON r.uuid = n.record_uuid AND NOT r.preview
      WHERE ${_nodeDefIdInUuids({ schema, uuidsParam: '$/nodeDefUuid/' })}
        AND n.meta ? '${hierarchyCodeKey}'
        AND (
          jsonb_typeof(n.meta -> '${hierarchyCodeKey}') <> 'array'
          OR EXISTS (
            SELECT 1
            FROM jsonb_array_elements_text(
              CASE WHEN jsonb_typeof(n.meta -> '${hierarchyCodeKey}') = 'array' THEN n.meta -> '${hierarchyCodeKey}' ELSE '[]'::jsonb END
            ) h(item)
            WHERE CASE
              WHEN h.item ~* '${uuidPattern}'
              THEN NOT EXISTS (
                SELECT 1 FROM ${schema}.node a WHERE a.uuid = h.item::uuid AND a.record_uuid = n.record_uuid
              )
              ELSE TRUE
            END
          )
        )
    ),
    ancestor AS (
      -- the ancestors (or self) of the node parents, from the nearest one (level 0)
      SELECT d.uuid, n.parent_uuid AS ancestor_uuid, 0 AS level
      FROM dependent d JOIN ${schema}.node n ON n.uuid = d.uuid
      WHERE n.parent_uuid IS NOT NULL
      UNION ALL
      SELECT ancestor.uuid, a.parent_uuid, ancestor.level + 1
      FROM ancestor JOIN ${schema}.node a ON a.uuid = ancestor.ancestor_uuid
      WHERE a.parent_uuid IS NOT NULL
    ),
    parent_code_candidate AS (
      SELECT ancestor.uuid, ancestor.level, (array_agg(p.uuid))[1] AS parent_code_uuid
      FROM ancestor
      JOIN ${schema}.node p ON p.parent_uuid = ancestor.ancestor_uuid AND ${_nodeDefIdInUuids({ schema, alias: 'p', uuidsParam: '$/parentCodeDefUuid/' })}
      GROUP BY ancestor.uuid, ancestor.level
      HAVING count(*) = 1
    ),
    parent_code AS (
      SELECT DISTINCT ON (uuid) uuid, parent_code_uuid
      FROM parent_code_candidate
      ORDER BY uuid, level
    ),
    hierarchy_code AS (
      SELECT d.uuid, CASE WHEN p.uuid IS NOT NULL THEN ${parentHierarchyCode} || jsonb_build_array(p.uuid) END AS h_code
      FROM dependent d
      LEFT JOIN parent_code pc ON pc.uuid = d.uuid
      LEFT JOIN ${schema}.node p ON p.uuid = pc.parent_code_uuid
    )
    UPDATE ${schema}.node n
    SET meta = CASE
      WHEN hc.h_code IS NULL THEN n.meta - '${hierarchyCodeKey}'
      ELSE n.meta || jsonb_build_object('${hierarchyCodeKey}', hc.h_code)
    END
    FROM hierarchy_code hc
    WHERE n.uuid = hc.uuid
    `,
    { nodeDefUuid, parentCodeDefUuid },
    A.prop('rowCount')
  )
}
