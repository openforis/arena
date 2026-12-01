import './CategoryDetails.scss'

import classNames from 'classnames'
import { useParams } from 'react-router'

import { FileFormats } from '@core/fileFormats'
import * as StringUtils from '@core/stringUtils'
import * as Category from '@core/survey/category'
import * as CategoryLevel from '@core/survey/categoryLevel'
import { isMetaItemNameDuplicate } from '@core/survey/metaItemNameValidator'
import * as Survey from '@core/survey/survey'
import * as Validation from '@core/validation/validation'
import { Button, ButtonDownload, ButtonIconInfo, ButtonMenu } from '@webapp/components'
import { AppIcon } from '@webapp/components/AppIcon'
import { ButtonMenuExport } from '@webapp/components/buttons/ButtonMenuExport'
import { Checkbox, OpenFileUploadDialogButton } from '@webapp/components/form'
import { FormItem, Input } from '@webapp/components/form/Input'
import { useAppDispatch } from '@webapp/store'
import { useCategoryByName, useSurvey, useSurveyId } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { DialogConfirmActions } from '@webapp/store/ui'
import { useAuthCanEditSurvey } from '@webapp/store/user'
import { FileUtils } from '@webapp/utils/fileUtils'
import { TestId } from '@webapp/utils/testId'
import { ExtraPropDefsEditorPanel } from '../ExtraPropDefsEditor'
import { metaItemTypes, newNameDuplicateValidation, useNotifyNameDuplicateNotSaved } from '../MetaItemCreateDialog'

import ImportSummary from './ImportSummary'
import LevelDetails from './LevelDetails'
import { State, useActions, useLocalState } from './store'

const MAX_LEVELS = 5

const allowedImportExtensions = '.csv,.xlsx'

const templateFileFormats = [FileFormats.csv, FileFormats.xlsx]

const templateTypes = {
  specificDataImport: 'specificDataImport',
  genericDataImport: 'genericDataImport',
  samplingPointDataImport: 'samplingPointDataImport',
}

type CategoryDetailsProps = {
  categoryUuid?: string
  onCategoryUpdate?: (...args: any[]) => any
  // called with the name typed in the editor when it's a duplicate (not saved), with null otherwise
  onNameDuplicateChange?: (nameDuplicate: string | null) => void
  showClose?: boolean
}

const CategoryDetails = (props: CategoryDetailsProps) => {
  const { categoryUuid: categoryUuidProp, onCategoryUpdate, onNameDuplicateChange, showClose = true } = props

  const { categoryUuid: categoryUuidParam } = useParams()
  const surveyId = useSurveyId()
  const survey = useSurvey()

  const readOnly = !useAuthCanEditSurvey()
  const i18n = useI18n()
  const dispatch = useAppDispatch()

  const { state, setState, nameDuplicate } = useLocalState({
    categoryUuid: categoryUuidProp || categoryUuidParam,
    onCategoryUpdate,
    onNameDuplicateChange,
  })
  const notifyNameDuplicateNotSaved = useNotifyNameDuplicateNotSaved({ metaItemType: metaItemTypes.category })
  const Actions = useActions({ setState })

  const samplingPointDataCategory = useCategoryByName(Category.samplingPointDataCategoryName)

  const category = State.getCategory(state)
  const categoryName = category ? Category.getName(category) : ''

  if (!category) return null

  const categoryUuid = Category.getUuid(category)
  const itemsCount = Category.getItemsCountOrLevelsItemsCount(category)
  const excelExportDisabled = itemsCount > FileUtils.excelRowsLimit

  const importSummary = State.getImportSummary(state)
  const editingItemExtraDefs = State.isEditingItemExtraDefs(state)

  const validation = Validation.getValidation(category)
  const levels = Category.getLevelsArray(category)

  const hasLocationExtraProp = Category.hasLocationExtraProp(category)
  const isLocationExtraPropLocked = Category.isLocationExtraPropLocked(category)
  const isSamplingPointData = Category.getName(category) === Category.samplingPointDataCategoryName

  const onDoneClick = () => {
    if (nameDuplicate) {
      notifyNameDuplicateNotSaved(categoryName)
    } else {
      Actions.onDoneClick()
    }
  }

  const onNameChange = (value: string) => {
    const name = StringUtils.normalizeName(value)
    // a duplicate name is kept only in the editor: it's saved once it's unique
    const persist = !isMetaItemNameDuplicate({
      items: Survey.getCategoriesArray(survey),
      getName: Category.getName,
      name,
      uuid: categoryUuid,
    })
    Actions.updateCategoryProp({ key: Category.keysProps.name, value: name, persist })
  }

  // the extra prop(s) added by these conversions are always locked: there is no meaningful
  // reason to leave them unlocked right after converting the category to one of these types
  const confirmConvertCategory = (templateType) => {
    const action =
      templateType === 'samplingPointData'
        ? Actions.convertToSamplingPointDataCategory
        : Actions.convertToGeoPackageCategory
    dispatch(
      DialogConfirmActions.showDialogConfirm({
        key:
          templateType === 'samplingPointData'
            ? 'categoryEdit.convertToSamplingPointDataCategory.confirmMessage'
            : 'categoryEdit.convertToGeoPackageCategory.confirmMessage',
        onOk: () => action({ categoryUuid, onCategoryUpdate }),
      })
    )
  }

  const getConvertToSimpleCategoryMenuItem = () => {
    if (isSamplingPointData) {
      return {
        key: 'convert-sampling-point-data-category-to-simple',
        label: 'categoryEdit.convertSamplingPointDataCategoryToSimple.buttonLabel',
        onClick: () => Actions.convertSamplingPointDataCategoryToSimple(categoryUuid),
      }
    }
    if (isLocationExtraPropLocked) {
      return {
        key: 'convert-geopackage-category-to-simple',
        label: 'categoryEdit.convertGeoPackageCategoryToSimple.buttonLabel',
        onClick: () => Actions.convertGeoPackageCategoryToSimple(categoryUuid),
      }
    }
    return null
  }
  const convertToSimpleCategoryMenuItem = getConvertToSimpleCategoryMenuItem()

  // the advanced functions menu contains only the conversions of the category type
  const advancedFunctionsMenuItems = [
    ...(Category.isReportingData(category)
      ? []
      : [
          {
            key: 'convert-to-report-data-category',
            label: 'categoryEdit.convertToReportingDataCategory.buttonLabel',
            onClick: () => Actions.convertToReportingDataCategory({ categoryUuid, onCategoryUpdate }),
          },
        ]),
    ...(isSamplingPointData || samplingPointDataCategory
      ? []
      : [
          {
            key: 'convert-to-sampling-point-data-category',
            label: 'categoryEdit.convertToSamplingPointDataCategory.buttonLabel',
            onClick: () => confirmConvertCategory('samplingPointData'),
          },
        ]),
    ...(hasLocationExtraProp
      ? []
      : [
          {
            key: 'convert-to-geopackage-category',
            label: 'categoryEdit.convertToGeoPackageCategory.buttonLabel',
            onClick: () => confirmConvertCategory('geoPackage'),
          },
        ]),
    ...(convertToSimpleCategoryMenuItem ? [convertToSimpleCategoryMenuItem] : []),
  ]

  return (
    <>
      <div className="category">
        <div className="category__header">
          <div className="category__header-column category__header-column-fields">
            <div className="row">
              <FormItem label="categoryEdit.categoryName">
                <Input
                  autoFocus
                  id={TestId.categoryDetails.categoryName}
                  value={categoryName}
                  validation={
                    nameDuplicate
                      ? newNameDuplicateValidation({ metaItemType: metaItemTypes.category, name: categoryName })
                      : Validation.getFieldValidation(Category.keysProps.name)(validation)
                  }
                  onChange={onNameChange}
                  readOnly={readOnly}
                />
              </FormItem>
            </div>

            <div className="row">
              <FormItem
                className="category__designer-notes"
                info="common.designerNotesInfo"
                label="common.designerNotes"
              >
                <Input
                  inputType="textarea"
                  onChange={(value) => Actions.updateCategoryProp({ key: Category.keysProps.designerNotes, value })}
                  readOnly={readOnly}
                  textAreaRows={2}
                  validation={Validation.getFieldValidation(Category.keysProps.designerNotes)(validation)}
                  value={Category.getDesignerNotes(category)}
                />
              </FormItem>
            </div>
          </div>

          <div className="category__header-column category__header-column-actions">
            {/* actions on the whole list of items (files) */}
            <div className="row">
              {!readOnly && (
                <>
                  <OpenFileUploadDialogButton
                    className="import-btn"
                    label="common.import"
                    accept={allowedImportExtensions}
                    onOk={({ files, onUploadProgress }) =>
                      Actions.uploadCategory({ categoryUuid, file: files[0], onUploadProgress })
                    }
                  />
                  <ButtonMenu
                    className="date-import-template-menu-btn"
                    label="dataImportView:templateForImport"
                    iconName="download"
                    iconSize={16}
                    items={Object.keys(templateTypes).flatMap((templateType) =>
                      templateFileFormats.map((fileFormat) => ({
                        key: `data-import-template-${templateType}-${fileFormat}`,
                        content: (
                          <ButtonDownload
                            href={`/api/survey/${surveyId}/categories/${categoryUuid}/import-template/`}
                            requestParams={{
                              fileFormat,
                              generic: templateType === templateTypes.genericDataImport,
                              samplingPointData: templateType === templateTypes.samplingPointDataImport,
                            }}
                            label={
                              templateType === templateTypes.samplingPointDataImport
                                ? `categoryEdit.templateFor_${templateType}_${fileFormat}`
                                : `dataImportView:templateFor_${templateType}_${fileFormat}`
                            }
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
                className="export-btn"
                excelExportDisabled={excelExportDisabled}
                href={`/api/survey/${surveyId}/categories/${categoryUuid}/export/`}
                testId={TestId.categoryDetails.exportBtn}
              />

              {/* export to GeoPackage starts a job through a route requiring survey edit permission:
                  do not show the button to users who can only view the survey */}
              {!readOnly && hasLocationExtraProp && (
                <Button
                  className="export-geopackage-btn"
                  iconName="download"
                  iconSize={16}
                  label="categoryEdit.exportToGeoPackage"
                  onClick={() => Actions.exportToGeoPackage({ categoryUuid })}
                  variant="outlined"
                />
              )}
            </div>

            {/* tools editing the category */}
            {!readOnly && (
              <div className="row">
                <Button
                  className="extra-props-btn"
                  iconName="list"
                  iconSize={16}
                  label="extraProp.label_other"
                  onClick={Actions.toggleEditExtraPropertiesPanel}
                  variant="outlined"
                />
                {advancedFunctionsMenuItems.length > 0 && (
                  <ButtonMenu
                    className="advanced-functions-btn"
                    iconName="settings"
                    iconSize={16}
                    items={advancedFunctionsMenuItems}
                    label="common.advancedFunctions"
                    variant="outlined"
                  />
                )}
                {isSamplingPointData && hasLocationExtraProp && (
                  <Button
                    className="generate-whisp-btn"
                    iconAlt="Whisp"
                    iconHeight={20}
                    iconSrc="/img/of_whisp_icon.png"
                    iconWidth={20}
                    label="categoryEdit.generateSamplingPointDataWhisp.buttonLabel"
                    onClick={Actions.generateSamplingPointDataWhisp}
                    variant="outlined"
                  />
                )}
              </div>
            )}

            {Category.isReportingData(category) && (
              <div className="row">
                <Checkbox
                  checked
                  className="reporting-data-checkbox"
                  disabled={readOnly}
                  label="categoryEdit.reportingData"
                  onChange={Actions.convertToSimpleCategory}
                />
              </div>
            )}

            <div className="row">
              {isSamplingPointData ? (
                <span className="category-type-label">
                  {i18n.t('categoryEdit.samplingPointDataCategoryType')}
                  {hasLocationExtraProp && <ButtonIconInfo title="categoryEdit.samplingPointDataCategoryTypeInfo" />}
                </span>
              ) : (
                hasLocationExtraProp && (
                  <span className="category-type-label">
                    {i18n.t('categoryEdit.geoPackageCategory')}
                    <ButtonIconInfo title="categoryEdit.geoPackageCategoryInfo" />
                  </span>
                )
              )}
            </div>
            {isSamplingPointData && !hasLocationExtraProp && (
              <div className="row">
                <span className="category-type-warning">
                  <AppIcon name="warning" size={14} />
                  {i18n.t('categoryEdit.samplingPointDataCategoryLocationMissing')}
                </span>
              </div>
            )}
          </div>
        </div>

        {editingItemExtraDefs && (
          <ExtraPropDefsEditorPanel
            toggleEditExtraPropsPanel={Actions.toggleEditExtraPropertiesPanel}
            extraPropDefs={Category.getItemExtraDefsArray(category)}
            isExtraPropDefReadOnly={(extraPropDef) => Category.isExtraPropDefReadOnly(extraPropDef)(category)}
            onExtraPropDefDelete={({ propName }) =>
              Actions.updateCategoryItemExtraPropItem({
                categoryUuid,
                name: propName,
                deleted: true,
              })
            }
            onExtraPropDefUpdate={({ propName, extraPropDef }) =>
              Actions.updateCategoryItemExtraPropItem({
                categoryUuid,
                name: propName,
                itemExtraDef: extraPropDef,
              })
            }
          />
        )}

        <div className="category__levels-wrapper">
          <div className={classNames('category__levels', { 'center-aligned': levels.length <= 3 })}>
            {levels.map((level) => (
              <LevelDetails
                key={CategoryLevel.getUuid(level)}
                level={level}
                state={state}
                setState={setState}
                single={levels.length === 1}
              />
            ))}

            {!readOnly && levels.length < MAX_LEVELS && (
              <div>
                <Button
                  className="btn-s btn-add-level"
                  testId={TestId.categoryDetails.addLevelBtn}
                  onClick={() => Actions.createLevel({ category })}
                  iconName="add"
                  iconSize={16}
                  label="categoryEdit.addLevel"
                />
              </div>
            )}
          </div>
        </div>

        {showClose && (
          <div className="button-bar">
            <Button onClick={onDoneClick} label="common.done" primary />
          </div>
        )}
      </div>

      {importSummary && <ImportSummary state={state} setState={setState} />}
    </>
  )
}

export default CategoryDetails
