/**
 * Category item label operations: one label of one item in one language. They take their own path
 * through preview, card, conflicts and Apply (one atomic server request), apart from node definition operations.
 */
import type { ArenaUuid } from '@openforis/arena-core'

import type { TranslationSource } from '../translationSource'

export const CATEGORY_ITEM_LABEL_SET = 'categoryItemLabel.set'

export type CategoryItemLabelSetOperation = {
  id: string
  type: typeof CATEGORY_ITEM_LABEL_SET
  categoryUuid: ArenaUuid
  itemUuid: ArenaUuid
  // code path of the item ("2.14"), as listed to the model and shown on the card
  ref: string
  levelName: string
  lang: string
  text: string
  // the label in lang when the item was listed (null: blank); Apply writes only if it is still the same
  expectedText: string | null
  // the label in another language the text translates, when the item was listed (absent on older proposals)
  source?: TranslationSource | null
}

/**
 * Tells whether an operation (or a draft) is a category item label operation.
 * @param {object} op - Any change set operation.
 * @returns {boolean} True for categoryItemLabel.set.
 */
export const isCategoryItemLabelOperation = <T extends { type: string }>(
  op: T
): op is Extract<T, { type: typeof CATEGORY_ITEM_LABEL_SET }> => op.type === CATEGORY_ITEM_LABEL_SET

/**
 * Returns the key of a label (two operations with the same key write the same label).
 */
export const getCategoryItemLabelKey = ({ itemUuid, lang }: { itemUuid: ArenaUuid; lang: string }): string =>
  `${itemUuid.toLowerCase()}|${lang}`
