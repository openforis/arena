import type { ArenaUuid } from '@openforis/arena-core'

import * as A from '@core/arena'

import * as DateUtils from './dateUtils'
import * as StringUtils from './stringUtils'

export const keys = {
  authGroups: 'authGroups',
  cycle: 'cycle',
  dateCreated: 'dateCreated',
  dateModified: 'dateModified',
  draft: 'draft',
  extra: 'extra',
  id: 'id',
  index: 'index',
  name: 'name',
  nodeDefUuid: 'nodeDefUuid',
  parentUuid: 'parentUuid',
  props: 'props',
  propsDraft: 'propsDraft',
  published: 'published',
  uuid: 'uuid',
  temporary: 'temporary', // True when the object has been created but not persisted yet
} as const

export const keysProps = {
  descriptions: 'descriptions',
  labels: 'labels',
  cycles: 'cycles',
  extra: 'extra',
} as const

type ObjectType = Record<string, unknown> | object

// ====== READ
export const getId = A.prop(keys.id)
export const getUuid = (obj: any): ArenaUuid | null => A.propOr(null, keys.uuid)(obj)

export const getProps = A.propOr({}, keys.props)
export const getPropsDraft = A.propOr({}, keys.propsDraft)
export const getProp = <T>(prop: string, defaultTo: unknown = null): ((obj: ObjectType) => T) => {
  const path = prop.split('.')
  return (obj) => A.pathOr(defaultTo, path, getProps(obj))
}
export const isKeyTrue =
  (key: string) =>
  (obj: ObjectType): boolean =>
    !!A.propOr(false, key)(obj)
export const isPropTrue =
  (prop: string) =>
  (obj: ObjectType): boolean =>
    !!getProp(prop)(obj)

export const getParentUuid = A.propOr(null, keys.parentUuid)

export const getLabels = (obj: ObjectType): Record<string, string> =>
  getProp<Record<string, string>>(keysProps.labels, {})(obj)
export const getLabel = (lang: string, defaultTo: unknown = null) => A.pipe(getLabels, A.propOr(defaultTo, lang))

export const getDescriptions = (obj: ObjectType): Record<string, string> =>
  getProp<Record<string, string>>(keysProps.descriptions, {})(obj)
export const getDescription = (lang: string, defaultTo: unknown = null) =>
  A.pipe(getDescriptions, A.propOr(defaultTo, lang))

export const getExtra = getProp(keysProps.extra, {})
export const getExtraProp = (extraPropKey: string) => A.pipe(getExtra, A.propOr(null, extraPropKey))

export const getDate =
  (prop: string) =>
  (obj: ObjectType): Date | null =>
    A.pipe(A.propOr(null, prop), A.unless(A.isNil, DateUtils.parseISO))(obj)
export const getDateCreated = getDate(keys.dateCreated)
export const getDateModified = getDate(keys.dateModified)

export const getCycle = A.prop(keys.cycle)
export const getCycles = getProp(keysProps.cycles, [])
export const getIndex = A.pipe(A.propOr(0, keys.index), Number)
export const getNodeDefUuid = A.prop(keys.nodeDefUuid)
export const getAuthGroups = A.propOr([], keys.authGroups)

export const isTemporary = isKeyTrue(keys.temporary)
export const isPublished = isKeyTrue(keys.published)
export const isDraft = isKeyTrue(keys.draft)

// ====== CHECK
const isBlank = (value: unknown): boolean =>
  value === null || value === undefined || A.isEmpty(value) || StringUtils.isBlank(value)
export const isEqual =
  (other: ObjectType) =>
  (self: ObjectType): boolean =>
    getUuid(other) === getUuid(self)

// ===== Props

export const getPropsDiff =
  (other: ObjectType) =>
  (obj: ObjectType): Record<string, unknown> => {
    const propsSelf = getProps(obj) as Record<string, unknown>
    const propsOther = getProps(other) as Record<string, unknown>
    return A.fromPairs(A.difference(A.toPairs(propsOther), A.toPairs(propsSelf)))
  }

// ===== UPDATE
export const assocIndex = A.assoc(keys.index)

export const mergeProps =
  (props: Record<string, unknown>) =>
  (obj: ObjectType): ObjectType =>
    A.pipe(getProps, A.mergeLeft(props), (propsUpdate: Record<string, unknown>) =>
      A.assoc(keys.props, propsUpdate, obj)
    )(obj)

export const setProp = (key: string, value: unknown) => A.assocPath([keys.props, key], value)

export const dissocProp = (key: string) => A.dissocPath([keys.props, key])

export const setInPath =
  (pathArray: string[], value: unknown, includeEmpty: boolean = true) =>
  (obj: Record<string, unknown>): Record<string, unknown> => {
    if (!includeEmpty && isBlank(value)) {
      return obj
    }

    let objCurrent: any = obj
    for (let index = 0; index < pathArray.length; index++) {
      const pathPart = pathArray[index]
      if (index === pathArray.length - 1) {
        objCurrent[pathPart] = value
      } else {
        if (!Object.hasOwn(objCurrent, pathPart)) {
          objCurrent[pathPart] = {}
        }

        objCurrent = objCurrent[pathPart]
      }
    }
    return obj
  }

export const assocLabels = (labels: Record<string, unknown>) => setProp(keysProps.labels, labels)

export const dissocTemporary = A.unless(A.isNil, A.dissoc(keys.temporary))

export const keepNonEmptyProps = (obj: Record<string, unknown>): Record<string, unknown> =>
  Object.entries(obj).reduce((acc: Record<string, unknown>, [key, value]) => {
    if (!isBlank(value)) {
      acc[key] = value
    }
    return acc
  }, {})

// ====== UTILS / uuid
const _getProp =
  (propNameOrExtractor: string | ((item: any) => unknown)) =>
  (item: any): unknown =>
    typeof propNameOrExtractor === 'string' ? A.path(propNameOrExtractor.split('.'))(item) : propNameOrExtractor(item)

export const toIndexedObj = (
  array: any[],
  propNameOrExtractor: string | ((item: any) => unknown)
): Record<string, any> =>
  array.reduce((acc: Record<string, any>, item) => {
    const prop = _getProp(propNameOrExtractor)(item)
    acc[prop as string] = item
    return acc
  }, {})

export const toUuidIndexedObj = A.partialRight(toIndexedObj, [keys.uuid])

export const groupByProps =
  (...propNamesOrExtractors: Array<string | ((item: any) => unknown)>) =>
  (items: any[]): Record<string, unknown> =>
    items.reduce((acc: Record<string, unknown>, item) => {
      const props = propNamesOrExtractors.map((propNameOrExtractor) => _getProp(propNameOrExtractor)(item))
      let itemsPartial: any = A.path(props as string[])(acc)
      if (!itemsPartial) {
        itemsPartial = []
      }
      itemsPartial.push(item)
      setInPath(props as string[], itemsPartial)(acc)
      return acc
    }, {})

export const groupByProp = groupByProps

export const clone = (obj: any): any => (A.isNil(obj) ? obj : structuredClone(obj))

export const getPropsAndPropsDraft =
  ({ backup = false } = {}) =>
  (obj: ObjectType): { props: Record<string, any>; propsDraft: Record<string, any> } => {
    // if not backup, keep published props empty (consider only propsDraft)
    // if backup, keep both props and propsDraft
    const props = getProps(obj)
    const propsDraft = getPropsDraft(obj)
    return {
      props: backup ? props : {},
      propsDraft: backup ? propsDraft : { ...props, ...propsDraft },
    }
  }

export const getPropsAndPropsDraftCombined = (obj: ObjectType): Record<string, unknown> => ({
  ...getProps(obj),
  ...getPropsDraft(obj),
})

/**
 * Returns the entries of both the published and the draft props (both stored when importing a backup).
 * @returns The [key, value] entries of the props followed by the ones of the draft props.
 */
export const getPropsAndPropsDraftEntries = (obj: ObjectType): [string, unknown][] => [
  ...Object.entries(getProps(obj) ?? {}),
  ...Object.entries(getPropsDraft(obj) ?? {}),
]
