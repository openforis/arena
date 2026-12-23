import type { ArenaUuid } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import { objectToFormData } from '@webapp/service/api/utils/apiUtils'

export type ScreenshotFileValue = Record<string, string | number>

export type ScreenshotNodeChangeInput = {
  nodes: any[]
  recordUuid: ArenaUuid
  parentUuid: ArenaUuid // node uuid of the entity holding the location attribute of the plot
  entityDefUuid: ArenaUuid // the plot entity definition
  attributeDefUuid: ArenaUuid
  attributeParentDefUuid: ArenaUuid
  attributeMultiple: boolean
  rowParentDefUuid?: ArenaUuid | null // the attribute is in a multiple entity: a new row is created under this entity
  value: ScreenshotFileValue
}

export type ScreenshotNodeChange = {
  ok: boolean
  errorKey?: 'plotNotFound' | 'notApplicable'
  kind?: 'create' | 'update' | 'createRow' // createRow: node is the new entity row, sent first without the file
  node?: any
  replacedFileName?: string | null
}

/**
 * Builds the value of a file attribute holding the screenshot.
 * @param {object} params - The parameters.
 * @param {string} params.fileUuid - New file uuid.
 * @param {number} params.fileSize - File size in bytes.
 * @returns {ScreenshotFileValue} The node value.
 */
export const buildScreenshotFileValue = ({
  fileUuid,
  fileName,
  fileSize,
}: {
  fileUuid: ArenaUuid
  fileName: string
  fileSize: number
}): ScreenshotFileValue => ({
  [Node.valuePropsFile.fileUuid]: fileUuid,
  [Node.valuePropsFile.fileName]: fileName,
  [Node.valuePropsFile.fileSize]: fileSize,
})

/**
 * Finds a node, or its nearest ancestor, of the specified definition.
 * @param {object} params - The parameters.
 * @param {Map<string, object>} params.nodesByUuid - Record nodes by uuid.
 * @param {string} params.startUuid - Uuid of the node to start from.
 * @param {string} params.nodeDefUuid - Definition to look for.
 * @returns {object|null} The node, or null when not found.
 */
const findSelfOrAncestorOfDef = ({
  nodesByUuid,
  startUuid,
  nodeDefUuid,
}: {
  nodesByUuid: Map<ArenaUuid, any>
  startUuid: ArenaUuid
  nodeDefUuid: ArenaUuid
}): any => {
  let current = nodesByUuid.get(startUuid) ?? null
  let steps = 0
  // the step limit protects against a malformed parent chain
  while (current && steps <= nodesByUuid.size) {
    if (Node.getNodeDefUuid(current) === nodeDefUuid) return current
    current = nodesByUuid.get(Node.getParentUuid(current)) ?? null
    steps += 1
  }
  return null
}

/**
 * Finds the entity node that holds the image attribute: the plot itself or one of its descendant single entities.
 * @param {object} params - The parameters.
 * @param {Map<string, object>} params.nodesByUuid - Record nodes by uuid.
 * @param {object} params.plotNode - The plot entity node.
 * @param {string} params.attributeParentDefUuid - Definition of the entity holding the attribute.
 * @returns {object|null} The parent node, or null when not found.
 */
const findAttributeParentNode = ({
  nodes,
  nodesByUuid,
  plotNode,
  attributeParentDefUuid,
}: {
  nodes: any[]
  nodesByUuid: Map<ArenaUuid, any>
  plotNode: any
  attributeParentDefUuid: ArenaUuid
}): any => {
  if (Node.getNodeDefUuid(plotNode) === attributeParentDefUuid) return plotNode
  // descendant of the plot: its ancestor with the plot node def (found going up the parent uuids) is the plot
  const isPlotDescendant = (node: any): boolean =>
    findSelfOrAncestorOfDef({
      nodesByUuid,
      startUuid: Node.getParentUuid(node),
      nodeDefUuid: Node.getNodeDefUuid(plotNode),
    }) === plotNode
  return nodes.find((node) => Node.getNodeDefUuid(node) === attributeParentDefUuid && isPlotDescendant(node)) ?? null
}

/**
 * Builds the node to send: an update of the existing single attribute, a new attribute node, or a new entity row
 * when the attribute is in a multiple entity (see buildRowAttributeNode for the second step).
 * @param {ScreenshotNodeChangeInput} input - The record nodes, the plot and the attribute.
 * @returns {ScreenshotNodeChange} The change, or an error key when the plot is not in the record or the attribute is not applicable.
 */
export const buildScreenshotNodeChange = (input: ScreenshotNodeChangeInput): ScreenshotNodeChange => {
  const {
    nodes,
    recordUuid,
    parentUuid,
    entityDefUuid,
    attributeDefUuid,
    attributeParentDefUuid,
    attributeMultiple,
    rowParentDefUuid = null,
    value,
  } = input
  const nodesByUuid = new Map(nodes.map((node) => [Node.getUuid(node), node]))
  const plotNode = findSelfOrAncestorOfDef({ nodesByUuid, startUuid: parentUuid, nodeDefUuid: entityDefUuid })
  if (plotNode && rowParentDefUuid) {
    const rowParentNode = findAttributeParentNode({
      nodes,
      nodesByUuid,
      plotNode,
      attributeParentDefUuid: rowParentDefUuid,
    })
    if (!rowParentNode) return { ok: false, errorKey: 'plotNotFound' }
    const row = Node.newNode(attributeParentDefUuid, recordUuid, rowParentNode)
    return { ok: true, kind: 'createRow', node: row, replacedFileName: null }
  }
  const parentNode = plotNode ? findAttributeParentNode({ nodes, nodesByUuid, plotNode, attributeParentDefUuid }) : null
  if (!parentNode) return { ok: false, errorKey: 'plotNotFound' }
  // the server does not refuse a value in a non-applicable attribute; for a new row it decides on the new row itself
  if (!Node.isChildApplicable(attributeDefUuid)(parentNode)) return { ok: false, errorKey: 'notApplicable' }

  const parentNodeUuid = Node.getUuid(parentNode)
  const existing = attributeMultiple
    ? null
    : (nodes.find(
        (node) => Node.getNodeDefUuid(node) === attributeDefUuid && Node.getParentUuid(node) === parentNodeUuid
      ) ?? null)
  if (existing) {
    const existingFileUuid = Node.getFileUuid(existing)
    return {
      ok: true,
      kind: 'update',
      node: { ...existing, [Node.keys.value]: value },
      replacedFileName: existingFileUuid ? Node.getFileName(existing) || existingFileUuid : null,
    }
  }
  return {
    ok: true,
    kind: 'create',
    node: Node.newNode(attributeDefUuid, recordUuid, parentNode, value),
    replacedFileName: null,
  }
}

/**
 * Builds the attribute node of a new entity row: the empty attribute the server created with the row gets the file,
 * else (multiple attribute) a new attribute node is created in the row.
 * @param {object} params - The parameters.
 * @param {Record<string, any>} params.updatedNodes - Nodes the server sent back after creating the row.
 * @param {object} params.rowNode - The new entity row.
 * @param {string} params.attributeDefUuid - The image attribute definition.
 * @param {ScreenshotFileValue} params.value - The file value.
 * @returns {object} The attribute node to send with the file.
 */
export const buildRowAttributeNode = ({
  updatedNodes,
  rowNode,
  attributeDefUuid,
  value,
}: {
  updatedNodes: Record<string, any>
  rowNode: any
  attributeDefUuid: ArenaUuid
  value: ScreenshotFileValue
}): any => {
  const rowUuid = Node.getUuid(rowNode)
  const created = Object.values(updatedNodes).find(
    (node) =>
      Node.getNodeDefUuid(node) === attributeDefUuid && Node.getParentUuid(node) === rowUuid && !Node.getFileUuid(node)
  )
  return created
    ? { ...created, [Node.keys.value]: value }
    : Node.newNode(attributeDefUuid, Node.getRecordUuid(rowNode), rowNode, value)
}

/**
 * Builds the multipart body of POST /api/survey/:surveyId/record/:recordUuid/node.
 * @param {object} params - The parameters.
 * @param {object} params.node - The node to persist.
 * @param {number} params.timezoneOffset - The browser time zone offset (Dates.getTimezoneOffset()).
 * @param {string} params.lang - The UI language.
 * @param {Blob|null} [params.file] - The image (none for a new entity row).
 */
export const buildNodeFormData = ({
  node,
  cycle,
  timezoneOffset,
  lang,
  file,
  fileName,
}: {
  node: unknown
  cycle: string
  timezoneOffset: number
  lang: string
  file?: Blob | null
  fileName?: string
}): FormData =>
  objectToFormData({
    node: JSON.stringify(node),
    cycle,
    draft: false,
    timezoneOffset,
    lang,
    // a File (not a bare Blob) so that the upload keeps its name
    ...(file ? { file: new File([file], fileName ?? '', { type: file.type }) } : {}),
  })
