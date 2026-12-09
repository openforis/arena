import './TaxonEditor.scss'

import { useCallback, useEffect, useRef, useState } from 'react'

import type { ArenaTaxon, ArenaTaxonomy, ArenaValidation } from '@openforis/arena-core'

import { ExtraPropDef } from '@core/survey/extraPropDef'
import * as ItemImageUtils from '@core/survey/itemImage'
import * as SurveyFile from '@core/survey/surveyFile'
import * as Taxon from '@core/survey/taxon'
import * as Taxonomy from '@core/survey/taxonomy'
import * as Validation from '@core/validation/validation'
import { Modal, ModalBody, ModalFooter } from '@webapp/components'
import { ButtonCancel, ButtonDelete, ButtonSave } from '@webapp/components/buttons'
import { FormItem, Input, NumberFormats } from '@webapp/components/form/Input'
import ValidationFieldMessages from '@webapp/components/ValidationFieldMessages'
import * as API from '@webapp/service/api'
import { useSurveyId } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { ItemImagesEditor } from '../../ItemImages'
import { getVernacularLanguageLabel } from '../vernacularLanguageLabel'

import { extractGenus, formFromTaxon, TaxonEditorForm, taxonFromForm, VernacularNameFormItem } from './taxonEditorForm'
import { VernacularNamesEditor } from './VernacularNamesEditor'

// delay before validating the form again while editing it
const VALIDATION_DEBOUNCE_MS = 400

type TaxonEditorProps = {
  // index of the taxon in the taxonomy (0 based), null for a new taxon
  index?: number | null
  onClose: () => void
  onDelete: (params: { taxon: ArenaTaxon }) => void
  // index: the new index of the taxon, when moved
  onSaved: (params?: { index?: number }) => void
  readOnly?: boolean
  taxon?: ArenaTaxon | null
  taxonomy: ArenaTaxonomy
}

const positionFromIndex = (index: number | null | undefined) =>
  index === null || index === undefined ? null : index + 1

export const TaxonEditor = (props: TaxonEditorProps) => {
  const { index = null, onClose, onDelete, onSaved, readOnly: readOnlyProp = false, taxon = null, taxonomy } = props

  const i18n = useI18n()
  const surveyId = useSurveyId()

  const taxonomyUuid = Taxonomy.getUuid(taxonomy)
  const vernacularLanguageCodes = Taxonomy.getVernacularLanguageCodes(taxonomy)
  const extraPropsDefsArray = Taxonomy.getExtraPropsDefsArray(taxonomy)
  const extraPropKeys = extraPropsDefsArray.map(ExtraPropDef.getName)

  const isNew = !taxon
  const readOnly = readOnlyProp || (taxon && Taxon.isUnkOrUnlTaxon(taxon))
  const published = Boolean((taxon as { published?: boolean })?.published)
  const codeReadOnly = readOnly || published
  // only the taxa not published yet can be deleted
  const deletable = !readOnly && !isNew && !published
  const positionInitial = positionFromIndex(index)

  const [form, setForm] = useState<TaxonEditorForm>(() =>
    formFromTaxon({ taxon, position: positionInitial, vernacularLanguageCodes, extraPropKeys })
  )
  const [validation, setValidation] = useState<ArenaValidation | null>(null)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)

  const updateForm = useCallback((update: (formPrev: TaxonEditorForm) => TaxonEditorForm) => {
    setForm(update)
    setDirty(true)
  }, [])

  const onFieldChange = (field: keyof TaxonEditorForm) => (value: string) =>
    updateForm((formPrev) => ({ ...formPrev, [field]: value }))

  const onScientificNameChange = (scientificName: string) =>
    updateForm((formPrev) => {
      // keep the genus in sync with the scientific name until it is changed manually
      const genusSynced = !formPrev.genus || formPrev.genus === extractGenus(formPrev.scientificName)
      return { ...formPrev, scientificName, genus: genusSynced ? extractGenus(scientificName) : formPrev.genus }
    })

  const onVernacularNamesChange = (lang: string) => (items: VernacularNameFormItem[]) =>
    updateForm((formPrev) => ({ ...formPrev, vernacularNames: { ...formPrev.vernacularNames, [lang]: items } }))

  const onExtraChange = (key: string) => (value: string) =>
    updateForm((formPrev) => ({ ...formPrev, extra: { ...formPrev.extra, [key]: value } }))

  const onPositionChange = (value: string) =>
    updateForm((formPrev) => ({ ...formPrev, position: value === '' ? null : Number(value) }))

  // sends the form to the server: with dryRun the taxon is only validated
  const sendTaxon = useCallback(
    ({ dryRun = false } = {}) => {
      const taxonToSend = taxonFromForm({ form })
      return isNew
        ? API.insertTaxon({ surveyId, taxonomyUuid, taxon: taxonToSend, dryRun })
        : API.updateTaxon({ surveyId, taxonomyUuid, taxonUuid: Taxon.getUuid(taxon), taxon: taxonToSend, dryRun })
    },
    [form, isNew, surveyId, taxon, taxonomyUuid]
  )

  // once errors are shown (after a save), validate the form again while it is edited
  const validationRequestIdRef = useRef(0)
  const validationShown = validation !== null
  useEffect(() => {
    if (!validationShown) return undefined
    validationRequestIdRef.current += 1
    const requestId = validationRequestIdRef.current
    const timeout = setTimeout(() => {
      sendTaxon({ dryRun: true })
        .then((result) => {
          // ignore the responses of outdated requests
          if (requestId === validationRequestIdRef.current) setValidation(result.validation)
        })
        .catch(() => undefined)
    }, VALIDATION_DEBOUNCE_MS)
    return () => clearTimeout(timeout)
  }, [sendTaxon, validationShown])

  const save = useCallback(async () => {
    setSaving(true)
    try {
      validationRequestIdRef.current += 1
      const result = await sendTaxon()
      if (Validation.isNotValid(result.validation)) {
        setValidation(result.validation)
        return
      }
      if (!isNew && form.position && form.position !== positionInitial) {
        const indexNew = form.position - 1
        await API.moveTaxon({ surveyId, taxonomyUuid, taxonUuid: Taxon.getUuid(taxon), index: indexNew })
        onSaved({ index: indexNew })
      } else {
        onSaved()
      }
    } finally {
      setSaving(false)
    }
  }, [form.position, isNew, onSaved, positionInitial, sendTaxon, surveyId, taxon, taxonomyUuid])

  const getFieldValidation = (field: string) => (validation ? Validation.getFieldValidation(field)(validation) : null)

  const vernacularNamesValidation = getFieldValidation(Taxon.keys.vernacularNames)

  return (
    <Modal
      className="taxon-editor"
      onClose={onClose}
      showCloseButton
      title={isNew ? 'taxonomy.edit.taxonEditor.titleNew' : 'taxonomy.edit.taxonEditor.title'}
    >
      <ModalBody>
        {!isNew && (
          <FormItem label="taxonomy.edit.taxonEditor.position">
            <Input
              numberFormat={NumberFormats.integer({ allowNegative: false, allowZero: false })}
              onChange={onPositionChange}
              readOnly={readOnlyProp}
              value={form.position ?? ''}
            />
          </FormItem>
        )}
        <FormItem label="common.code" required>
          <Input
            autoFocus={isNew}
            onChange={onFieldChange('code')}
            readOnly={codeReadOnly}
            title={codeReadOnly && !readOnly ? i18n.t('taxonomy.edit.taxonEditor.codePublished') : undefined}
            validation={getFieldValidation(Taxon.propKeys.code)}
            value={form.code}
          />
        </FormItem>
        <FormItem label="taxonomy.edit.scientificName" required>
          <Input
            onChange={onScientificNameChange}
            readOnly={readOnly}
            validation={getFieldValidation(Taxon.propKeys.scientificName)}
            value={form.scientificName}
          />
        </FormItem>
        <FormItem label="taxonomy.edit.genus" required>
          <Input
            onChange={onFieldChange('genus')}
            readOnly={readOnly}
            validation={getFieldValidation(Taxon.propKeys.genus)}
            value={form.genus}
          />
        </FormItem>
        <FormItem label="taxonomy.edit.family" required>
          <Input
            onChange={onFieldChange('family')}
            readOnly={readOnly}
            validation={getFieldValidation(Taxon.propKeys.family)}
            value={form.family}
          />
        </FormItem>
        {vernacularLanguageCodes.length > 0 && (
          <fieldset className="taxon-editor__vernacular-names">
            <legend>{i18n.t('taxonomy.edit.taxonEditor.vernacularNames')}</legend>
            {vernacularLanguageCodes.map((lang) => (
              <FormItem key={lang} label={getVernacularLanguageLabel({ lang, i18n })}>
                <VernacularNamesEditor
                  items={form.vernacularNames[lang]}
                  onChange={onVernacularNamesChange(lang)}
                  readOnly={readOnly}
                />
              </FormItem>
            ))}
            {vernacularNamesValidation && Validation.isNotValid(vernacularNamesValidation) && (
              <ValidationFieldMessages validation={vernacularNamesValidation} />
            )}
          </fieldset>
        )}
        {(!readOnly || form.images.length > 0) && (
          <ItemImagesEditor
            fileType={SurveyFile.SurveyFileType.taxonImage}
            images={form.images}
            itemLabel={form.scientificName}
            maxCount={ItemImageUtils.getMaxCount(taxonomy)}
            onChange={(images) => updateForm((formPrev) => ({ ...formPrev, images }))}
            pictureTypes={ItemImageUtils.pictureTypesForTaxa}
            quality={ItemImageUtils.getQuality(taxonomy)}
            readOnly={readOnly}
          />
        )}
        {extraPropsDefsArray.length > 0 && (
          <fieldset className="taxon-editor__extra-props">
            <legend>{i18n.t('extraProp.label_other')}</legend>
            {extraPropsDefsArray.map((extraPropDef) => {
              const key = ExtraPropDef.getName(extraPropDef)
              const numeric = ExtraPropDef.getDataType(extraPropDef) === ExtraPropDef.dataTypes.number
              return (
                <FormItem key={key} label={key}>
                  <Input
                    numberFormat={numeric ? NumberFormats.decimal() : null}
                    onChange={onExtraChange(key)}
                    readOnly={readOnly}
                    value={form.extra[key]}
                  />
                </FormItem>
              )
            })}
          </fieldset>
        )}
      </ModalBody>
      <ModalFooter>
        {!readOnlyProp && <ButtonSave disabled={!dirty || saving} onClick={save} />}
        {deletable && <ButtonDelete disabled={saving} onClick={() => onDelete({ taxon })} />}
        <ButtonCancel onClick={onClose} />
      </ModalFooter>
    </Modal>
  )
}
