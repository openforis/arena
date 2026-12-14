import './ImportTemplateButton.scss'

import { useState } from 'react'

import { FileFormats } from '@core/fileFormats'
import { AppIcon } from '@webapp/components/AppIcon'
import { Button, ButtonDownload } from '@webapp/components/buttons'
import { ButtonGroup, Checkbox } from '@webapp/components/form'
import { FormItem } from '@webapp/components/form/Input'
import { Popover } from '@webapp/components/ui'

const i18nPrefix = 'importTemplate'

const fileFormatItems = [FileFormats.csv, FileFormats.xlsx].map((fileFormat) => ({
  key: fileFormat,
  label: `${i18nPrefix}.fileFormats.${fileFormat}`,
}))

export type ImportTemplateType = {
  key: string
  label: string
  // the template can include the item images (ZIP file)
  withImagesAvailable?: boolean
}

export type ImportTemplateOptions = { fileFormat: string; templateType: string; withImages: boolean }

type ImportTemplateButtonProps = {
  getRequestParams: (options: ImportTemplateOptions) => Record<string, unknown>
  href: string
  templateTypeInfo: string
  // the first one is selected by default
  templateTypes: ImportTemplateType[]
  testId?: string
}

/**
 * Button opening the options of an import template (file format, template type, images) and downloading it.
 */
export const ImportTemplateButton = (props: ImportTemplateButtonProps) => {
  const { getRequestParams, href, templateTypeInfo, templateTypes, testId } = props

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  const [fileFormat, setFileFormat] = useState<string>(FileFormats.xlsx)
  const [templateTypeKey, setTemplateTypeKey] = useState(templateTypes[0].key)
  const [withImagesSelected, setWithImagesSelected] = useState(false)

  const templateType = templateTypes.find((type) => type.key === templateTypeKey)
  const withImagesAvailable = templateType?.withImagesAvailable ?? false
  const withImages = withImagesAvailable && withImagesSelected

  const close = () => setAnchorEl(null)

  return (
    <>
      <Button
        className="button-menu__button"
        iconName="download"
        iconSize={16}
        label="dataImportView:templateForImport"
        onClick={(event) => setAnchorEl(event.currentTarget)}
        testId={testId}
        variant="outlined"
      >
        <AppIcon name="dropDown" />
      </Button>
      <Popover
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        onClose={close}
        open={Boolean(anchorEl)}
      >
        <div className="import-template">
          <FormItem info={`${i18nPrefix}.fileFormatInfo`} label={`${i18nPrefix}.fileFormat`}>
            <ButtonGroup
              groupName="import-template-file-format"
              items={fileFormatItems}
              onChange={setFileFormat}
              selectedItemKey={fileFormat}
            />
          </FormItem>
          <FormItem info={templateTypeInfo} label={`${i18nPrefix}.templateType`}>
            <ButtonGroup
              groupName="import-template-type"
              items={templateTypes}
              onChange={setTemplateTypeKey}
              selectedItemKey={templateTypeKey}
            />
          </FormItem>
          <FormItem info={`${i18nPrefix}.withImagesInfo`} label={`${i18nPrefix}.withImages`}>
            <Checkbox checked={withImages} disabled={!withImagesAvailable} onChange={setWithImagesSelected} />
          </FormItem>
          <div className="import-template__buttons">
            <ButtonDownload
              href={href}
              label={`${i18nPrefix}.download`}
              onClick={close}
              requestParams={getRequestParams({ fileFormat, templateType: templateTypeKey, withImages })}
              testId={testId ? `${testId}-download` : undefined}
              variant="contained"
            />
          </div>
        </div>
      </Popover>
    </>
  )
}
