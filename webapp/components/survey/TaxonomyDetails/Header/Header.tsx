import { DataImportTemplateTypes } from '@core/dataImport'
import { FileFormats } from '@core/fileFormats'
import * as StringUtils from '@core/stringUtils'
import * as ItemImageUtils from '@core/survey/itemImage'
import { isMetaItemNameDuplicate } from '@core/survey/metaItemNameValidator'
import * as Survey from '@core/survey/survey'
import * as Taxonomy from '@core/survey/taxonomy'
import * as Validation from '@core/validation/validation'
import { Button, ButtonDownload, ButtonMenu, ButtonMenuExport } from '@webapp/components/buttons'
import UploadButton from '@webapp/components/buttons/UploadButton'
import ErrorBadge from '@webapp/components/ErrorBadge'
import { FormItem, Input } from '@webapp/components/form/Input'
import LabelsEditor from '@webapp/components/survey/LabelsEditor'
import { useSurvey, useSurveyId } from '@webapp/store/survey'
import { useAuthCanEditSurvey } from '@webapp/store/user'
import { TestId } from '@webapp/utils/testId'
import { ExtraPropDefsEditorPanel } from '../../ExtraPropDefsEditor'
import { ItemImagesSettingsEditor } from '../../ItemImages'
import { metaItemTypes, newNameDuplicateValidation } from '../../MetaItemCreateDialog'
import { MetaItemEditorHeader } from '../../MetaItemEditorHeader'
import { State } from '../store'
import { VernacularLanguagesEditorPanel } from '../VernacularLanguagesEditorPanel'

const templateFileFormats = [FileFormats.csv, FileFormats.xlsx]

const templateVariants = Object.values(DataImportTemplateTypes).flatMap((templateType) => [
  { templateType, withImages: false },
  { templateType, withImages: true },
])

type HeaderProps = {
  state: Record<string, any>
  Actions: Record<string, any>
  // the name typed in the editor is used by another taxonomy (not saved)
  nameDuplicate: boolean
}

const Header = (props: HeaderProps) => {
  const { state, Actions, nameDuplicate } = props
  const surveyId = useSurveyId()
  const canEdit = useAuthCanEditSurvey()
  const taxonomy = State.getTaxonomy(state)
  const validation = Validation.getValidation(taxonomy)
  const taxonomyUuid = Taxonomy.getUuid(taxonomy)
  const taxonomyName = Taxonomy.getName(taxonomy)
  const survey = useSurvey()

  const onNameChange = (value: string) => {
    const name = StringUtils.normalizeName(value)
    // a duplicate name is kept only in the editor: it's saved once it's unique
    const persist = !isMetaItemNameDuplicate({
      items: Survey.getTaxonomiesArray(survey),
      getName: Taxonomy.getName,
      name,
      uuid: taxonomyUuid,
    })
    Actions.update({ key: Taxonomy.keysProps.name, value: name, state, persist })
  }

  return (
    <div className="taxonomy__header">
      <div>
        <ErrorBadge validation={validation} />
      </div>

      <MetaItemEditorHeader
        fields={
          <>
            <FormItem label="taxonomy.edit.taxonomyListName">
              <Input
                autoFocus
                id={TestId.taxonomyDetails.taxonomyName}
                value={taxonomyName}
                validation={
                  nameDuplicate
                    ? newNameDuplicateValidation({ metaItemType: metaItemTypes.taxonomy, name: taxonomyName })
                    : Validation.getFieldValidation(Taxonomy.keysProps.name)(validation)
                }
                onChange={onNameChange}
                readOnly={!canEdit}
              />
            </FormItem>
            <LabelsEditor
              inputFieldIdPrefix={TestId.taxonomyDetails.taxonomyDescription('')}
              formLabelKey="common.description"
              inputType="textarea"
              labels={Taxonomy.getDescriptions(taxonomy)}
              onChange={(descriptions) =>
                Actions.update({ key: Taxonomy.keysProps.descriptions, value: descriptions, state })
              }
            />
            <FormItem label="itemImages.settingsTitle">
              <ItemImagesSettingsEditor
                list={taxonomy}
                onChange={(value) => Actions.update({ key: ItemImageUtils.settingsPropKey, value, state })}
                readOnly={!canEdit}
              />
            </FormItem>
          </>
        }
        fileActions={
          // actions on the whole list of taxa (files)
          <>
            {canEdit && (
              <>
                <UploadButton
                  accept=".csv,.xlsx,.zip"
                  inputFieldId="taxonomy-upload-input"
                  label="common.import"
                  onChange={([file]) => Actions.upload({ state, file })}
                  title="common.importFromExcelOrCSVFile"
                />
                <ButtonMenu
                  className="date-import-template-menu-btn"
                  label="dataImportView:templateForImport"
                  iconName="download"
                  iconSize={16}
                  items={templateVariants.flatMap(({ templateType, withImages }) =>
                    templateFileFormats.map((fileFormat) => ({
                      key: `taxonomy-import-template-${templateType}${withImages ? '-with-images' : ''}-${fileFormat}`,
                      content: (
                        <ButtonDownload
                          href={`/api/survey/${surveyId}/taxonomies/${taxonomyUuid}/import-template/`}
                          requestParams={{ draft: canEdit, fileFormat, templateType, withImages }}
                          label={`dataImportView:templateFor_${templateType}DataImport${withImages ? '_withImages' : ''}_${fileFormat}`}
                          variant="text"
                        />
                      ),
                    }))
                  )}
                  variant="outlined"
                />
              </>
            )}
            <ButtonMenuExport
              href={`/api/survey/${surveyId}/taxonomies/${Taxonomy.getUuid(taxonomy)}/export`}
              requestParams={{ draft: canEdit }}
            />
          </>
        }
        editActions={
          canEdit ? (
            <>
              <Button
                iconName="list"
                iconSize={16}
                label="extraProp.label_other"
                onClick={Actions.toggleEditExtraPropertiesPanel}
                variant="outlined"
              />
              <Button
                iconName="translate"
                iconSize={16}
                label="taxonomy.edit.vernacularLanguages.title"
                onClick={Actions.toggleEditVernacularLanguagesPanel}
                variant="outlined"
              />
            </>
          ) : null
        }
      />

      {State.isEditingExtraPropDefs(state) && (
        <ExtraPropDefsEditorPanel
          // remounted after every update: it shows the stored defs also when an update fails
          key={State.getTaxaVersion(state)}
          extraPropDefs={Taxonomy.getExtraPropsDefsArray(taxonomy)}
          onExtraPropDefDelete={({ propName }) =>
            Actions.updateTaxonomyExtraPropDef({
              taxonomyUuid,
              propName,
              deleted: true,
            })
          }
          onExtraPropDefUpdate={({ propName, extraPropDef }) =>
            Actions.updateTaxonomyExtraPropDef({
              taxonomyUuid,
              propName,
              extraPropDef,
            })
          }
          toggleEditExtraPropsPanel={Actions.toggleEditExtraPropertiesPanel}
        />
      )}

      {State.isEditingVernacularLanguages(state) && (
        <VernacularLanguagesEditorPanel
          langCodes={Taxonomy.getVernacularLanguageCodes(taxonomy)}
          onChange={(langCodes, { deleteUnpublishedVernacularNames = false } = {}) =>
            Actions.updateVernacularLanguageCodes({ taxonomyUuid, langCodes, deleteUnpublishedVernacularNames })
          }
          onClose={Actions.toggleEditVernacularLanguagesPanel}
          taxonomyUuid={taxonomyUuid}
        />
      )}
    </div>
  )
}

export default Header
