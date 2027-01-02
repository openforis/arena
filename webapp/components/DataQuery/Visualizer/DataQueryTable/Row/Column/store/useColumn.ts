import { ColumnNodeDef } from '@common/model/db'
import { Query } from '@common/model/query'
import * as NodeDef from '@core/survey/nodeDef'
import { getVisibleColumnNames, getVisibleColumnsWidthRatio } from '@webapp/components/survey/codeViewOptions'
import * as NodeDefUIProps from '@webapp/components/survey/SurveyForm/nodeDefs/nodeDefUIProps'

export const useColumn = ({
  codesVisible = false,
  codeLabelsVisible = true,
  colWidth,
  query,
  nodeDef,
  percentageVisible = false,
}) => {
  const modeEdit = Query.isModeRawEdit(query)
  const modeAggregate = Query.isModeAggregate(query)

  const aggregateFunctions = modeAggregate ? Query.getMeasureAggregateFunctions(NodeDef.getUuid(nodeDef))(query) : null
  const isMeasure = modeAggregate && aggregateFunctions.length > 0
  // a percentage column next to every aggregate function column
  const percentageColumnsVisible = isMeasure && percentageVisible

  const columnNames = isMeasure
    ? // for every measure add a column for each aggregate function
      aggregateFunctions.map((aggregateFn) => ColumnNodeDef.getColumnNameAggregateFunction({ nodeDef, aggregateFn }))
    : getVisibleColumnNames({ nodeDef, codesVisible, codeLabelsVisible })

  const colsPerColumnName = percentageColumnsVisible ? 2 : 1
  const noCols = modeEdit ? NodeDefUIProps.getFormFieldsLength(nodeDef) : columnNames.length * colsPerColumnName

  const colsWidthRatio =
    modeEdit || isMeasure ? noCols : getVisibleColumnsWidthRatio({ nodeDef, codesVisible, codeLabelsVisible })
  const widthOuter = colWidth * colsWidthRatio
  const widthInner = `${(1 / noCols) * 100}%`

  return {
    modeEdit,
    columnNames,
    isMeasure,
    aggregateFunctions,
    noCols,
    percentageColumnsVisible,
    widthInner,
    widthOuter,
  }
}
