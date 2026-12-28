import type { ArenaSurvey, ArenaUuid } from '@openforis/arena-core'

import * as Chain from '@common/analysis/chain'
import * as Category from '@core/survey/category'
import * as Survey from '@core/survey/survey'
import * as Taxonomy from '@core/survey/taxonomy'
import * as Validation from '@core/validation/validation'
import * as ValidationResult from '@core/validation/validationResult'

export const metaItemTypes = {
  taxonomy: 'taxonomy',
  category: 'category',
  chain: 'chain',
} as const

export type MetaItemType = (typeof metaItemTypes)[keyof typeof metaItemTypes]

type MetaItem = { uuid?: ArenaUuid }

type MetaItemConfig = {
  createDialogTitle: string
  nameLabel: string
  duplicateErrorKey: string
  // shown when leaving the editor while the name is a duplicate (not saved)
  nameDuplicateNotSavedKey: string
  // items not in the survey (e.g. chains) are passed to the dialog and the hooks
  getItems?(survey: ArenaSurvey): MetaItem[]
  // method syntax: accepts the getName of the specific item type
  getName(item: MetaItem): string
}

export const metaItemConfigByType: Record<MetaItemType, MetaItemConfig> = {
  [metaItemTypes.category]: {
    createDialogTitle: 'category:categoryEdit.createCategory.dialogTitle',
    nameLabel: 'category:categoryEdit.categoryName',
    getItems: Survey.getCategoriesArray,
    getName: Category.getName,
    duplicateErrorKey: Validation.messageKeys.categoryImport.nameDuplicate,
    nameDuplicateNotSavedKey: 'category:categoryEdit.nameDuplicateNotSaved',
  },
  [metaItemTypes.taxonomy]: {
    createDialogTitle: 'taxonomy:createTaxonomy.dialogTitle',
    nameLabel: 'taxonomy:edit.taxonomyListName',
    getItems: Survey.getTaxonomiesArray,
    getName: Taxonomy.getName,
    duplicateErrorKey: Validation.messageKeys.taxonomyImport.nameDuplicate,
    nameDuplicateNotSavedKey: 'taxonomy:edit.nameDuplicateNotSaved',
  },
  [metaItemTypes.chain]: {
    createDialogTitle: 'analysis:chainView.createChain.dialogTitle',
    nameLabel: 'analysis:chainView.formName',
    getName: Chain.getName,
    duplicateErrorKey: Validation.messageKeys.analysis.nameDuplicate,
    nameDuplicateNotSavedKey: 'analysis:chainView.nameDuplicateNotSaved',
  },
}

/**
 * Creates the validation of a name field with a single error.
 */
const newNameFieldValidation = ({ key, params }: { key: string; params?: Record<string, unknown> }) =>
  Validation.newInstance(false, {}, [ValidationResult.newInstance(key, params)])

/**
 * Creates the validation of a name field with the "name duplicate" error of the given item type.
 */
export const newNameDuplicateValidation = ({ metaItemType, name }: { metaItemType: MetaItemType; name: string }) =>
  newNameFieldValidation({ key: metaItemConfigByType[metaItemType].duplicateErrorKey, params: { name } })
