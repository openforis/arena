import { isMetaItemNameDuplicate } from '@core/survey/metaItemNameValidator'
import { useSurvey } from '@webapp/store/survey'

import { metaItemConfigByType, MetaItemType } from './metaItemTypes'

/**
 * Returns true if another category or taxonomy (not the one with the given uuid) in the survey has the given name.
 */
export const useIsMetaItemNameDuplicate = ({
  metaItemType,
  name,
  uuid = null,
}: {
  metaItemType: MetaItemType
  name: string
  uuid?: string | null
}): boolean => {
  const survey = useSurvey()
  const { getItems, getName } = metaItemConfigByType[metaItemType]
  return isMetaItemNameDuplicate({ items: getItems(survey), getName, name, uuid })
}
