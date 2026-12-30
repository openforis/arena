import { useCallback, useRef, useState } from 'react'

import * as Node from '@core/record/node'
import * as StringUtils from '@core/stringUtils'
import { Input } from '@webapp/components/form/Input'

import NodeDefTaxonAutocompleteDialog from './NodeDefTaxonAutocompleteDialog'

const NodeDefTaxonInputField = (props) => {
  const {
    autocompleteSourceElement = null, // Used as sourceElement for the autocompleteDialog when rendered in tableBody
    canEditRecord = false,
    draft = false,
    edit = false,
    entryDataQuery,
    field = Node.valuePropsTaxon.code,
    id = null,
    nodeDef,
    onChangeTaxon = null, // Function to call when the taxon value changed
    onChangeSelectionField = null, // Function to call when local selection changes
    parentNode,
    placeholder,
    readOnly = false,
    selection = {
      [Node.valuePropsTaxon.code]: '',
      [Node.valuePropsTaxon.scientificName]: '',
      [Node.valuePropsTaxon.vernacularName]: '',
    },
  } = props

  const entryDisabled = edit || !canEditRecord || readOnly

  const inputRef = useRef(null)
  const [autocompleteOpened, setAutocompleteOpened] = useState(false)
  const [autocompleteValue, setAutocompleteValue] = useState('')

  const onChangeInput = useCallback(
    (value) => {
      onChangeSelectionField(field, value)
      setAutocompleteValue(value)
      setAutocompleteOpened(!StringUtils.isBlank(value))
    },
    [field, onChangeSelectionField]
  )

  const onItemSelectAutocomplete = useCallback(
    (taxon) => {
      setAutocompleteOpened(false)
      onChangeTaxon(taxon)
    },
    [onChangeTaxon]
  )

  return (
    <>
      <Input
        id={id}
        ref={inputRef}
        disabled={entryDisabled}
        readOnly={edit}
        placeholder={placeholder}
        value={selection[field]}
        onChange={onChangeInput}
      />

      {autocompleteOpened && (
        <NodeDefTaxonAutocompleteDialog
          autocompleteSourceElement={autocompleteSourceElement}
          draft={draft}
          entryDataQuery={entryDataQuery}
          field={field}
          fieldValue={autocompleteValue}
          nodeDef={nodeDef}
          inputRef={inputRef}
          onItemSelect={onItemSelectAutocomplete}
          onClose={onItemSelectAutocomplete}
          parentNode={parentNode}
        />
      )}
    </>
  )
}

export default NodeDefTaxonInputField
