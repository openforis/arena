import type { ArenaAnyNodeDef, ArenaCategory, ArenaNodeDefEntity, ArenaUuid } from '@openforis/arena-core'

import * as StringUtils from '@core/stringUtils'
import * as Category from '@core/survey/category'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefExpression from '@core/survey/nodeDefExpression'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import * as NodeDefValidations from '@core/survey/nodeDefValidations'
import * as OdkImportReportItem from '@core/survey/odkImportReportItem'
import * as Survey from '@core/survey/survey'
import { uuidv4 } from '@core/uuid'
import Job, { type JobParams } from '@server/job/job'
// Small, generic (no Collect-specific logic) name-deduplication utility - reused as-is rather than
// forked, see docs/superpowers/specs/2026-09-09-odk-import-design.md.
import NodeDefUniqueNameGenerator from '@server/modules/collectImport/service/collectImport/model/nodeDefUniqueNameGenerator'
import * as NodeDefManager from '@server/modules/nodeDef/manager/nodeDefManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as OdkImportReportManager from '../../../manager/odkImportReportManager'
import type { ItextTranslations, XFormBind, XFormBodyControl, XmlElement } from '../model/xform'
import * as XForm from '../model/xform'
import { arenaFileTypeFromMediatype, mapXFormTypeToNodeDefType } from '../model/xformTypeMapping'
import type { OdkImportJobContext } from '../odkImportJobContext'

import { OdkExpressionConverter } from './nodeDefsImportJob/odkExpressionConverter'

const literalTrueValues = new Set(['true()', 'true'])
const literalFalseValues = new Set(['false()', 'false'])

// Dictionary entry recording, for one imported node def, the raw ODK element name it came from
// alongside the final Arena name generated for it (normalized via StringUtils.normalizeName and
// deduplicated via NodeDefUniqueNameGenerator) - persisted as the odkNodeDefsOriginalNames survey prop
// so the two can be told apart later (e.g. a "Foo Bar" ODK name became "foo_bar" in Arena).
export type OdkNodeDefOriginalNameInfo = {
  path: string
  odkName: string
  arenaName: string
}

/**
 * Recursively walks the XForm primary instance (node shape) and, for each node, joins in the
 * matching <bind> (type, relevant/constraint/calculate/required expressions) and body control
 * (display/select items/upload mediatype) to create the matching Arena NodeDef. Repeats are detected
 * via the body <repeat> path set built during execute(). Mirrors collectImport's NodeDefsImportJob:
 * base NodeDef inserted first, then relevant/constraint/calculate/required are converted (via
 * OdkExpressionConverter) and applied as a second `updateNodeDefProps` call, same two-phase shape
 * Collect's importer uses. Every conversion attempt (success or failure) is logged as an
 * OdkImportReportItem and never blocks the import - see the design spec.
 *
 * Known limitation (shared with Collect's own importer, not a regression): expressions are converted
 * in the same single top-to-bottom pass nodes are inserted in, so a `relevant`/`constraint`/`calculate`
 * referencing a sibling that hasn't been inserted yet (appears later in the primary instance) will fail
 * to resolve and gets flagged rather than silently retried.
 */
export default class NodeDefsImportJob extends Job<OdkImportJobContext> {
  static readonly type = 'NodeDefsImportJob'

  nodeDefs: Record<string, any>
  nodeDefsByXFormPath: Map<string, ArenaAnyNodeDef>
  nodeDefUniqueNameGenerator: NodeDefUniqueNameGenerator
  originalNamesByNodeDefUuid: Record<ArenaUuid, OdkNodeDefOriginalNameInfo>
  reportItems: OdkImportReportItem.OdkImportReportItem[]
  entityUuidsWithKeyAssigned: Set<ArenaUuid>

  constructor(params?: Partial<JobParams>) {
    super(NodeDefsImportJob.type, params)
    this.nodeDefs = {}
    this.nodeDefsByXFormPath = new Map()
    this.nodeDefUniqueNameGenerator = new NodeDefUniqueNameGenerator()
    this.originalNamesByNodeDefUuid = {}
    this.reportItems = []
    // Arena requires every entity (root and every multiple/repeatable entity) to have at least one key
    // attribute among its own direct children to ever be publishable, but ODK has no equivalent concept
    // in its bind/body model to read one from - defaulted to the first eligible (canNodeDefTypeBeKey)
    // attribute directly under each entity, in document order. Found this was a hard requirement (not
    // just a nice-to-have) by actually trying to publish an ODK-imported survey through the real UI -
    // without it, publishing always fails, which blocks every data-import source (not just ODK's),
    // since Authorizer.canImportRecords requires a published survey.
    this.entityUuidsWithKeyAssigned = new Set()
  }

  async execute() {
    const { context } = this
    const { xform, surveyId } = context

    const bindsByPath = XForm.buildBindsByPath(xform)
    const repeatPaths = XForm.buildRepeatPathsSet(xform)
    const bodyControlsByPath = XForm.buildBodyControlsByPath(xform)
    const { translations } = XForm.getItextTranslations(xform)

    this.setContext({ bindsByPath, repeatPaths, bodyControlsByPath, itextTranslations: translations })

    const primaryInstanceRoot = XForm.getPrimaryInstanceRoot(xform)

    this._calculateTotal(primaryInstanceRoot)

    await this._insertNodeDef({ parentNodeDef: null, parentPath: null, instanceElement: primaryInstanceRoot })

    // Every entity (not just root) that ended up with no eligible key candidate among its children -
    // e.g. one whose only attributes are file/geo/coordinate/boolean types - is flagged for manual
    // review, since it will block publishing otherwise.
    for (const entityNodeDef of Object.values(this.nodeDefs)) {
      if (!NodeDef.isEntity(entityNodeDef)) continue
      const entityUuid = NodeDef.getUuid(entityNodeDef)
      if (this.entityUuidsWithKeyAssigned.has(entityUuid)) continue
      this._pushReportItem({
        nodeDefUuid: entityUuid,
        itemType: OdkImportReportItem.itemTypes.missingEntityKey,
        message: "No eligible attribute found for this entity's key; set one manually before publishing.",
      })
    }

    await OdkImportReportManager.insertItems({ surveyId, items: this.reportItems }, this.tx)

    // Persisted so a later data-import run (a separate job, possibly a separate session entirely) can
    // resolve an ODK submission's element paths to Arena NodeDefs without re-deriving names, which the
    // NodeDefUniqueNameGenerator may have changed from the raw XForm element name (dedup/keyword clash).
    const pathToNodeDefUuid: Record<string, ArenaUuid> = {}
    this.nodeDefsByXFormPath.forEach((nodeDef, path) => {
      pathToNodeDefUuid[path] = NodeDef.getUuid(nodeDef)
    })
    await SurveyManager.updateSurveyProp(
      this.user,
      surveyId,
      Survey.infoKeys.odkNodeDefsInfoByPath,
      pathToNodeDefUuid,
      true,
      this.tx
    )

    // Name dictionary for troubleshooting/traceability - same spirit as Collect import's path-keyed info
    // map, but keyed by node def uuid and explicit about the odkName -> arenaName rename, since ODK
    // element names are normalized (StringUtils.normalizeName) and deduplicated before becoming Arena
    // node def names, so they can differ a lot more from the source than Collect's already-valid names.
    await SurveyManager.updateSurveyProp(
      this.user,
      surveyId,
      Survey.infoKeys.odkNodeDefsOriginalNames,
      this.originalNamesByNodeDefUuid,
      true,
      this.tx
    )

    const survey = await SurveyManager.fetchSurveyAndNodeDefsAndRefDataBySurveyId(
      { surveyId, cycle: Survey.cycleOneKey, draft: true, advanced: true },
      this.tx
    )

    this.setContext({ [Job.keysContext.survey]: survey })
  }

  async _insertNodeDef({
    parentNodeDef,
    parentPath,
    instanceElement,
  }: {
    parentNodeDef: ArenaNodeDefEntity
    parentPath: string | null
    instanceElement: XmlElement
  }): Promise<ArenaAnyNodeDef | null> {
    const { context } = this
    const { defaultLanguage, bindsByPath, repeatPaths, bodyControlsByPath, itextTranslations, categoriesByKey } =
      context as {
        defaultLanguage: string
        bindsByPath: Map<string, XFormBind>
        repeatPaths: Set<string>
        bodyControlsByPath: Map<string, XFormBodyControl>
        itextTranslations: ItextTranslations
        categoriesByKey: Record<string, any>
      }

    const nodeName = XForm.xmlLocalName(instanceElement.name)

    // Reserved ODK/OpenRosa bookkeeping node (instanceID etc.) - not user data, same skip rule as
    // XForm.visitPrimaryInstanceNodes (used here for totals only, not for driving this insert walk,
    // since inserts need to happen in parent-before-child order interleaved with awaited DB calls).
    if (nodeName === 'meta' && parentNodeDef !== null) return null

    const path = parentPath ? `${parentPath}/${nodeName}` : `/${nodeName}`

    const bind = bindsByPath.get(path) ?? null
    const bodyControl = bodyControlsByPath.get(path) ?? null
    const childElements = XForm.getChildElements(instanceElement)
    const isEntity = childElements.length > 0 || parentNodeDef === null

    const labelsResolved = XForm.resolveLabels({
      labelRef: bodyControl?.labelRef ?? null,
      labelText: bodyControl?.labelText ?? null,
      translations: itextTranslations,
      defaultLanguage,
    })
    // No explicit label anywhere (no itext ref, no literal <label>) - fall back to one derived from
    // the element's own internal id, rather than leaving the node def unlabeled.
    const labels = StringUtils.isNotBlank(labelsResolved[defaultLanguage])
      ? labelsResolved
      : { ...labelsResolved, [defaultLanguage]: XForm.labelFromElementName(nodeName) }

    if (!isEntity) {
      return this._insertAttributeNodeDef({ parentNodeDef, path, nodeName, bind, bodyControl, labels, categoriesByKey })
    }

    const multiple = parentNodeDef !== null && repeatPaths.has(path)
    const pageUuid = multiple ? null : uuidv4()

    const arenaName = this.nodeDefUniqueNameGenerator.getUniqueNodeDefName({
      parentNodeDefName: NodeDef.getName(parentNodeDef),
      nodeDefName: StringUtils.normalizeName(nodeName),
    })

    const props: Record<string, any> = {
      [NodeDef.propKeys.name]: arenaName,
      [NodeDef.propKeys.multiple]: multiple,
      [NodeDef.propKeys.key]: false,
      [NodeDef.propKeys.labels]: labels,
      [NodeDefLayout.keys.layout]: NodeDefLayout.newLayout(Survey.cycleOneKey, NodeDefLayout.renderType.form, pageUuid),
    }

    const nodeDefParam = NodeDef.newNodeDef(parentNodeDef, NodeDef.nodeDefType.entity, [Survey.cycleOneKey], props)
    const nodeDefsUpdated = await NodeDefManager.insertNodeDef(
      { user: this.user, survey: this.survey, nodeDef: nodeDefParam, system: true },
      this.tx
    )
    Object.assign(this.nodeDefs, nodeDefsUpdated)
    this.incrementProcessedItems()

    let nodeDef = nodeDefsUpdated[NodeDef.getUuid(nodeDefParam)]
    this.nodeDefsByXFormPath.set(path, nodeDef)
    this.originalNamesByNodeDefUuid[NodeDef.getUuid(nodeDef)] = { path, odkName: nodeName, arenaName }

    // entities only ever carry a `relevant` bind in practice (constraint/calculate/required are
    // attribute-only concepts) - still routed through the same helper for consistency
    nodeDef = await this._applyExpressions({ nodeDef, path, bind })

    for (const childElement of childElements) {
      if (this.isCanceled()) break
      await this._insertNodeDef({ parentNodeDef: nodeDef, parentPath: path, instanceElement: childElement }) // NOSONAR
    }

    return nodeDef
  }

  async _insertAttributeNodeDef({
    parentNodeDef,
    path,
    nodeName,
    bind,
    bodyControl,
    labels,
    categoriesByKey,
  }: {
    parentNodeDef: ArenaNodeDefEntity
    path: string
    nodeName: string
    bind: XFormBind | null
    bodyControl: XFormBodyControl | null
    labels: Record<string, string>
    categoriesByKey: Record<string, ArenaCategory>
  }): Promise<ArenaAnyNodeDef | null> {
    const odkType = bind?.type ?? null
    const mapping = mapXFormTypeToNodeDefType({
      odkType,
      readonly: bind?.readonly ?? null,
      hasCalculate: Boolean(bind?.calculate),
    })

    // The report table's node_def_uuid FK requires a *real, already-inserted* NodeDef - a mapping
    // issue discovered before insert (including "skip", where no NodeDef is ever created for this
    // path at all) is attached to the parent entity instead, which always exists by this point.
    if (mapping.flag) {
      this._pushReportItem({
        nodeDefUuid: NodeDef.getUuid(parentNodeDef),
        itemType: mapping.flag,
        expression: odkType,
        message: path,
      })
    }
    if (mapping.skip || !mapping.nodeDefType) {
      this.incrementProcessedItems()
      return null
    }

    const type = mapping.nodeDefType

    // First eligible attribute directly under each entity becomes that entity's key - see the
    // constructor comment for why this default exists at all.
    const parentUuid = NodeDef.getUuid(parentNodeDef)
    const isKey =
      !this.entityUuidsWithKeyAssigned.has(parentUuid) && !bind?.calculate && NodeDef.canNodeDefTypeBeKey(type)
    if (isKey) this.entityUuidsWithKeyAssigned.add(parentUuid)

    const arenaName = this.nodeDefUniqueNameGenerator.getUniqueNodeDefName({
      parentNodeDefName: NodeDef.getName(parentNodeDef),
      nodeDefName: StringUtils.normalizeName(nodeName),
    })

    const props: Record<string, any> = {
      [NodeDef.propKeys.name]: arenaName,
      [NodeDef.propKeys.multiple]: false,
      [NodeDef.propKeys.key]: isKey,
      [NodeDef.propKeys.labels]: labels,
    }

    // a calculated attribute isn't meant to be user-edited directly, same convention as Collect's
    // importer (which marks its own "calculated" attributes read-only)
    if (bind?.calculate) {
      props[NodeDef.propKeys.readOnly] = true
    }

    let categoryMissing = false
    if (type === NodeDef.nodeDefType.code) {
      const codeTypeResult = this._buildCodeTypeProps({ odkType, path, bodyControl, categoriesByKey })
      Object.assign(props, codeTypeResult.props)
      categoryMissing = codeTypeResult.categoryMissing
    }

    if (type === NodeDef.nodeDefType.file) {
      props[NodeDef.propKeys.fileType] = arenaFileTypeFromMediatype(bodyControl?.mediatype ?? null)
    }

    const nodeDefParam = NodeDef.newNodeDef(parentNodeDef, type, [Survey.cycleOneKey], props)
    const nodeDefsUpdated = await NodeDefManager.insertNodeDef(
      { user: this.user, survey: this.survey, nodeDef: nodeDefParam, system: true },
      this.tx
    )
    Object.assign(this.nodeDefs, nodeDefsUpdated)
    this.incrementProcessedItems()

    let nodeDef = nodeDefsUpdated[NodeDef.getUuid(nodeDefParam)]
    this.nodeDefsByXFormPath.set(path, nodeDef)
    this.originalNamesByNodeDefUuid[NodeDef.getUuid(nodeDef)] = { path, odkName: nodeName, arenaName }

    // logged only now that the attribute's own uuid exists, to satisfy the report table's FK
    this._pushCategoryReportItemIfNeeded({ nodeDef, type, path, bodyControl, categoryMissing })

    nodeDef = await this._applyExpressions({ nodeDef, path, bind })

    return nodeDef
  }

  // Resolves a code-type attribute's category (by itemset-instance id, or by field path) into its
  // NodeDef props, and whether ODK's `select` (multi-select) variant needs `multiple: true` - split out
  // of _insertAttributeNodeDef to keep that function's branching flat (cognitive complexity).
  _buildCodeTypeProps({
    odkType,
    path,
    bodyControl,
    categoriesByKey,
  }: {
    odkType: string | null
    path: string
    bodyControl: XFormBodyControl | null
    categoriesByKey: Record<string, any>
  }): { props: Record<string, any>; categoryMissing: boolean } {
    const categoryKey = bodyControl?.itemsetInstanceId ? `instance:${bodyControl.itemsetInstanceId}` : `field:${path}`
    const category = categoriesByKey?.[categoryKey]

    const props: Record<string, any> = {}
    if (category) {
      props[NodeDef.propKeys.categoryUuid] = Category.getUuid(category)
    }
    if (odkType === 'select') {
      props[NodeDef.propKeys.multiple] = true
    }
    return { props, categoryMissing: !category }
  }

  // Split out of _insertAttributeNodeDef to keep that function's branching flat (cognitive complexity).
  _pushCategoryReportItemIfNeeded({
    nodeDef,
    type,
    path,
    bodyControl,
    categoryMissing,
  }: {
    nodeDef: ArenaAnyNodeDef
    type: string
    path: string
    bodyControl: XFormBodyControl | null
    categoryMissing: boolean
  }) {
    if (categoryMissing) {
      this._pushReportItem({
        nodeDefUuid: NodeDef.getUuid(nodeDef),
        itemType: OdkImportReportItem.itemTypes.missingCategory,
        message: path,
      })
    } else if (type === NodeDef.nodeDefType.code && bodyControl?.hasChoiceFilter) {
      this._pushReportItem({
        nodeDefUuid: NodeDef.getUuid(nodeDef),
        itemType: OdkImportReportItem.itemTypes.choiceFilterNotConverted,
        message: path,
      })
    }
  }

  /**
   * Converts bind.relevant/constraint/calculate/required (if present) and, for whichever convert
   * successfully, updates the just-inserted NodeDef's advanced props in a second call - same
   * insert-then-update-advanced-props shape as collectImport's NodeDefsImportJob. Every attempt
   * (success or failure) is logged as an OdkImportReportItem regardless.
   */
  async _applyExpressions({
    nodeDef,
    path,
    bind,
  }: {
    nodeDef: ArenaAnyNodeDef
    path: string
    bind: XFormBind | null
  }): Promise<ArenaAnyNodeDef> {
    if (!bind) return nodeDef

    const nodeDefUuid = NodeDef.getUuid(nodeDef)
    const survey = this.survey
    const propsAdvanced: Record<string, any> = {}
    const validations: Record<string, any> = {}

    const convertAndReport = async ({ itemType, expression }: { itemType: string; expression: string }) => {
      const converted = await OdkExpressionConverter.convert({
        survey,
        nodeDefCurrent: nodeDef,
        currentXFormPath: path,
        nodeDefsByXFormPath: this.nodeDefsByXFormPath,
        expression,
      })
      this._pushReportItem({ nodeDefUuid, itemType, expression, resolved: Boolean(converted) })
      return converted
    }

    // relevant/constraint/calculate are structurally identical to convert (bind field -> converted
    // expression -> stored in either propsAdvanced or validations) - handled as data instead of 3
    // near-duplicate if-blocks to keep this function's branching flat (cognitive complexity).
    const expressionBindings: {
      bindValue: string | null | undefined
      itemType: string
      apply: (converted: string) => void
    }[] = [
      {
        bindValue: bind.relevant,
        itemType: OdkImportReportItem.itemTypes.relevant,
        apply: (converted) => {
          propsAdvanced[NodeDef.keysPropsAdvanced.applicable] = [
            NodeDefExpression.createExpression({ expression: converted }),
          ]
        },
      },
      {
        bindValue: bind.constraint,
        itemType: OdkImportReportItem.itemTypes.constraint,
        apply: (converted) => {
          validations[NodeDefValidations.keys.expressions] = [
            NodeDefExpression.createExpression({ expression: converted }),
          ]
        },
      },
      {
        bindValue: bind.calculate,
        itemType: OdkImportReportItem.itemTypes.calculate,
        apply: (converted) => {
          propsAdvanced[NodeDef.keysPropsAdvanced.defaultValues] = [
            NodeDefExpression.createExpression({ expression: converted }),
          ]
        },
      },
    ]
    for (const { bindValue, itemType, apply } of expressionBindings) {
      if (!bindValue) continue
      const converted = await convertAndReport({ itemType, expression: bindValue }) // NOSONAR
      if (converted) apply(converted)
    }

    await this._applyRequiredValidation({ nodeDef, requiredRaw: bind.required, validations, convertAndReport })

    if (Object.keys(validations).length > 0) {
      propsAdvanced[NodeDef.keysPropsAdvanced.validations] = validations
    }

    const props = this._getPropsForUnconvertedCalculate({ nodeDef, bind, propsAdvanced })

    if (Object.keys(propsAdvanced).length === 0 && Object.keys(props).length === 0) return nodeDef

    const nodeDefsUpdated = await NodeDefManager.updateNodeDefProps(
      {
        user: this.user,
        survey: this.survey,
        nodeDefUuid,
        parentUuid: NodeDef.getParentUuid(nodeDef),
        props,
        propsAdvanced,
        system: true,
      },
      this.tx
    )
    Object.assign(this.nodeDefs, nodeDefsUpdated)
    const updatedNodeDef = nodeDefsUpdated[nodeDefUuid]
    this.nodeDefsByXFormPath.set(path, updatedNodeDef)
    return updatedNodeDef
  }

  // A calculated attribute is read-only only when its `calculate` was converted into a default value: a read-only
  // attribute without default values cannot be published, so it's left editable (the report lists the expression).
  _getPropsForUnconvertedCalculate({
    nodeDef,
    bind,
    propsAdvanced,
  }: {
    nodeDef: ArenaAnyNodeDef
    bind: XFormBind
    propsAdvanced: Record<string, any>
  }): Record<string, any> {
    const calculateConverted = Boolean(propsAdvanced[NodeDef.keysPropsAdvanced.defaultValues])
    if (!bind.calculate || calculateConverted || !NodeDef.isReadOnly(nodeDef)) return {}
    return { [NodeDef.propKeys.readOnly]: false }
  }

  // ODK's `required` is either a literal (-> Arena "required" flag) or an XPath expression (-> Arena "required if"
  // condition, allowed only for single non-key attributes; otherwise flagged for manual review). Split out of
  // _applyExpressions to keep that function's branching flat (cognitive complexity).
  async _applyRequiredValidation({
    nodeDef,
    requiredRaw,
    validations,
    convertAndReport,
  }: {
    nodeDef: ArenaAnyNodeDef
    requiredRaw: string | null | undefined
    validations: Record<string, any>
    convertAndReport: (params: { itemType: string; expression: string }) => Promise<string | null>
  }): Promise<void> {
    if (!requiredRaw) return
    const trimmed = requiredRaw.trim()
    if (literalTrueValues.has(trimmed)) {
      validations[NodeDefValidations.keys.required] = true
      return
    }
    if (literalFalseValues.has(trimmed)) return

    const itemType = OdkImportReportItem.itemTypes.requiredExpr
    if (!NodeDef.isAttribute(nodeDef) || NodeDef.isMultiple(nodeDef) || NodeDef.isKey(nodeDef)) {
      this._pushReportItem({
        nodeDefUuid: NodeDef.getUuid(nodeDef),
        itemType,
        expression: requiredRaw,
        resolved: false,
      })
      return
    }
    const converted = await convertAndReport({ itemType, expression: requiredRaw })
    if (converted) {
      validations[NodeDefValidations.keys.requiredIf] = [NodeDefExpression.createExpression({ expression: converted })]
    }
  }

  _pushReportItem({
    nodeDefUuid,
    itemType,
    expression = null,
    message = null,
    resolved = false,
  }: {
    nodeDefUuid: ArenaUuid
    itemType: string
    expression?: string | null
    message?: string | null
    resolved?: boolean
  }) {
    this.reportItems.push(
      OdkImportReportItem.newReportItem({
        nodeDefUuid,
        itemType,
        expression,
        message,
        resolved,
      })
    )
  }

  _calculateTotal(primaryInstanceRoot: XmlElement) {
    let count = 0
    XForm.visitPrimaryInstanceNodes(primaryInstanceRoot, () => {
      count += 1
    })
    this.total = count
  }

  get survey() {
    const { context } = this
    // dependency graph generation not necessary here, same as collectImport's NodeDefsImportJob
    return Survey.assocNodeDefsSimple({ nodeDefs: this.nodeDefs })(context.survey)
  }
}
