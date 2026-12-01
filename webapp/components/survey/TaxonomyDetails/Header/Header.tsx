import { DataImportTemplateTypes } from '@core/dataImport'
import { FileFormats } from '@core/fileFormats'
import * as StringUtils from '@core/stringUtils'
import * as Taxonomy from '@core/survey/taxonomy'
import * as Validation from '@core/validation/validation'
import { ButtonDownload, ButtonMenu, ButtonMenuExport } from '@webapp/components/buttons'
import ErrorBadge from '@webapp/components/ErrorBadge'
import { FormItem, Input } from '@webapp/components/form/Input'
import UploadButton from '@webapp/components/form/UploadButton'
import LabelsEditor from '@webapp/components/survey/LabelsEditor'
import { useSurveyId } from '@webapp/store/survey'
import { useAuthCanEditSurvey } from '@webapp/store/user'
import { TestId } from '@webapp/utils/testId'
import { ExtraPropDefsEditorPanel } from '../../ExtraPropDefsEditor'
import { State } from '../store'
import { VernacularLanguagesEditorPanel } from '../VernacularLanguagesEditorPanel'

const templateFileFormats = [FileFormats.csv, FileFormats.xlsx]

type HeaderProps = {
  state: Record<string, any>
  Actions: Record<string, any>
}

const Header = (props: HeaderProps) => {
  const { state, Actions } = props
  const surveyId = useSurveyId()
  const canEdit = useAuthCanEditSurvey()
  const taxonomy = State.getTaxonomy(state)
  const validation = Validation.getValidation(taxonomy)
  const taxonomyUuid = Taxonomy.getUuid(taxonomy)

  return (
    <div className="taxonomy__header">
      <div>
        <ErrorBadge validation={validation} />
      </div>

      <div className="row">
        <FormItem label="taxonomy.edit.taxonomyListName">
          <Input
            autoFocus
            id={TestId.taxonomyDetails.taxonomyName}
            value={Taxonomy.getName(taxonomy)}
            validation={Validation.getFieldValidation(Taxonomy.keysProps.name)(validation)}
            onChange={(value) =>
              Actions.update({ key: Taxonomy.keysProps.name, value: StringUtils.normalizeName(value), state })
            }
            readOnly={!canEdit}
          />
        </FormItem>
        {canEdit && (
          <>
            <UploadButton
              accept=".csv,.xlsx"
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
              items={Object.values(DataImportTemplateTypes).flatMap((templateType) =>
                templateFileFormats.map((fileFormat) => ({
                  key: `taxonomy-import-template-${templateType}-${fileFormat}`,
                  content: (
                    <ButtonDownload
                      href={`/api/survey/${surveyId}/taxonomies/${taxonomyUuid}/import-template/`}
                      requestParams={{ draft: canEdit, fileFormat, templateType }}
                      label={`dataImportView:templateFor_${templateType}DataImport_${fileFormat}`}
                      variant="text"
                    />
                  ),
                }))
              )}
              variant="outlined"
            />

            <ButtonMenu
              iconName="settings"
              iconSize={16}
              items={[
                {
                  key: 'extra-props-edit',
                  label: 'extraProp.editor.title',
                  onClick: Actions.toggleEditExtraPropertiesPanel,
                },
                {
                  key: 'vernacular-languages-edit',
                  label: 'taxonomy.edit.vernacularLanguages.title',
                  onClick: Actions.toggleEditVernacularLanguagesPanel,
                },
              ]}
            />
          </>
        )}
      </div>
      <div className="row">
        <LabelsEditor
          inputFieldIdPrefix={TestId.taxonomyDetails.taxonomyDescription('')}
          formLabelKey="common.description"
          labels={Taxonomy.getDescriptions(taxonomy)}
          onChange={(descriptions) =>
            Actions.update({ key: Taxonomy.keysProps.descriptions, value: descriptions, state })
          }
        />
        <ButtonMenuExport
          href={`/api/survey/${surveyId}/taxonomies/${Taxonomy.getUuid(taxonomy)}/export`}
          requestParams={{ draft: canEdit }}
        />
      </div>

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
