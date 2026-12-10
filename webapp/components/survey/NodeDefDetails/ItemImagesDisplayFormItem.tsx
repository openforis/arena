import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import { ButtonGroup } from '@webapp/components/form'
import { FormItem } from '@webapp/components/form/Input'
import { useSurveyCycleKey } from '@webapp/store/survey'

import { State } from './store'

type ItemImagesDisplayFormItemProps = {
  state: Record<string, any>
  Actions: Record<string, any>
  readOnly: boolean
}

// how the images of the category items / taxa are shown in data entry
export const ItemImagesDisplayFormItem = (props: ItemImagesDisplayFormItemProps) => {
  const { state, Actions, readOnly } = props

  const surveyCycleKey = useSurveyCycleKey()
  const nodeDef = State.getNodeDef(state)

  const tilesAvailable =
    NodeDef.isCode(nodeDef) &&
    NodeDefLayout.getRenderType(surveyCycleKey)(nodeDef) === NodeDefLayout.renderType.checkbox

  const items = [
    NodeDefLayout.itemImagesDisplayTypes.none,
    NodeDefLayout.itemImagesDisplayTypes.thumbnails,
    ...(tilesAvailable ? [NodeDefLayout.itemImagesDisplayTypes.tiles] : []),
  ].map((key) => ({ key, label: `nodeDefEdit:itemImagesDisplay.${key}` }))

  const selected = NodeDefLayout.getItemImagesDisplay(surveyCycleKey)(nodeDef)
  const selectedItemKey =
    selected === NodeDefLayout.itemImagesDisplayTypes.tiles && !tilesAvailable
      ? NodeDefLayout.itemImagesDisplayTypes.thumbnails
      : selected

  const info = NodeDef.isCode(nodeDef)
    ? 'nodeDefEdit:itemImagesDisplay.infoCategoryItems'
    : 'nodeDefEdit:itemImagesDisplay.infoTaxa'

  return (
    <FormItem label="nodeDefEdit:itemImagesDisplay.label" info={info}>
      <ButtonGroup
        disabled={readOnly}
        selectedItemKey={selectedItemKey}
        onChange={(value) => Actions.setLayoutProp({ state, key: NodeDefLayout.keys.itemImagesDisplay, value })}
        items={items}
      />
    </FormItem>
  )
}
