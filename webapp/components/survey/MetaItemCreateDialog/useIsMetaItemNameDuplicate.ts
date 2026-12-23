import type { ArenaUuid } from '@openforis/arena-core'

import { isMetaItemNameDuplicate } from '@core/survey/metaItemNameValidator'
import { useSurvey } from '@webapp/store/survey'

import { metaItemConfigByType, MetaItemType } from './metaItemTypes'

/**
 * Returns true if another item (not the one with the given uuid) has the given name.
 * Categories and taxonomies are read from the survey; other items (e.g. chains) are passed as items.
 */
export const useIsMetaItemNameDuplicate = ({
  metaItemType,
  name,
  uuid = null,
  items: itemsParam = null,
}: {
  metaItemType: MetaItemType
  name: string
  uuid?: ArenaUuid | null
  items?: { uuid?: ArenaUuid }[] | null
}): boolean => {
  const survey = useSurvey()
  const { getItems, getName } = metaItemConfigByType[metaItemType]
  const items = itemsParam ?? getItems?.(survey) ?? []
  return isMetaItemNameDuplicate({ items, getName, name, uuid })
}
