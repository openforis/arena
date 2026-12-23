import {
  type ArenaCategory,
  type ArenaCategoryItem,
  type ArenaCategoryLevel,
  ArenaUuid,
  type ArenaValidation,
  Objects,
  Strings,
} from '@openforis/arena-core'

import { Schemata } from '@common/model/db'
import * as A from '@core/arena'
import { ArrayUtils } from '@core/arrayUtils'
import * as Category from '@core/survey/category'
import * as CategoryItem from '@core/survey/categoryItem'
import * as CategoryLevel from '@core/survey/categoryLevel'
import SystemError, { StatusCodes } from '@core/systemError'
import type { DbClient } from '@server/db/db'
import {
  bulkUpdateSurveySchemaTableProp,
  deleteSurveySchemaTableProp,
  deleteSurveySchemaTableRecord,
  deleteSurveySchemaTableRecords,
  updateSurveySchemaTableProp,
} from '@server/modules/survey/repository/surveySchemaRepositoryUtils'
import * as DB from '../../../db'
import { db } from '../../../db/db'
import * as DbUtils from '../../../db/dbUtils'

import * as CategoryExportRepository from './categoryExportRepository'

const itemDBTransformCallback =
  ({ draft = true } = {}) =>
  (def) =>
    DB.transformCallback(def, draft, true)

// ============== CREATE

export const insertCategory = ({
  surveyId,
  category,
  backup = false,
  client = db,
}: {
  surveyId: number
  category: ArenaCategory
  backup?: boolean
  client?: DbClient
}) => {
  const { props, propsDraft } = Category.getPropsAndPropsDraft({ backup })(category)
  return client.one(
    `
        INSERT INTO ${Schemata.getSchemaSurvey(surveyId)}.category (uuid, props, props_draft)
        VALUES ($1, $2, $3)
        RETURNING *`,
    [Category.getUuid(category), props, propsDraft],
    (def) => DB.transformCallback(def, true, true)
  )
}

export const insertLevel = ({
  surveyId,
  level,
  backup = false,
  client = db,
}: {
  surveyId: number
  level: ArenaCategoryLevel
  backup?: boolean
  client?: DbClient
}) => {
  const { props, propsDraft } = CategoryLevel.getPropsAndPropsDraft({ backup })(level)
  return client.one(
    `
        INSERT INTO ${Schemata.getSchemaSurvey(surveyId)}.category_level (uuid, category_uuid, index, props, props_draft)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
    [Category.getUuid(level), CategoryLevel.getCategoryUuid(level), CategoryLevel.getIndex(level), props, propsDraft],
    (def) => DB.transformCallback(def, true, true)
  )
}

export const insertItem = (surveyId: number, item: ArenaCategoryItem, client: DbClient = db) =>
  client.one(
    `
        INSERT INTO ${Schemata.getSchemaSurvey(surveyId)}.category_item (uuid, level_uuid, parent_uuid, props_draft)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
    [Category.getUuid(item), CategoryItem.getLevelUuid(item), CategoryItem.getParentUuid(item), item.props],
    itemDBTransformCallback()
  )

export const insertItems = async (
  { surveyId, items, backup = false }: { surveyId: number; items: ArenaCategoryItem[]; backup?: boolean },
  client: DbClient = db
) => {
  const values = items.map((item) => {
    const { props, propsDraft } = CategoryItem.getPropsAndPropsDraft({ backup })(item)
    return [
      CategoryItem.getUuid(item),
      CategoryItem.getLevelUuid(item),
      CategoryItem.getParentUuid(item),
      props,
      propsDraft,
    ]
  })

  await client.none(
    DbUtils.insertAllQuery(
      Schemata.getSchemaSurvey(surveyId),
      'category_item',
      ['uuid', 'level_uuid', 'parent_uuid', 'props', 'props_draft'],
      values
    )
  )
}

export const cloneCategoryFromSurvey = async (
  {
    sourceSurveyId,
    targetSurveyId,
    categoryUuid,
  }: { sourceSurveyId: number; targetSurveyId: number; categoryUuid: ArenaUuid },
  client: DbClient = db
) => {
  const sourceSchema = Schemata.getSchemaSurvey(sourceSurveyId)
  const targetSchema = Schemata.getSchemaSurvey(targetSurveyId)

  await client.none(
    `
    INSERT INTO ${targetSchema}.category (uuid, props, props_draft)
    SELECT uuid, '{}'::jsonb, COALESCE(props, '{}'::jsonb) || COALESCE(props_draft, '{}'::jsonb)
    FROM ${sourceSchema}.category
    WHERE uuid = $1
  `,
    [categoryUuid]
  )

  await client.none(
    `
    INSERT INTO ${targetSchema}.category_level (uuid, category_uuid, index, props, props_draft)
    SELECT uuid, category_uuid, index, '{}'::jsonb, COALESCE(props, '{}'::jsonb) || COALESCE(props_draft, '{}'::jsonb)
    FROM ${sourceSchema}.category_level
    WHERE category_uuid = $1
  `,
    [categoryUuid]
  )

  await client.none(
    `
    INSERT INTO ${targetSchema}.category_item (uuid, level_uuid, parent_uuid, props, props_draft)
    SELECT i.uuid, i.level_uuid, i.parent_uuid, '{}'::jsonb, COALESCE(i.props, '{}'::jsonb) || COALESCE(i.props_draft, '{}'::jsonb)
    FROM ${sourceSchema}.category_item i
    JOIN ${sourceSchema}.category_level l ON l.uuid = i.level_uuid
    WHERE l.category_uuid = $1
  `,
    [categoryUuid]
  )
}

// ============== READ

const _getFetchCategoriesAndLevelsQuery = ({
  surveyId,
  draft,
  includeValidation,
  backup = false,
  includeHasItemImages = false,
  offset = null,
  limit = null,
  search = null,
}: {
  surveyId: number
  draft: boolean
  includeValidation: boolean
  backup?: boolean
  includeHasItemImages?: boolean
  offset?: number
  limit?: number | null
  search?: string | null
}) => {
  const schema = Schemata.getSchemaSurvey(surveyId)

  const propsFields = (tableAlias) => {
    if (backup) {
      // keep both props and propsDraft
      return `'props', ${tableAlias}.props,
              'propsDraft', ${tableAlias}.props_draft`
    }
    // combine props and props_draft column into one
    const propsDraftConcat = draft ? ` || ${tableAlias}.props_draft` : ''
    return `'props', ${tableAlias}.props${propsDraftConcat},
            'published', ${tableAlias}.props::text <> '{}',
            'draft', ${tableAlias}.props_draft::text <> '{}'`
  }

  const nameColumn = DbUtils.getPropColCombined(Category.keysProps.name, draft)
  const itemHasImagesCondition = DbUtils.getPropArrayNotEmptyCondition(CategoryItem.keysProps.images, draft, 'i.')
  const levelHasItemImagesField = includeHasItemImages
    ? `, COALESCE(BOOL_OR(${itemHasImagesCondition}), false) AS has_item_images`
    : ''
  const levelsHasItemImagesField = includeHasItemImages ? 'BOOL_OR(l.has_item_images) AS has_item_images,' : ''

  return `
    WITH
      level AS 
      (
        SELECT
          l.*,
          COUNT (i.*) as items_count
          ${levelHasItemImagesField}
        FROM
          ${schema}.category_level l
          LEFT JOIN ${schema}.category_item i 
            ON i.level_uuid = l.uuid
        ${DbUtils.getWhereClause(DbUtils.getPublishedCondition({ draft, tableAlias: 'i' }))}
        GROUP BY l.id
      ),
      levels AS
      (
        SELECT
          l.category_uuid,
          ${levelsHasItemImagesField}
          json_object_agg(l.index::text, json_build_object(
            'id', l.id, 
            'uuid', l.uuid, 
            'index', l.index, 
            'itemsCount', l.items_count,
            ${propsFields('l')}
          )) AS levels
        FROM
          level l
        ${DbUtils.getWhereClause(DbUtils.getPublishedCondition({ draft, tableAlias: 'l' }))}
        GROUP BY
          l.category_uuid
      ),
      c AS
      (
        SELECT * 
        FROM ${schema}.category
        ${search ? `WHERE ${nameColumn} ILIKE $/search/` : ''} 
        ORDER BY ${nameColumn}
        ${offset ? 'OFFSET $/offset/' : ''}
        ${limit ? 'LIMIT $/limit/' : ''}
      )
    
    SELECT
      json_object_agg(c.uuid, json_build_object( 
      'id', c.id,
      'uuid', c.uuid,
      ${propsFields('c')},
      'published', c.published, 
      'levels', l.levels
      ${includeHasItemImages ? ", 'hasItemImages', l.has_item_images" : ''}
      ${includeValidation ? ", 'validation', c.validation" : ''}
      )) AS categories
    FROM c
    JOIN
      levels l
    ON
      c.uuid = l.category_uuid
    ${backup || draft ? '' : 'WHERE c.published'}`
}

export const countCategories = (
  { surveyId, draft = false }: { surveyId: number; draft?: boolean },
  client: DbClient = db
) =>
  client.one(
    `SELECT COUNT(*) 
     FROM ${Schemata.getSchemaSurvey(surveyId)}.category
     ${draft ? '' : "WHERE props::text <> '{}'::text"}`,
    [],
    (r) => Number.parseInt(r.count, 10)
  )

export const fetchCategoriesBySurveyId = (
  {
    surveyId,
    draft = false,
    includeValidation = false,
    offset = 0,
    limit = null,
    search = null,
  }: {
    surveyId: number
    draft?: boolean
    includeValidation?: boolean
    offset?: number
    limit?: number | null
    search?: string | null
  },
  client: DbClient = db
) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const nameColumn = DbUtils.getPropColCombined(Category.keysProps.name, draft, 'c.')
  return client.map(
    `SELECT 
      c.id,
      c.uuid,
      c.props,
      c.props_draft,
      c.published,
      (SELECT COUNT(*) FROM ${schema}.category_level l WHERE l.category_uuid = c.uuid) AS levels_count
      ${includeValidation ? ', c.validation' : ''}
    FROM ${schema}.category c
    ${search ? `WHERE ${nameColumn} ILIKE $/search/` : ''} 
    ORDER BY ${nameColumn}
    LIMIT ${limit ? `$/limit/` : 'ALL'}
    ${A.isNull(offset) ? '' : 'OFFSET $/offset/'}`,
    {
      offset,
      limit,
      search: DbUtils.prepareParameterForFilter(search),
    },
    (row) => DB.transformCallback(row, draft, true)
  )
}

export const fetchCategoriesAndLevelsBySurveyId = async (
  {
    surveyId,
    draft = false,
    includeValidation = false,
    backup = false,
    includeHasItemImages = false,
    offset = 0,
    limit = null,
    search = null,
  }: {
    surveyId: number
    draft?: boolean
    includeValidation?: boolean
    backup?: boolean
    includeHasItemImages?: boolean
    offset?: number
    limit?: number | null
    search?: string | null
  },
  client: DbClient = db
): Promise<Record<string, ArenaCategory>> => {
  const { categories } = await client.one(
    _getFetchCategoriesAndLevelsQuery({
      surveyId,
      draft,
      includeValidation,
      backup,
      includeHasItemImages,
      offset,
      limit,
      search,
    }),
    {
      offset,
      limit,
      search: DbUtils.prepareParameterForFilter(search),
    }
  )
  return categories || {}
}

export const fetchCategoryAndLevelsByUuid = async (
  {
    surveyId,
    categoryUuid,
    draft = false,
    includeValidation = false,
    backup = false,
  }: { surveyId: number; categoryUuid: ArenaUuid; draft?: boolean; includeValidation?: boolean; backup?: boolean },
  client: DbClient = db
) => {
  const { categories } = await client.one(
    `${_getFetchCategoriesAndLevelsQuery({ surveyId, draft: true, includeValidation, backup })} 
    ${backup || draft ? 'WHERE' : 'AND'} c.uuid = $1`,
    [categoryUuid]
  )
  return A.pipe(A.values, A.head)(categories)
}

export const fetchItemsByCategoryUuid = async (
  {
    surveyId,
    categoryUuid,
    draft = false,
    backup = false,
    limit = null,
    offset = null,
  }: {
    surveyId: number
    categoryUuid: ArenaUuid
    draft?: boolean
    backup?: boolean
    limit?: number | null
    offset?: number
  },
  client: DbClient = db
) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const indexColumn = DbUtils.getPropColCombined(CategoryItem.keysProps.index, draft, 'i.', false)
  const items = await client.map(
    `
      SELECT i.* 
      FROM ${schema}.category_item i
      JOIN ${schema}.category_level l 
        ON l.uuid = i.level_uuid
        AND l.category_uuid = $/categoryUuid/
     ORDER BY l.index, ${indexColumn}, l.id
     ${offset ? 'OFFSET $/offset/' : ''}
     ${limit ? 'LIMIT $/limit/' : ''}
    `,
    { categoryUuid, offset, limit },
    (def) => DB.transformCallback(def, draft, true, backup)
  )

  return backup || draft ? items : A.filter((item) => item.published)(items)
}

const getWhereConditionItemsWithLevelParentAndCode = ({
  draft,
  parentUuid = null,
  tableAlias = 'i',
}: {
  draft: boolean
  parentUuid?: ArenaUuid
  tableAlias?: string
}) => {
  const codeColumn = DbUtils.getPropColCombined(CategoryItem.keysProps.code, draft, `${tableAlias}.`, true)
  return `${tableAlias}.level_uuid = $/levelUuid/ 
    AND parent_uuid ${parentUuid ? '= $/parentUuid/' : ' IS NULL'} 
    AND COALESCE(${codeColumn}, '') = $/code/`
}

export const countItemsByLevelParentAndCode = async (
  {
    surveyId,
    levelUuid,
    parentUuid,
    code,
    draft = false,
  }: { surveyId: number; levelUuid: ArenaUuid; parentUuid: ArenaUuid; code: string; draft?: boolean },
  client: DbClient = db
) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const row = await client.one(
    `SELECT COUNT(*) 
     FROM ${schema}.category_item i
     WHERE ${getWhereConditionItemsWithLevelParentAndCode({ parentUuid, draft })}
  `,
    { levelUuid, parentUuid, code: Strings.defaultIfEmpty('')(code) }
  )
  return Number(row.count)
}

export const fetchItemsByLevelParentAndCode = async (
  {
    surveyId,
    levelUuid,
    parentUuid,
    code,
    draft = false,
  }: { surveyId: number; levelUuid: ArenaUuid; parentUuid: ArenaUuid; code: string; draft?: boolean },
  client: DbClient = db
) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const indexColumn = DbUtils.getPropColCombined(CategoryItem.keysProps.index, draft, 'i.', false)
  const items = await client.map(
    `
      SELECT i.* 
      FROM ${schema}.category_item i
      WHERE ${getWhereConditionItemsWithLevelParentAndCode({ parentUuid, draft })}
      ORDER BY ${indexColumn}
    `,
    { levelUuid, parentUuid, code: Strings.defaultIfEmpty('')(code) },
    itemDBTransformCallback({ draft })
  )

  return draft ? items : A.filter((item) => item.published)(items)
}

export const fetchItemByUuid = async (
  {
    surveyId,
    uuid,
    draft = false,
    backup = false,
  }: { surveyId: number; uuid: ArenaUuid; draft?: boolean; backup?: boolean },
  client: DbClient = db
) => {
  const item = await client.oneOrNone(
    `
      SELECT i.*, l.category_uuid
      FROM ${Schemata.getSchemaSurvey(surveyId)}.category_item i
        JOIN ${Schemata.getSchemaSurvey(surveyId)}.category_level l 
        ON l.uuid = i.level_uuid
      WHERE i.uuid = $1
    `,
    [uuid],
    (def) => DB.transformCallback(def, draft, true, backup)
  )
  return item && (backup || draft || item.published) ? item : null
}

export const countItemsBySurveyId = ({ surveyId }: { surveyId: number }, client: DbClient = db) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  return client.one(
    `SELECT COUNT(*) 
    FROM ${schema}.category_item`,
    [],
    (r) => Number(r.count)
  )
}

export const countItemsByCategoryUuid = (surveyId: number, categoryUuid: ArenaUuid, client: DbClient = db) =>
  client.one(
    `SELECT COUNT(*) 
    FROM ${Schemata.getSchemaSurvey(surveyId)}.category_item i
     JOIN ${Schemata.getSchemaSurvey(surveyId)}.category_level l 
        ON l.uuid = i.level_uuid
        AND l.category_uuid = $1`,
    [categoryUuid],
    (r) => Number.parseInt(r.count, 10)
  )

export const countItemsByLevelUuid = (
  { surveyId, levelUuid }: { surveyId: number; levelUuid: ArenaUuid },
  client: DbClient = db
) =>
  client.one(
    `SELECT COUNT(*) 
    FROM ${Schemata.getSchemaSurvey(surveyId)}.category_item i
    WHERE i.level_uuid = $1`,
    [levelUuid],
    (r) => Number.parseInt(r.count, 10)
  )

const _getCategoryItemSearchCondition = ({
  draft,
  searchValue,
  lang: _lang,
}: {
  draft: boolean
  searchValue: string | null
  lang: string
}) => {
  if (Objects.isEmpty(searchValue)) return ''
  const codeCol = DbUtils.getPropColCombined(CategoryItem.keysProps.code, draft, 'i.')
  const labelsCol = DbUtils.getPropColCombined(CategoryItem.keysProps.labels, draft, 'i.', false)
  return `AND (
    lower(${codeCol}) LIKE $/search/ 
    OR lower(${labelsCol} ->> $/lang/) LIKE $/search/
  )`
}

const _getSearchQueryParam = ({ searchValue }: { searchValue: string | null }) =>
  `%${DbUtils.escapeLikeWildcards(String(searchValue).toLocaleLowerCase().trim()).replaceAll(' ', '%')}%`

const _getSelectItemsByParentId = ({
  surveyId,
  parentUuid,
  draft,
  searchValue,
  lang,
  limit = Number.NaN,
}: {
  surveyId: number
  parentUuid: ArenaUuid
  draft: boolean
  searchValue: string | null
  lang: string
  limit?: number | null
}) => {
  const searchValueCondition = _getCategoryItemSearchCondition({ draft, searchValue, lang })
  const schema = Schemata.getSchemaSurvey(surveyId)
  const indexCol = DbUtils.getPropColCombined(CategoryItem.keysProps.index, draft, 'i.', false)
  return `SELECT i.* 
    FROM ${schema}.category_item i
    JOIN ${schema}.category_level l 
      ON l.uuid = i.level_uuid
    WHERE l.category_uuid = $/categoryUuid/ 
      AND i.parent_uuid ${parentUuid ? '= $/parentUuid/' : 'IS NULL'}
      ${searchValueCondition}
    ORDER BY ${indexCol}
    ${limit ? 'LIMIT $/limit/' : ''}`
}

export const countItemsByParentUuid = (
  {
    surveyId,
    categoryUuid,
    parentUuid = null,
    draft = false,
    search: searchValue = null,
    lang = null,
  }: {
    surveyId: number
    categoryUuid: ArenaUuid
    parentUuid?: ArenaUuid
    draft?: boolean
    search?: string | null
    lang?: string
  },
  client: DbClient = db
) => {
  const search = _getSearchQueryParam({ searchValue })
  const select = _getSelectItemsByParentId({ surveyId, parentUuid, draft, searchValue, lang })
  return client.one(
    `SELECT COUNT(items.*) FROM (${select}) AS items`,
    { categoryUuid, parentUuid, search, lang },
    (r) => Number(r.count)
  )
}

export const fetchItemsByParentUuid = async (
  {
    surveyId,
    categoryUuid,
    parentUuid = null,
    draft = false,
    search: searchValue = null,
    lang = null,
    limit = Number.NaN,
  }: {
    surveyId: number
    categoryUuid: ArenaUuid
    parentUuid?: ArenaUuid
    draft?: boolean
    search?: string | null
    lang?: string
    limit?: number | null
  },
  client: DbClient = db
) => {
  const search = _getSearchQueryParam({ searchValue })
  const select = _getSelectItemsByParentId({ surveyId, parentUuid, draft, searchValue, lang, limit })
  const items = await client.map(
    select,
    { categoryUuid, parentUuid, search, lang, limit },
    itemDBTransformCallback({ draft })
  )
  return draft ? items : A.filter((item) => item.published)(items)
}

export const countItemsByLevelIndex = (
  { surveyId, categoryUuid, levelIndex }: { surveyId: number; categoryUuid: ArenaUuid; levelIndex: number },
  client: DbClient = db
) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  return client.one(
    `SELECT COUNT(i.*) 
     FROM ${schema}.category_item i
       JOIN ${schema}.category_level l 
         ON l.uuid = i.level_uuid
     WHERE l.category_uuid = $/categoryUuid/
       AND l.index = $/levelIndex/`,
    { categoryUuid, levelIndex },
    (row) => Number(row.count)
  )
}

// far more levels than any category has
const maxLevelIndex = 100

export const fetchItemsByLevelIndex = (
  {
    surveyId,
    categoryUuid,
    levelIndex,
    limit = null,
    offset = null,
    draft = false,
  }: {
    surveyId: number
    categoryUuid: ArenaUuid
    levelIndex: number
    limit?: number | null
    offset?: number
    draft?: boolean
  },
  client: DbClient = db
) => {
  // the query has one join per ancestor level
  if (!Number.isInteger(levelIndex) || levelIndex < 0 || levelIndex > maxLevelIndex) {
    throw new SystemError('appErrors:invalidParams', { levelIndex }, StatusCodes.BAD_REQUEST)
  }
  const schema = Schemata.getSchemaSurvey(surveyId)

  // join category_item table to get ancestors codes
  const ancestorLevelIndexes = levelIndex > 0 ? ArrayUtils.fromNumberOfElements(levelIndex) : []
  const codesSelectFields = ancestorLevelIndexes.map((ancestorLevelIdx) =>
    DbUtils.getPropColCombined(
      CategoryItem.keysProps.code,
      draft,
      `i${ancestorLevelIdx}.`,
      true,
      `level_${ancestorLevelIdx}_code`
    )
  )
  const ancestorLevelIndexesReverse = [...ancestorLevelIndexes].reverse()
  const ancestorItemsJoins = ancestorLevelIndexesReverse.reduce(
    (joinConditionsAcc, ancestorLevelIdx) => [
      ...joinConditionsAcc,
      `JOIN ${schema}.category_item i${ancestorLevelIdx} 
        ON i${ancestorLevelIdx + 1}.parent_uuid = i${ancestorLevelIdx}.uuid`,
    ],
    []
  )
  const selectFields = [`i${levelIndex}.*`, ...codesSelectFields].join(', ')
  return client.map(
    `SELECT ${selectFields}
     FROM ${schema}.category_item i${levelIndex}
       JOIN ${schema}.category_level l 
         ON l.uuid = i${levelIndex}.level_uuid
      ${ancestorItemsJoins.join('\n')}
     WHERE l.category_uuid = $/categoryUuid/
       AND l.index = $/levelIndex/
    ${limit ? `LIMIT $/limit/` : ''}
    ${A.isNull(offset) ? '' : 'OFFSET $/offset/'}`,
    { categoryUuid, levelIndex, limit, offset },
    itemDBTransformCallback({ draft })
  )
}

export const fetchItemsCountIndexedByCategoryUuid = async (
  { surveyId, draft = false }: { surveyId: number; draft?: boolean },
  client: DbClient = db
): Promise<Record<ArenaUuid, number>> => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const propsPublishedCondition = DbUtils.getPropsPublishedCondition({ draft, tableAlias: 'i' })
  const whereClause = propsPublishedCondition ? `WHERE ${propsPublishedCondition}` : ''
  const counts = await client.any(
    `SELECT l.category_uuid, COUNT(i.*) 
    FROM ${schema}.category_item i
     JOIN ${schema}.category_level l 
        ON l.uuid = i.level_uuid
    ${whereClause}
    GROUP BY l.category_uuid`
  )
  return counts.reduce((acc, row) => {
    acc[row.category_uuid] = Number(row.count)
    return acc
  }, {})
}

export const fetchChildrenItemsCountByItemUuid = async (
  { surveyId, categoryUuid, draft = false }: { surveyId: number; categoryUuid: ArenaUuid; draft?: boolean },
  client: DbClient = db
) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const propsPublishedCondition = DbUtils.getPropsPublishedCondition({ draft, tableAlias: 'ci' })
  const whereCondtions = ['cl.category_uuid  = $/categoryUuid/ ']
  if (propsPublishedCondition) {
    whereCondtions.push(propsPublishedCondition)
  }
  const rows = await client.any(
    `SELECT ci.parent_uuid, count(*)
    FROM ${schema}.category_item ci 
      JOIN ${schema}.category_level cl on cl.uuid = ci.level_uuid 
    WHERE ${whereCondtions.join(' AND ')}
    GROUP by ci.parent_uuid`,
    { categoryUuid }
  )
  return rows.reduce((acc, row) => {
    acc[row.parent_uuid] = Number(row.count)
    return acc
  }, {})
}

const fetchCategoryUuidsExceedingMaxItems = async (
  { surveyId, draft }: { surveyId: number; draft: boolean },
  client: DbClient
) => {
  const itemsCountIndexedByCategoryUuid = await fetchItemsCountIndexedByCategoryUuid({ surveyId, draft }, client)
  return Object.entries(itemsCountIndexedByCategoryUuid).reduce((acc, [categoryUuid, count]) => {
    if (count > Category.maxCategoryItemsInIndex) {
      acc.push(categoryUuid)
    }
    return acc
  }, [])
}

export const fetchIndex = async (
  {
    surveyId,
    draft = false,
    includeBigCategories = true,
  }: { surveyId: number; draft?: boolean; includeBigCategories?: boolean },
  client: DbClient = db
) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const categoryUuidsExceedingMaxItems = includeBigCategories
    ? []
    : await fetchCategoryUuidsExceedingMaxItems({ surveyId, draft }, client)
  const allCategoriesIncluded = includeBigCategories || categoryUuidsExceedingMaxItems.length === 0
  const whereCondition = allCategoriesIncluded ? '' : 'WHERE l.category_uuid NOT IN ($1:csv)'
  const queryParams = allCategoriesIncluded ? [] : [categoryUuidsExceedingMaxItems]
  const indexColumn = DbUtils.getPropColCombined(CategoryItem.keysProps.index, draft, 'i.', false)

  return client.map(
    `
    SELECT 
      l.category_uuid,
      i.parent_uuid,
      i.props,
      i.props_draft,
      i.uuid,
      i.level_uuid
    FROM
       ${schema}.category_item i
    JOIN
       ${schema}.category_level l
    ON
      i.level_uuid = l.uuid
    ${whereCondition}
    ORDER BY l.category_uuid, ${indexColumn}
    `,
    queryParams,
    (row) => DB.transformCallback(row, draft, true)
  )
}

export const { codeJointField, cumulativeAreaField, generateCategoryExportStream } = CategoryExportRepository

export const fetchItemByCode = (
  {
    surveyId,
    categoryUuid,
    parentItemUuid,
    code,
    draft = false,
  }: { surveyId: number; categoryUuid: ArenaUuid; parentItemUuid: ArenaUuid; code: string; draft?: boolean },
  client: DbClient = db
) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  const codeCol = DbUtils.getPropColCombined(CategoryItem.keysProps.code, draft, 'i.')
  return client.oneOrNone(
    `SELECT i.* 
     FROM ${schema}.category_item i
       JOIN ${schema}.category_level l 
         ON l.uuid = i.level_uuid
     WHERE l.category_uuid = $/categoryUuid/
       AND parent_uuid ${parentItemUuid ? '= $/parentItemUuid/' : ' IS NULL'}
       AND ${codeCol} = $/code/`,
    { categoryUuid, parentItemUuid, code: String(code) },
    itemDBTransformCallback({ draft })
  )
}

export const fetchItemByCodePaths = async (
  {
    surveyId,
    categoryUuid,
    codePaths,
    draft = false,
  }: { surveyId: number; categoryUuid: ArenaUuid; codePaths: string[]; draft?: boolean },
  client: DbClient = db
) => {
  let currentItem = null
  for (const code of codePaths) {
    const parentItemUuid = currentItem ? CategoryItem.getUuid(currentItem) : null
    currentItem = await fetchItemByCode({ surveyId, categoryUuid, parentItemUuid, code, draft }, client)
    if (!currentItem) {
      return null
    }
  }
  return currentItem
}

// ============== UPDATE

export const updateCategoryProp = (
  surveyId: number,
  categoryUuid: ArenaUuid,
  key: string,
  value: unknown,
  client: DbClient = db
) => updateSurveySchemaTableProp(surveyId, 'category', categoryUuid, key, value, client)

export const updateCategoryValidation = (
  surveyId: number,
  categoryUuid: ArenaUuid,
  validation: ArenaValidation,
  client: DbClient = db
) =>
  client.none(
    `
      UPDATE ${Schemata.getSchemaSurvey(surveyId)}.category 
      SET validation = $1::jsonb 
      WHERE uuid = $2
    `,
    [validation, categoryUuid]
  )

export const markCategoriesPublishedBySurveyId = (surveyId: number, client: DbClient = db) =>
  client.any(`
      UPDATE ${Schemata.getSchemaSurvey(surveyId)}.category
      SET published = true
  `)

export const markCategoriesUnpublishedBySurveyId = (surveyId: number, client: DbClient = db) =>
  client.any(`
      UPDATE ${Schemata.getSchemaSurvey(surveyId)}.category
      SET published = false
  `)

export const updateLevelProp = (
  surveyId: number,
  levelUuid: ArenaUuid,
  key: string,
  value: unknown,
  client: DbClient = db
) => updateSurveySchemaTableProp(surveyId, 'category_level', levelUuid, key, value, client)

export const updateItemProp = (
  surveyId: number,
  itemUuid: ArenaUuid,
  key: string,
  value: unknown,
  client: DbClient = db
) => updateSurveySchemaTableProp(surveyId, 'category_item', itemUuid, key, value, client)

export const updateItemsIndexes = async (
  {
    surveyId,
    indexByItemUuid,
    draftProps = true,
  }: { surveyId: number; indexByItemUuid: Record<ArenaUuid, number>; draftProps?: boolean },
  client: DbClient = db
) => {
  const updates = Object.entries(indexByItemUuid).map(([uuid, index]) => ({
    recordUuid: uuid,
    key: CategoryItem.keysProps.index,
    value: index,
  }))
  await bulkUpdateSurveySchemaTableProp({ surveyId, tableName: 'category_item', updates, draftProps }, client)
}

export const updateItemsProps = async (
  { surveyId, items, draftProps = true }: { surveyId: number; items: ArenaCategoryItem[]; draftProps?: boolean },
  client: DbClient = db
) => {
  const values = items.map((item) => [CategoryItem.getUuid(item), CategoryItem.getProps(item)])
  await client.none(
    DbUtils.updateAllQuery(
      Schemata.getSchemaSurvey(surveyId),
      'category_item',
      { name: 'uuid', cast: 'uuid' },
      [{ name: draftProps ? 'props_draft' : 'props', cast: 'jsonb' }],
      values
    )
  )
}

// Finds category items whose "extra" prop data has a pending draft change (i.e. props_draft has an
// "extra" key whose value differs from the published one) - used to detect categories whose extra
// prop values (not just their extraDef schema) changed, so that node defs reading them via
// categoryItemProp can be flagged for value recalculation on publish (see
// server/modules/survey/service/publish/nodeDefExtraPropDependencyUtils.js). Filtered at the DB level
// so surveys with no pending item extra-value edits (the common case) never pull item data into
// memory.
export const fetchCategoryItemsWithChangedExtraValues = ({ surveyId }: { surveyId: number }, client: DbClient = db) =>
  client.any(
    `SELECT cl.category_uuid AS "categoryUuid",
            ci.props->'extra' AS "extraPublished",
            ci.props_draft->'extra' AS "extraDraft"
     FROM ${Schemata.getSchemaSurvey(surveyId)}.category_item ci
     JOIN ${Schemata.getSchemaSurvey(surveyId)}.category_level cl ON cl.uuid = ci.level_uuid
     WHERE ci.props_draft ? 'extra'
       AND (ci.props_draft -> 'extra') IS DISTINCT FROM (ci.props -> 'extra')`
  )

// ============== DELETE

export const deleteCategory = (surveyId: number, categoryUuid: ArenaUuid, client: DbClient = db) =>
  deleteSurveySchemaTableRecord(surveyId, 'category', categoryUuid, client)

export const deleteLevel = (surveyId: number, levelUuid: ArenaUuid, client: DbClient = db) =>
  deleteSurveySchemaTableRecord(surveyId, 'category_level', levelUuid, client)

export const deleteLevelsByCategory = (surveyId: number, categoryUuid: ArenaUuid, client: DbClient = db) =>
  client.none(
    `
      DELETE FROM ${Schemata.getSchemaSurvey(surveyId)}.category_level 
      WHERE category_uuid = $1
    `,
    [categoryUuid]
  )

export const deleteLevelsEmptyByCategory = (surveyId: number, categoryUuid: ArenaUuid, client: DbClient = db) =>
  client.map(
    `
      DELETE FROM ${Schemata.getSchemaSurvey(surveyId)}.category_level l
      WHERE 
        l.category_uuid = $1
        AND NOT EXISTS (
          SELECT i.uuid 
          FROM ${Schemata.getSchemaSurvey(surveyId)}.category_item i
          WHERE i.level_uuid = l.uuid
        )
      RETURNING l.uuid
    `,
    [categoryUuid],
    A.prop('uuid')
  )

export const deleteItem = (surveyId: number, itemUuid: ArenaUuid, client: DbClient = db) =>
  deleteSurveySchemaTableRecord(surveyId, 'category_item', itemUuid, client)

export const deleteItems = (surveyId: number, itemUuids: ArenaUuid[], client: DbClient = db) =>
  deleteSurveySchemaTableRecords(surveyId, 'category_item', itemUuids, client)

export const deleteItemLabels = (surveyId: number, langCode: string, client: DbClient = db) =>
  deleteSurveySchemaTableProp(surveyId, 'category_item', ['labels', langCode], client)

// file uuids of the images of the items (published and draft props), used to delete the unused image files
export const fetchItemImageFileUuids = ({ surveyId }: { surveyId: number }, client: DbClient = db) => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  return client.map(
    `
    SELECT DISTINCT img ->> 'fileUuid' AS file_uuid
    FROM ${schema}.category_item i,
      jsonb_array_elements(
        CASE WHEN jsonb_typeof(i.props -> 'images') = 'array' THEN i.props -> 'images' ELSE '[]'::jsonb END ||
        CASE WHEN jsonb_typeof(i.props_draft -> 'images') = 'array' THEN i.props_draft -> 'images' ELSE '[]'::jsonb END
      ) img
    `,
    [],
    (row: { file_uuid: ArenaUuid }) => row.file_uuid
  )
}
