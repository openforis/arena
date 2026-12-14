import './TaxonomyImportTemplateButton.scss'

import { useState } from 'react'

import { DataImportTemplateType, DataImportTemplateTypes } from '@core/dataImport/dataImportTemplateTypes'
import { FileFormats } from '@core/fileFormats'
import { AppIcon } from '@webapp/components/AppIcon'
import { Button, ButtonDownload } from '@webapp/components/buttons'
import { ButtonGroup, Checkbox } from '@webapp/components/form'
import { FormItem } from '@webapp/components/form/Input'
import { Popover } from '@webapp/components/ui'
import { useSurveyId } from '@webapp/store/survey'
import { TestId } from '@webapp/utils/testId'

const i18nPrefix = 'taxonomy.edit.importTemplate'

const fileFormatItems = [FileFormats.csv, FileFormats.xlsx].map((fileFormat) => ({
  key: fileFormat,
  label: `${i18nPrefix}.fileFormats.${fileFormat}`,
}))

const templateTypeItems = [DataImportTemplateTypes.specific, DataImportTemplateTypes.generic].map((templateType) => ({
  key: templateType,
  label: `${i18nPrefix}.templateTypes.${templateType}`,
}))

type TaxonomyImportTemplateButtonProps = {
  draft: boolean
  taxonomyUuid: string
}

/**
 * Button opening the options of the taxa import template (file format, template type, images) and downloading it.
 */
export const TaxonomyImportTemplateButton = (props: TaxonomyImportTemplateButtonProps) => {
  const { draft, taxonomyUuid } = props

  const surveyId = useSurveyId()
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  const [fileFormat, setFileFormat] = useState<string>(FileFormats.xlsx)
  const [templateType, setTemplateType] = useState<DataImportTemplateType>(DataImportTemplateTypes.specific)
  const [withImages, setWithImages] = useState(false)

  const close = () => setAnchorEl(null)

  return (
    <>
      <Button
        className="button-menu__button"
        iconName="download"
        iconSize={16}
        label="dataImportView:templateForImport"
        onClick={(event) => setAnchorEl(event.currentTarget)}
        testId={TestId.taxonomyDetails.importTemplateBtn}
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
        <div className="taxonomy-import-template">
          <FormItem info={`${i18nPrefix}.fileFormatInfo`} label={`${i18nPrefix}.fileFormat`}>
            <ButtonGroup
              groupName="taxonomy-import-template-file-format"
              items={fileFormatItems}
              onChange={setFileFormat}
              selectedItemKey={fileFormat}
            />
          </FormItem>
          <FormItem info={`${i18nPrefix}.templateTypeInfo`} label={`${i18nPrefix}.templateType`}>
            <ButtonGroup
              groupName="taxonomy-import-template-type"
              items={templateTypeItems}
              onChange={setTemplateType}
              selectedItemKey={templateType}
            />
          </FormItem>
          <FormItem info={`${i18nPrefix}.withImagesInfo`} label={`${i18nPrefix}.withImages`}>
            <Checkbox checked={withImages} onChange={setWithImages} />
          </FormItem>
          <div className="taxonomy-import-template__buttons">
            <ButtonDownload
              href={`/api/survey/${surveyId}/taxonomies/${taxonomyUuid}/import-template/`}
              label={`${i18nPrefix}.download`}
              onClick={close}
              requestParams={{ draft, fileFormat, templateType, withImages }}
              testId={TestId.taxonomyDetails.importTemplateDownloadBtn}
              variant="contained"
            />
          </div>
        </div>
      </Popover>
    </>
  )
}
