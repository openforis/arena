import classNames from 'classnames'

import type { ArenaAnyNodeDef } from '@openforis/arena-core'

import { Query } from '@common/model/query'
import * as NodeDef from '@core/survey/nodeDef'
import { type CodeViewSettings, getNodeDefCodeView } from '@webapp/components/survey/codeViewOptions'

import { ColumnData, ColumnDataEdit } from './Column'
import LinkRecord from './LinkRecord'

type RowDataProps = {
  className?: string
  codeViewSettings: CodeViewSettings
  colIndexWidth: number
  colWidth: number
  nodeDefCols: ArenaAnyNodeDef[]
  query: Query.QueryItem
  row: Record<string, any>
  // row number or label (e.g. total row)
  rowNo: number | string
  totals?: Record<string, any>
}

const RowData = (props: RowDataProps) => {
  const { className, codeViewSettings, colIndexWidth, colWidth, nodeDefCols, query, row, rowNo, totals = null } = props

  return (
    <div key={rowNo} className={classNames('table__row', className)}>
      <div style={{ width: colIndexWidth }}>
        {Query.isModeRawEdit(query) ? <LinkRecord row={row} rowNo={rowNo} /> : rowNo}
      </div>

      {nodeDefCols.map((nodeDef) =>
        Query.isModeRawEdit(query) ? (
          <ColumnDataEdit
            key={NodeDef.getUuid(nodeDef)}
            colWidth={colWidth}
            nodeDef={nodeDef}
            query={query}
            row={row}
          />
        ) : (
          <ColumnData
            key={NodeDef.getUuid(nodeDef)}
            {...getNodeDefCodeView({ nodeDef, settings: codeViewSettings })}
            query={query}
            colWidth={colWidth}
            nodeDef={nodeDef}
            row={row}
            totals={totals}
          />
        )
      )}
    </div>
  )
}

export default RowData
