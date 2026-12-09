import type { ItemImagesSettings } from '@core/survey/itemImage'
import * as ItemImageUtils from '@core/survey/itemImage'
import { Dropdown } from '@webapp/components/form'
import { FormItem } from '@webapp/components/form/Input'
import { useI18nT } from '@webapp/store/system'

type ItemImagesSettingsEditorProps = {
  list: unknown // category or taxonomy
  onChange: (settings: ItemImagesSettings) => void
  readOnly?: boolean
}

const maxCountItems = Array.from({ length: ItemImageUtils.maxCountLimit }, (_, index) => ({
  key: String(index + 1),
  label: String(index + 1),
}))

// settings of the images of the items of a category or taxonomy (quality of the resized images, max images per item)
export const ItemImagesSettingsEditor = (props: ItemImagesSettingsEditorProps) => {
  const { list, onChange, readOnly = false } = props
  const t = useI18nT()

  const settings = ItemImageUtils.getSettings(list)
  const quality = ItemImageUtils.getQuality(list)
  const maxCount = ItemImageUtils.getMaxCount(list)
  const qualityItems = Object.values(ItemImageUtils.qualities).map((key) => ({
    key,
    label: t(`itemImages.qualities.${key}`),
  }))

  return (
    <div className="item-images-settings-editor">
      <FormItem label="itemImages.quality">
        <Dropdown
          clearable={false}
          items={qualityItems}
          itemValue="key"
          itemLabel="label"
          onChange={(item) => item && onChange({ ...settings, quality: item.key })}
          readOnly={readOnly}
          selection={qualityItems.find((item) => item.key === quality)}
          searchable={false}
        />
      </FormItem>
      <FormItem label="itemImages.maxCount">
        <Dropdown
          clearable={false}
          items={maxCountItems}
          itemValue="key"
          itemLabel="label"
          onChange={(item) => item && onChange({ ...settings, maxCount: Number(item.key) })}
          readOnly={readOnly}
          selection={maxCountItems.find((item) => item.key === String(maxCount))}
          searchable={false}
        />
      </FormItem>
    </div>
  )
}
