import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

import { Objects, RecordExpressionEvaluator } from '@openforis/arena-core'

import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import { useSurvey } from '@webapp/store/survey'
import { RecordState } from '@webapp/store/ui/record'
import { useUser } from '@webapp/store/user'

const filterItems = async ({
  user,
  survey: surveyInState,
  record,
  parentNode,
  items,
  alwaysIncludeItemFunction,
  itemsFilter,
}) => {
  const expressionEvaluator = new RecordExpressionEvaluator()
  // convert survey in state into the format used in arena-core
  const survey = { ...Survey.getSurveyInfo(surveyInState), ...surveyInState }
  const itemsFilterResults = []
  for (const item of items) {
    const itemFilterResult =
      alwaysIncludeItemFunction?.(item) ||
      (await expressionEvaluator.evalExpression({ user, survey, record, node: parentNode, query: itemsFilter, item })) // NOSONAR
    itemsFilterResults.push(itemFilterResult)
  }
  return items.filter((_, index) => itemsFilterResults[index])
}

export const useItemsFilter = ({ nodeDef, parentNode, items, alwaysIncludeItemFunction = null }) => {
  const user = useUser()
  const survey = useSurvey()
  const [itemsFiltered, setItemsFiltered] = useState([])

  const itemsFilter = NodeDef.getItemsFilter(nodeDef)
  const filterNeeded = Array.isArray(items) && items.length > 0 && !Objects.isEmpty(itemsFilter)
  // subscribe to the record changes only when the items depend on it
  const record = useSelector((state) => (filterNeeded ? RecordState.getRecord(state) : null))

  useEffect(() => {
    if (!filterNeeded) return undefined

    // the result of an outdated evaluation is ignored
    let canceled = false
    void filterItems({ user, survey, record, parentNode, items, alwaysIncludeItemFunction, itemsFilter }).then(
      (itemsFilteredNext) => {
        if (!canceled) {
          setItemsFiltered((itemsFilteredPrev) =>
            Objects.isEqual(itemsFilteredPrev, itemsFilteredNext) ? itemsFilteredPrev : itemsFilteredNext
          )
        }
      }
    )
    return () => {
      canceled = true
    }
  }, [alwaysIncludeItemFunction, filterNeeded, items, itemsFilter, parentNode, record, survey, user])

  return filterNeeded ? itemsFiltered : items
}
