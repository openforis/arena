import { Fragment } from 'react'

import type { ArenaAnyNodeDef, ArenaUuid } from '@openforis/arena-core'

import { ColumnNodeDef } from '@common/model/db'
import { Query, Sort, SortCriteria } from '@common/model/query'
import * as A from '@core/arena'
import * as StringUtils from '@core/stringUtils'
import * as NodeDef from '@core/survey/nodeDef'
import NodeDefTableCellHeader from '@webapp/components/survey/SurveyForm/nodeDefs/components/NodeDefTableCellHeader'
import { SortToggle } from '@webapp/components/Table'
import { useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'

import { useColumn } from './store'

/**
 * Returns the node def field (e.g. code, label) shown in the specified view column.
 * @param {object} params - Parameters.
 * @param {string} params.columnName - View column name.
 * @returns {string} The field name.
 */
const getFieldByViewColumnName = ({ columnName, nodeDef }) => {
  if (columnName === NodeDef.getName(nodeDef)) {
    if (NodeDef.isTaxon(nodeDef) || NodeDef.isCode(nodeDef)) {
      return 'code'
    }
    if (NodeDef.isCoordinate(nodeDef)) {
      // the point column shows the WGS84 lat/long of the coordinate
      return 'lat_long'
    }
  }
  return ColumnNodeDef.extractColumnName({ nodeDef, columnName })
}

const getColLabelKey = ({ columnName, nodeDef }) => {
  const field = getFieldByViewColumnName({ columnName, nodeDef })
  const fieldCamelized = A.camelize(field)
  const nodeDefTypePrefix = `nodeDef${StringUtils.capitalizeFirstLetter(NodeDef.getType(nodeDef))}`
  return `surveyForm:${nodeDefTypePrefix}.${fieldCamelized}`
}

type ColumnHeaderProps = {
  codesVisible: boolean
  codeLabelsVisible: boolean
  colWidth: number
  dataLoading?: boolean
  nodeDef: ArenaAnyNodeDef
  nodeDefLabelType: NodeDef.NodeDefLabelType
  onChangeQuery: (...args: any[]) => any
  percentageVisible?: boolean
  query: Query.QueryItem
  sortableVariablesByUuid: Record<ArenaUuid, any>
}

const ColumnHeader = (props: ColumnHeaderProps) => {
  const {
    codesVisible,
    codeLabelsVisible,
    colWidth,
    dataLoading,
    nodeDef,
    nodeDefLabelType,
    onChangeQuery,
    percentageVisible = false,
    query,
    sortableVariablesByUuid,
  } = props

  const i18n = useI18n()
  const lang = useSurveyPreferredLang()

  const {
    modeEdit,
    columnNames,
    isMeasure,
    aggregateFunctions,
    noCols,
    percentageColumnsVisible,
    widthInner,
    widthOuter,
  } = useColumn({
    codesVisible,
    codeLabelsVisible,
    query,
    colWidth,
    nodeDef,
    percentageVisible,
  })

  const nodeDefUuid = NodeDef.getUuid(nodeDef)
  const nodeDefLabel = NodeDef.getLabel(nodeDef, lang, nodeDefLabelType)

  const sortableVariable = sortableVariablesByUuid[nodeDefUuid]
  const sortable = Boolean(sortableVariable) && !modeEdit
  const sort = Query.getSort(query)
  const sortCriteriaIndex = sortable
    ? sort.findIndex((sortCriteria) => SortCriteria.getVariable(sortCriteria) === sortableVariable.value)
    : -1
  const sortCriteria = sortCriteriaIndex >= 0 ? sort[sortCriteriaIndex] : null
  const sortToggleSort = {
    by: sortCriteria ? sortableVariable.value : null,
    order: sortCriteria ? SortCriteria.getOrder(sortCriteria) : null,
  }

  const handleSortBy = () => {
    if (dataLoading) return

    let sortUpdated
    if (!sortCriteria) {
      const newSortCriteria = SortCriteria.assocOrderAsc(
        SortCriteria.assocVariable({ variable: sortableVariable.value, label: sortableVariable.label })(
          SortCriteria.create()
        )
      )
      sortUpdated = Sort.addSortCriteria(newSortCriteria)(sort)
    } else if (SortCriteria.isOrderAsc(sortCriteria)) {
      sortUpdated = Sort.updateSortCriteria(sortCriteriaIndex, SortCriteria.assocOrderDesc(sortCriteria))(sort)
    } else {
      sortUpdated = Sort.deleteSortCriteria(sortCriteriaIndex)(sort)
    }
    onChangeQuery(Query.assocSort(sortUpdated)(query))
  }

  return (
    <div className="table__cell" style={{ width: widthOuter }}>
      <div className="table__cell-content-wrapper width100">
        {modeEdit ? (
          <NodeDefTableCellHeader nodeDef={nodeDef} label={nodeDefLabel} lang={lang} />
        ) : (
          <>
            {sortable && (
              <SortToggle
                disabled={dataLoading}
                sort={sortToggleSort}
                field={sortableVariable.value}
                handleSortBy={handleSortBy}
              />
            )}
            <span className="ellipsis">{nodeDefLabel}</span>
          </>
        )}
      </div>

      {noCols > 1 && !modeEdit && !isMeasure && (
        <div className="table__inner-cell">
          {columnNames.map((columnName) => (
            <div key={columnName} style={{ width: widthInner }}>
              {i18n.t(getColLabelKey({ columnName, nodeDef }))}
            </div>
          ))}
        </div>
      )}
      {isMeasure && (
        <div className="table__inner-cell">
          {aggregateFunctions.map((aggregateFn) => {
            const isCustomAggregateFunction = !Object.values(Query.DEFAULT_AGGREGATE_FUNCTIONS).includes(aggregateFn)
            const customAggregateFunction = isCustomAggregateFunction
              ? NodeDef.getAggregateFunctionByUuid(aggregateFn)(nodeDef)
              : null
            const aggregateFunctionLabel = isCustomAggregateFunction
              ? customAggregateFunction?.name
              : i18n.t(`common.${aggregateFn}`)
            return (
              <Fragment key={`${nodeDefUuid}_${aggregateFn}`}>
                <div style={{ width: widthInner }}>{aggregateFunctionLabel}</div>
                {percentageColumnsVisible && <div style={{ width: widthInner }}>%</div>}
              </Fragment>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ColumnHeader
