import { type ArenaAnyNodeDef, Objects } from '@openforis/arena-core'

import * as A from '@core/arena'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import Dropdown from '@webapp/components/form/Dropdown'
import InputChips from '@webapp/components/form/InputChips'
import { LabelWithTooltip } from '@webapp/components/form/LabelWithTooltip'
import { ItemImagesPreview } from '@webapp/components/survey/ItemImages'
import { useI18n } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'

type NodeDefCodeDropdownProps = {
  canEditRecord?: boolean
  edit?: boolean
  entryDataQuery?: boolean
  imagesDisplay?: string
  itemLabelFunction: (...args: any[]) => any
  items: any[] | ((...args: any[]) => any)
  nodeDef: ArenaAnyNodeDef
  onItemAdd: (...args: any[]) => any
  onItemRemove: (...args: any[]) => any
  readOnly?: boolean
  selectedItems?: Record<string, any>[]
}

const NodeDefCodeDropdown = (props: NodeDefCodeDropdownProps) => {
  const {
    canEditRecord = false,
    edit = false,
    entryDataQuery = false,
    imagesDisplay = NodeDefLayout.itemImagesDisplayTypes.none,
    itemLabelFunction,
    items,
    nodeDef,
    onItemAdd,
    onItemRemove,
    readOnly = false,
    selectedItems = [],
  } = props

  const i18n = useI18n()

  const autocomplete = typeof items === 'function'
  const entryDisabled = edit || !canEditRecord || readOnly

  const disabled = A.isEmpty(items)
  const minCharactersToAutocomplete = autocomplete ? 1 : 0
  const imagesVisible = imagesDisplay !== NodeDefLayout.itemImagesDisplayTypes.none && !edit

  // option with the thumbnail of the item main image (if any)
  const renderLabelWithImage = ({ data }) => (
    <span className="survey-form__node-def-code-option">
      <ItemImagesPreview item={data} itemLabel={data.label} size={22} />
      <LabelWithTooltip className="dropdown-option__label" label={data.label} />
    </span>
  )

  return (
    <div className="survey-form__node-def-code">
      {NodeDef.isMultiple(nodeDef) && !edit && !entryDataQuery ? (
        <InputChips
          readOnly={entryDisabled}
          items={items}
          disabled={disabled}
          itemKey="uuid"
          itemLabel={itemLabelFunction}
          minCharactersToAutocomplete={minCharactersToAutocomplete}
          selection={selectedItems}
          onItemAdd={onItemAdd}
          onItemRemove={onItemRemove}
          renderItemLabel={imagesVisible ? renderLabelWithImage : undefined}
        />
      ) : (
        <Dropdown
          disabled={disabled}
          itemValue="uuid"
          itemLabel={itemLabelFunction}
          items={items}
          minCharactersToAutocomplete={minCharactersToAutocomplete}
          onChange={(item) => {
            // NB: onItemRemove is not possible?
            if (item) onItemAdd(item)
            else onItemRemove(item)
          }}
          placeholder={autocomplete ? i18n.t('surveyForm:nodeDefCode.typeCodeOrLabel') : undefined}
          renderOptionLabel={imagesVisible ? renderLabelWithImage : undefined}
          renderSelectedLabel={imagesVisible ? renderLabelWithImage : undefined}
          readOnly={entryDisabled}
          selection={Objects.isEmpty(selectedItems) ? null : A.head(selectedItems)}
          testId={TestId.surveyForm.codeInputDropdown(NodeDef.getName(nodeDef))}
        />
      )}
    </div>
  )
}

export default NodeDefCodeDropdown
