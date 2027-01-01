import log4js from 'log4js'
import path from 'node:path'

import type { ArenaSurvey, ArenaUser, ArenaUuid, NodeDefType as ArenaNodeDefType } from '@openforis/arena-core'

import * as Category from '@core/survey/category'
import { ExtraPropDef } from '@core/survey/extraPropDef'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefExpression from '@core/survey/nodeDefExpression'
import * as Survey from '@core/survey/survey'
import * as UserManager from '@server/modules/user/manager/userManager'
import { parseCsv } from '@test/utils/csvUtils'
import * as RB from '@test/utils/recordBuilder'
import * as SB from '@test/utils/surveyBuilder'

import {
  category,
  categoryItems,
  cluster,
  clusterImage,
  flattenCategoryItems,
  nodeDefExpressions,
  plot,
  SampleCategoryItem,
  SampleNodeDef,
  SampleRecord,
  samplingPointData,
  taxonomy,
  tree,
} from './sampleSurveyModel'

// the seed runs the server code in-process (in the Playwright worker): keep its logs quiet
log4js.getLogger('arena').level = 'error'

/**
 * Runs the specified function silencing console.log (the survey schema migrations print the executed SQL).
 * @param {Function} fn - Function to run.
 */
const withConsoleLogSilenced = async <T>(fn: () => Promise<T>): Promise<T> => {
  const { log } = console
  // eslint-disable-next-line no-console
  console.log = () => {}
  try {
    return await fn()
  } finally {
    // eslint-disable-next-line no-console
    console.log = log
  }
}

export const taxonomyCsvPath = path.resolve(__dirname, '..', '..', 'resources', 'species_list_predefined.csv')

export type SampleSurveyOptions = {
  userEmail: string
  name: string
  label: string
  /** Whether to add the node def expressions (default values, relevancy, validations); default true. */
  withExpressions?: boolean
  /** Whether to publish the survey; default true (records can be inserted only in a published survey). */
  publish?: boolean
  template?: boolean
  /** Survey languages, the first is the default one; default ['en']. Labels are in en only. */
  languages?: string[]
  records?: SampleRecord[]
  /** Whether to add the image attribute "cluster_photo" to the cluster; default false. */
  withClusterImage?: boolean
  /** Whether "cluster_photo" shows the image preview in the form; default false. */
  clusterImagePreviewShown?: boolean
  /** Whether "cluster_photo" is multiple; default false. */
  clusterImageMultiple?: boolean
  /** Whether to add the sampling point data category (items with a location); default false. */
  withSamplingPointData?: boolean
  /** Whether the plot entity is rendered as a table on the cluster page; default false. */
  plotRenderAsTable?: boolean
  /** When plotRenderAsTable is true, omit the nested tree entity (simpler table for e2e). */
  plotTableWithoutTree?: boolean
  /** Whether the plot entity is an Enumerate table (only with plotRenderAsTable); default false. */
  enumeratePlot?: boolean
  /** Minimum number of trees in the plot; default none. */
  treeMinCount?: number
}

type ExpressionsByName = Record<string, string>

const createAttributeBuilder = (nodeDef: SampleNodeDef, withExpressions: boolean) => {
  const builder = SB.attribute(nodeDef.name, nodeDef.type as ArenaNodeDefType).label(nodeDef.label)
  if (nodeDef.key) builder.key()
  if (nodeDef.unique) builder.unique()
  if (nodeDef.category) builder.category(nodeDef.category)
  if (nodeDef.parentCode) builder.parentCode(nodeDef.parentCode)
  if (nodeDef.taxonomy) builder.taxonomy(nodeDef.taxonomy)
  if (withExpressions) {
    const defaultValue = (nodeDefExpressions.defaultValues as ExpressionsByName)[nodeDef.name]
    if (defaultValue) builder.defaultValues(NodeDefExpression.createExpression({ expression: defaultValue }))
    const validations = (nodeDefExpressions.validations as Record<string, { expression: string; applyIf?: string }[]>)[
      nodeDef.name
    ]
    if (validations) builder.expressions(...validations.map((v) => NodeDefExpression.createExpression(v)))
  }
  return builder
}

const createAttributeBuilders = (children: Record<string, SampleNodeDef>, withExpressions: boolean) =>
  Object.values(children).map((child) => createAttributeBuilder(child, withExpressions))

const createCategoryItemBuilder = (item: SampleCategoryItem) =>
  SB.categoryItem(item.code)
    .label(item.label)
    .items(...item.children.map(createCategoryItemBuilder))

const createTaxonBuilders = () =>
  parseCsv(taxonomyCsvPath).map((row: Record<string, string>) => {
    const taxonBuilder = SB.taxon(row.code, row.family, row.genus, row.scientific_name)
    for (const lang of ['eng', 'swa']) {
      const names = (row[lang] ?? '').split('/').map((name) => name.trim())
      names.filter(Boolean).forEach((name) => taxonBuilder.vernacularName(lang, name))
    }
    return taxonBuilder
  })

// the sampling point data category: one level, items with a location (WGS84)
const createSamplingPointDataBuilder = () =>
  SB.category(Category.samplingPointDataCategoryName)
    .levels(samplingPointData.levelName)
    .extraProps({
      location: ExtraPropDef.newItem({ dataType: ExtraPropDef.dataTypes.geometryPoint, index: 0, locked: true }),
    })
    .items(
      ...samplingPointData.items.map(({ code, location }) =>
        SB.categoryItem(code)
          .label(code)
          .extra({ location: `SRID=EPSG:4326;POINT(${location.x} ${location.y})` })
      )
    )

const createPlotBuilder = ({
  withExpressions,
  plotRenderAsTable,
  plotTableWithoutTree,
  enumeratePlot,
  treeMinCount,
}: {
  withExpressions: boolean
  plotRenderAsTable: boolean
  plotTableWithoutTree: boolean
  enumeratePlot: boolean
  treeMinCount?: number
}) => {
  let treeBuilder = SB.entity(tree.name, ...createAttributeBuilders(tree.children, withExpressions))
    .label(tree.label)
    .multiple()
    .renderAsTable()
    .layoutSize({ w: 3, h: 6 })
  if (treeMinCount) treeBuilder = treeBuilder.minCount(treeMinCount)
  const plotChildBuilders = [
    ...createAttributeBuilders(plot.children, withExpressions),
    ...(plotRenderAsTable && plotTableWithoutTree ? [] : [treeBuilder]),
  ]
  let plotBuilder = SB.entity(plot.name, ...plotChildBuilders)
    .label(plot.label)
    .multiple()
  if (plotRenderAsTable) {
    plotBuilder = plotBuilder.renderAsTable()
    if (enumeratePlot) plotBuilder = plotBuilder.prop(NodeDef.propKeys.enumerate, true)
    return plotBuilder
  }
  plotBuilder = plotBuilder.displayInOwnPage()
  if (withExpressions) plotBuilder.applyIf(nodeDefExpressions.relevantIf.plot)
  return plotBuilder
}

const createClusterImageBuilders = ({
  withClusterImage,
  clusterImagePreviewShown,
  clusterImageMultiple,
}: {
  withClusterImage: boolean
  clusterImagePreviewShown: boolean
  clusterImageMultiple: boolean
}) => {
  if (!withClusterImage) return []
  return [
    createAttributeBuilder(clusterImage, false)
      .prop(NodeDef.propKeys.fileType, NodeDef.fileTypeValues.image)
      .prop(NodeDef.propKeys.screenCaptureInMapAllowed, true)
      .prop(NodeDef.propKeys.imagePreviewShown, clusterImagePreviewShown)
      .prop(NodeDef.propKeys.multiple, clusterImageMultiple)
      .layoutSize({ w: 1, h: clusterImagePreviewShown ? 4 : 1 }),
  ]
}

/**
 * Inserts the sample survey (cluster -> plot -> tree, with a category and a taxonomy) directly in the DB,
 * owned by the specified user and set as its current survey, optionally with some records.
 */
export const insertSampleSurvey = async (options: SampleSurveyOptions): Promise<number> => {
  const {
    userEmail,
    name,
    label,
    withExpressions = true,
    publish = true,
    template = false,
    records = [],
    languages,
    withClusterImage = false,
    clusterImagePreviewShown = false,
    clusterImageMultiple = false,
    withSamplingPointData = false,
    plotRenderAsTable = false,
    plotTableWithoutTree = false,
    enumeratePlot = false,
    treeMinCount,
  } = options

  const user = await UserManager.fetchUserByEmail(userEmail)
  const plotBuilder = createPlotBuilder({
    withExpressions,
    plotRenderAsTable,
    plotTableWithoutTree,
    enumeratePlot,
    treeMinCount,
  })
  const clusterBuilder = SB.entity(
    cluster.name,
    ...createAttributeBuilders(cluster.children, withExpressions),
    ...createClusterImageBuilders({ withClusterImage, clusterImagePreviewShown, clusterImageMultiple }),
    plotBuilder
  )
    .label(cluster.label)
    // the root entity is always displayed in its own page (the form designer sets a page uuid on it)
    .displayInOwnPage()

  const categoryBuilder = SB.category(category.name)
    .levels(...category.levels.map((level) => level.name))
    .items(...categoryItems.map(createCategoryItemBuilder))

  const taxonomyBuilder = SB.taxonomy(taxonomy.name)
    .description(taxonomy.description)
    .taxa(...createTaxonBuilders())

  const categoryBuilders = withSamplingPointData
    ? [categoryBuilder, createSamplingPointDataBuilder()]
    : [categoryBuilder]

  const surveyBuilder = SB.survey(user, clusterBuilder)
    .categories(...categoryBuilders)
    .taxonomies(taxonomyBuilder)
  surveyBuilder.name = name
  surveyBuilder.label = label
  if (template) surveyBuilder.template()
  if (languages) surveyBuilder.languages(...languages)

  const survey = await withConsoleLogSilenced(() => surveyBuilder.buildAndStore(publish))

  if (records.length > 0) {
    await insertSampleRecords({
      user,
      survey,
      records,
      categoryBuilder,
      taxonomyBuilder,
      plotRenderAsTable,
      plotTableWithoutTree,
    })
  }
  return Number(Survey.getId(survey))
}

const insertSampleRecords = async ({
  user,
  survey,
  records,
  categoryBuilder,
  taxonomyBuilder,
  plotRenderAsTable,
  plotTableWithoutTree,
}: {
  user: ArenaUser | null
  survey: ArenaSurvey
  records: SampleRecord[]
  categoryBuilder: ReturnType<typeof SB.category>
  taxonomyBuilder: ReturnType<typeof SB.taxonomy>
  plotRenderAsTable: boolean
  plotTableWithoutTree: boolean
}) => {
  const { items } = categoryBuilder.build()
  const { taxa } = taxonomyBuilder.build()
  const itemUuidByCode = Object.fromEntries(
    flattenCategoryItems().map(({ code }) => {
      const item = items.find(
        (candidate: { props: { code: string }; uuid: ArenaUuid }) => candidate.props.code === code
      )
      if (!item) throw new Error(`Sample category item ${code} was not built`)
      return [code, item.uuid]
    })
  )
  const taxonUuidByCode = Object.fromEntries(
    taxa.map((taxon: { props: { code: string }; uuid: ArenaUuid }) => [taxon.props.code, taxon.uuid])
  )

  // empty values are stored as null
  const value = (v: string) => (v === '' ? null : v)
  const codeValue = (code: string) => (code ? { itemUuid: itemUuidByCode[code] } : null)
  const taxonValue = (code: string) => (code ? { taxonUuid: taxonUuidByCode[code] } : null)

  for (const record of records) {
    /* NOSONAR */ await RB.record(
      user,
      survey,
      RB.entity(
        cluster.name,
        RB.attribute('cluster_id', value(record.cluster_id)),
        RB.attribute('cluster_decimal', value(record.cluster_decimal)),
        RB.attribute('cluster_date', value(record.cluster_date)),
        RB.attribute('cluster_time', value(record.cluster_time)),
        RB.attribute('cluster_boolean', value(record.cluster_boolean)),
        RB.attribute('cluster_coordinate', record.cluster_coordinate),
        RB.attribute('cluster_country', codeValue(record.cluster_country)),
        RB.attribute('cluster_region', codeValue(record.cluster_region)),
        RB.attribute('cluster_province', codeValue(record.cluster_province)),
        RB.entity(
          plot.name,
          RB.attribute('plot_id', value(record.plot_id)),
          RB.attribute('plot_text', value(record.plot_text)),
          ...(plotRenderAsTable && plotTableWithoutTree
            ? []
            : record.trees.map((treeItem) =>
                RB.entity(
                  tree.name,
                  RB.attribute('tree_id', value(treeItem.tree_id)),
                  RB.attribute('tree_dec_1', value(treeItem.tree_dec_1)),
                  RB.attribute('tree_dec_2', value(treeItem.tree_dec_2)),
                  RB.attribute('tree_species', taxonValue(treeItem.tree_species))
                )
              ))
        )
      )
    ).buildAndStore()
  }
}
