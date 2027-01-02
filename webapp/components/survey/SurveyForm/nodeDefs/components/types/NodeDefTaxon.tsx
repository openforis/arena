import './NodeDefTaxon.scss'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { connect } from 'react-redux'

import type { ArenaAnyNodeDef, ArenaRecordNode } from '@openforis/arena-core'

import * as A from '@core/arena'
import * as Node from '@core/record/node'
import * as NodeRefData from '@core/record/nodeRefData'
import * as StringUtils from '@core/stringUtils'
import * as ItemImageUtils from '@core/survey/itemImage'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import * as Taxon from '@core/survey/taxon'
import { FormItem } from '@webapp/components/form/Input'
import { ItemImagesPreview } from '@webapp/components/survey/ItemImages'
import * as NodeDefUIProps from '@webapp/components/survey/SurveyForm/nodeDefs/nodeDefUIProps'
import { SurveyState, useSurveyCycleKey, useSurveyPreferredLang } from '@webapp/store/survey'
import { TestId } from '@webapp/utils/testId'
import type { NodeDefComponentProps } from '../nodeDefComponentProps'
import NodeDefErrorBadge from '../NodeDefErrorBadge'
import NodeDeleteButton from '../NodeDeleteButton'

import NodeDefTaxonInputField from './NodeDefTaxonInputField'

const { code, scientificName, vernacularName, vernacularNameUuid, taxonUuid } = Node.valuePropsTaxon

const selectionDefault = {
  [code]: '',
  [scientificName]: '',
  [vernacularName]: '',
}

type NodeDefTaxonProps = NodeDefComponentProps & {
  draft?: boolean
  node?: ArenaRecordNode
  surveyId: number | string
}

const NodeDefTaxon = (props: NodeDefTaxonProps) => {
  const {
    surveyId,
    nodeDef,
    node,
    parentNode,
    edit,
    draft,
    renderType,
    canEditRecord,
    readOnly,
    updateNode,
    entryDataQuery,
  } = props

  const [selection, setSelection] = useState(selectionDefault)
  const elementRef = useRef(null)

  const lang = useSurveyPreferredLang()
  const surveyCycleKey = useSurveyCycleKey()
  const taxonRefData = edit ? null : NodeRefData.getTaxon(node)
  const visibleFields = useMemo(() => NodeDef.getVisibleFields(nodeDef), [nodeDef])

  const updateSelectionFromNode = useCallback(() => {
    const unkOrUnl = taxonRefData && Taxon.isUnkOrUnlTaxon(taxonRefData)
    const selectionUpdate = taxonRefData
      ? {
          [code]: Taxon.getCode(taxonRefData),
          [scientificName]: unkOrUnl ? Node.getScientificName(node) : Taxon.getScientificName(taxonRefData),
          [vernacularName]: unkOrUnl ? Node.getVernacularName(node) : A.defaultTo('', taxonRefData[vernacularName]),
        }
      : selectionDefault

    setSelection(selectionUpdate)
  }, [node, taxonRefData])

  const updateNodeValue = useCallback(
    (nodeValue, taxon = null) => updateNode(nodeDef, node, nodeValue, null, {}, { [NodeRefData.keys.taxon]: taxon }),
    [node, nodeDef, updateNode]
  )

  const onChangeTaxon = useCallback(
    (selectedTaxon) => {
      if (
        selectedTaxon &&
        (!Taxon.isEqual(selectedTaxon)(taxonRefData) ||
          Taxon.getVernacularNameUuid(selectedTaxon) !== Taxon.getVernacularNameUuid(taxonRefData))
      ) {
        const nodeValue = {
          [taxonUuid]: Taxon.getUuid(selectedTaxon),
        }
        if (Taxon.isUnkOrUnlTaxon(selectedTaxon)) {
          if (selection[scientificName]) {
            nodeValue[scientificName] = selection[scientificName]
          }
          if (selection[vernacularName]) {
            nodeValue[vernacularName] = selection[vernacularName]
          }
        }
        if (Taxon.getVernacularNameUuid(selectedTaxon)) {
          nodeValue[vernacularNameUuid] = Taxon.getVernacularNameUuid(selectedTaxon)
        }

        updateNodeValue(nodeValue, selectedTaxon)
      } else {
        // Reset to last node value
        updateSelectionFromNode()
      }
    },
    [selection, taxonRefData, updateNodeValue, updateSelectionFromNode]
  )

  const onChangeSelectionField = useCallback(
    (field, value) => {
      if (StringUtils.isBlank(value)) {
        if (Node.isPlaceholder(node) || Node.isValueBlank(node)) {
          setSelection(selectionDefault)
        } else if (field === vernacularName && selection[code] === Taxon.unlistedCode) {
          // If current code is UNL and vernacular name is reset, do not clear node value
          updateNodeValue({ ...Node.getValue(node), [field]: value }, taxonRefData)
        } else {
          // Clear node value
          updateNodeValue({})
        }
      } else if (field !== code && selection[code] === Taxon.unlistedCode) {
        // If input field is not code and current code is UNL, update node value field
        updateNodeValue({ ...Node.getValue(node), [field]: value }, taxonRefData)
      } else {
        setSelection({ ...selectionDefault, [field]: value })
      }
    },
    [node, selection, taxonRefData, updateNodeValue]
  )

  useEffect(() => {
    if (!edit) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- keeps the selection in sync with the node
      updateSelectionFromNode()
    }
  }, [
    edit,
    updateSelectionFromNode,
    Taxon.getUuid(taxonRefData),
    Taxon.getVernacularNameUuid(taxonRefData),
    Node.getScientificName(node),
    Node.getVernacularName(node),
  ])

  // Keep the reference label separate from the scientific name recorded in the field.
  const unlistedLabel =
    taxonRefData && Taxon.isUnlistedTaxon(taxonRefData) ? Taxon.getScientificName(taxonRefData) : undefined
  const isTableBody = renderType === NodeDefLayout.renderType.tableBody
  const imagesVisible =
    !edit && NodeDefLayout.getItemImagesDisplay(surveyCycleKey)(nodeDef) !== NodeDefLayout.itemImagesDisplayTypes.none
  const withImage = imagesVisible && !!taxonRefData && ItemImageUtils.getImages(taxonRefData).length > 0
  const className = isTableBody
    ? 'survey-form__node-def-table-cell-taxon survey-form__node-def-table-cell-composite'
    : 'survey-form__node-def-taxon'

  // eslint-disable-next-line react-hooks/refs -- refs are read while rendering the fields (pre-existing)
  const fields = visibleFields.map((field) => {
    const inputField = (
      <NodeDefTaxonInputField
        id={TestId.surveyForm.taxonField(NodeDef.getName(nodeDef), field)}
        key={field}
        surveyId={surveyId}
        nodeDef={nodeDef}
        parentNode={parentNode}
        edit={edit}
        entryDataQuery={entryDataQuery}
        draft={draft}
        canEditRecord={canEditRecord}
        readOnly={readOnly}
        field={field}
        selection={selection}
        placeholder={field === scientificName ? unlistedLabel : undefined}
        onChangeTaxon={onChangeTaxon}
        onChangeSelectionField={onChangeSelectionField}
        autocompleteSourceElement={isTableBody ? elementRef.current : null}
      />
    )

    if (isTableBody) {
      return (
        <div key={field} style={{ flex: NodeDefUIProps.getTableColumnFlex(field)(nodeDef) }}>
          {inputField}
        </div>
      )
    }
    const fieldLabelKey =
      (field === vernacularName ? NodeDef.getVernacularNameLabel(lang)(nodeDef) : null) ||
      `surveyForm:nodeDefTaxon.${field}`
    return (
      <FormItem key={field} label={fieldLabelKey}>
        {inputField}
      </FormItem>
    )
  })

  const image = withImage && (
    <ItemImagesPreview
      className="survey-form__node-def-taxon-image"
      item={taxonRefData}
      itemLabel={Taxon.getScientificName(taxonRefData)}
      size={isTableBody ? 24 : 96}
    />
  )

  if (withImage && !isTableBody) {
    // the image wraps below the fields when the attribute is too narrow
    return (
      <div className="survey-form__node-def-taxon with-image" ref={elementRef}>
        <div className="survey-form__node-def-taxon-fields">{fields}</div>
        {image}
      </div>
    )
  }

  return (
    <div className={className} ref={elementRef}>
      {fields}
      {image}
    </div>
  )
}

const mapStateToProps = (state, props) => {
  const surveyId = SurveyState.getSurveyId(state)
  const { nodeDef, edit, preview, node, nodes } = props

  return {
    taxonomyUuid: NodeDef.getTaxonomyUuid(nodeDef),
    surveyId,
    draft: preview,
    node: edit ? null : (node ?? nodes[0]),
  }
}

const NodeDefTaxonConnected = connect(mapStateToProps)(NodeDefTaxon)

type MultipleTaxonInputProps = Omit<NodeDefTaxonProps, 'surveyId'> & {
  canDeleteNode?: boolean
  canEditRecord?: boolean
  nodeDef: ArenaAnyNodeDef
  nodes?: ArenaRecordNode[]
  parentNode?: ArenaRecordNode
}

const MultipleTaxonInput = (props: MultipleTaxonInputProps) => {
  const { canDeleteNode = false, canEditRecord = false, nodeDef, nodes = [], parentNode = null } = props

  // a single wrapper: the multiple attribute container makes its first child the scrollable area
  return (
    <div>
      {nodes.map((node) =>
        !Node.isPlaceholder(node) || canEditRecord ? (
          <div key={Node.getUuid(node)} className="survey-form__node-def-taxon-multiple-item">
            <NodeDefErrorBadge nodeDef={nodeDef} parentNode={parentNode} node={node} />
            {/* fields with their labels also in the edit dialog of a table cell (renderType tableBody) */}
            <NodeDefTaxonConnected {...props} node={node} renderType={null} />
            {!Node.isPlaceholder(node) && canDeleteNode && <NodeDeleteButton nodeDef={nodeDef} node={node} />}
          </div>
        ) : null
      )}
    </div>
  )
}

type NodeDefTaxonSwitchProps = Omit<NodeDefTaxonProps, 'surveyId'> & {
  nodes?: ArenaRecordNode[]
}

const NodeDefTaxonSwitch = (props: NodeDefTaxonSwitchProps) => {
  const { edit, entryDataQuery, nodeDef } = props

  return !edit && !entryDataQuery && NodeDef.isMultiple(nodeDef) ? (
    <MultipleTaxonInput {...props} />
  ) : (
    <NodeDefTaxonConnected {...props} />
  )
}

export default NodeDefTaxonSwitch
