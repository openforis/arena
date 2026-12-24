import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import classNames from 'classnames'
import type { Compactor, Layout, LayoutItem } from 'react-grid-layout'
import { cloneLayout, getCompactor, Responsive, useContainerWidth } from 'react-grid-layout'
import { absoluteStrategy } from 'react-grid-layout/core'
import { useSelector } from 'react-redux'

import type { ArenaNodeDefEntityChildPosition, ArenaRecordNode, ArenaUuid } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import { NodeDefLayoutSizes } from '@core/survey/nodeDefLayoutSizes'
import * as Survey from '@core/survey/survey'
import { useIsMountedRef } from '@webapp/components/hooks'
import { isChildHiddenWhenNotRelevant } from '@webapp/components/survey/SurveyForm/nodeDefs/nodeDefChildVisibility'
import NodeDefSwitch from '@webapp/components/survey/SurveyForm/nodeDefs/NodeDefSwitch'
import { useAppDispatch } from '@webapp/store'
import { NodeDefsActions, SurveyState } from '@webapp/store/survey'
import { useRecord } from '@webapp/store/ui/record'
import { useAuthCanEditSurvey } from '@webapp/store/user'

import { pushDownItemsOverlappingResizedItem } from './gridLayoutPushDown'

// when dragging, items cannot overlap and are not compacted
const dragCompactor: Compactor = getCompactor(null, false, true)

const rowMinHeight = 5 // in "rem" unit
// form designer grid, in px
const editRowHeight = 70
const editRowMargin = 5

type NodeDefEntityFormGridProps = {
  nodeDef: any
  childDefs?: any[]
  recordUuid?: ArenaUuid
  node?: ArenaRecordNode
  edit?: boolean
  entry?: boolean
  preview?: boolean
  canEditRecord?: boolean
  canAddNode?: boolean
}

const NodeDefEntityFormGrid = (props: NodeDefEntityFormGridProps) => {
  const {
    canAddNode = false,
    canEditRecord = false,
    childDefs = [],
    edit = false,
    entry = false,
    node = null,
    nodeDef,
    preview = false,
    recordUuid = null,
  } = props

  const dispatch = useAppDispatch()

  const entryContainerRef = useRef(null)
  const layoutAtResizeStartRef = useRef<LayoutItem[] | null>(null)
  const resizedItemKeyRef = useRef<string | null>(null)
  const [resizing, setResizing] = useState(false)

  const survey = useSelector(SurveyState.getSurvey)
  const record = useRecord()
  const cycle = useSelector(SurveyState.getSurveyCycleKey)

  const canEditDef = useAuthCanEditSurvey()

  const mountedRef = useIsMountedRef({ delay: 200 })
  const { width: gridWidth, containerRef: gridRef } = useContainerWidth()

  const surveyInfo = Survey.getSurveyInfo(survey)
  const nodeUuid = Node.getUuid(node)
  const nodeDefUuid = NodeDef.getUuid(nodeDef)

  // on node def or node change, scroll inner container to top
  useEffect(() => {
    const innerContainer = gridRef.current ?? entryContainerRef.current
    if (innerContainer) {
      innerContainer.scrollTop = 0
    }
  }, [gridRef, nodeDefUuid, nodeUuid])

  const onChangeLayout = useCallback(
    (layout) => {
      if (window.innerWidth >= 480 && layout.length > 0) {
        dispatch(
          NodeDefsActions.putNodeDefLayoutProp({ nodeDef, key: NodeDefLayout.keys.layoutChildren, value: layout })
        )
      }
    },
    [dispatch, nodeDef]
  )

  const onResizeStart = useCallback((layout: Layout, oldItem: LayoutItem | null) => {
    layoutAtResizeStartRef.current = cloneLayout(layout)
    resizedItemKeyRef.current = oldItem?.i ?? null
    // collisions are prevented only when dragging: when resizing, the items below are pushed down (resizeCompactor)
    setResizing(true)
  }, [])

  // react-grid-layout applies the compactor to the layout with the resized item at its new size
  const resizeCompactor: Compactor = useMemo(
    () => ({
      type: null,
      allowOverlap: false,
      preventCollision: false,
      compact: (layout: Layout): Layout => {
        const layoutCloned = cloneLayout(layout)
        const layoutAtResizeStart = layoutAtResizeStartRef.current
        const resizedItem = layoutCloned.find((item) => item.i === resizedItemKeyRef.current)
        if (!layoutAtResizeStart || !resizedItem) return layoutCloned
        return pushDownItemsOverlappingResizedItem({ layout: layoutCloned, resizedItem, layoutAtResizeStart })
      },
    }),
    []
  )

  const onResizeStop = useCallback(
    (layout: Layout) => {
      layoutAtResizeStartRef.current = null
      resizedItemKeyRef.current = null
      setResizing(false)
      onChangeLayout(layout)
    },
    [onChangeLayout]
  )

  const columns = NodeDefLayout.getColumnsNo(cycle)(nodeDef)
  const nodeDefsInnerPage = useMemo(() => NodeDefLayout.rejectNodeDefsWithPage(cycle)(childDefs), [childDefs, cycle])
  const visibleNodeDefsInnerPage = useMemo(() => {
    if (!entry) return nodeDefsInnerPage
    return nodeDefsInnerPage.filter(
      (nodeDefInnerPage) =>
        // hide hidden read-only fields
        !(NodeDef.isReadOnly(nodeDefInnerPage) && NodeDef.isHidden(nodeDefInnerPage)) &&
        // hide not applicable empty fields marked as 'hidden when not applicable'
        !isChildHiddenWhenNotRelevant({ cycle, record, parentNode: node, childDef: nodeDefInnerPage }) &&
        // hide not visible fields
        Node.isChildVisible(nodeDefInnerPage.uuid)(node)
    )
  }, [cycle, entry, node, nodeDefsInnerPage, record])

  const rdgLayoutOriginal = NodeDefLayout.getLayoutChildren(cycle)(nodeDef)
  const rdgLayout = useMemo(
    () =>
      (entry
        ? Node.getNodeLayoutChildren({
            cycle,
            nodeDef,
            childDefs,
            isChildHidden: (childDef) => isChildHiddenWhenNotRelevant({ cycle, record, parentNode: node, childDef }),
          })(node)
        : rdgLayoutOriginal
      ).map((layoutChildItem) => {
        // in form layout the children are grid positions
        const gridItem = layoutChildItem as ArenaNodeDefEntityChildPosition
        const { i: gridItemNodeDefUuid } = gridItem

        const gridItemNodeDef = gridItemNodeDefUuid ? Survey.getNodeDefByUuid(gridItemNodeDefUuid)(survey) : null
        if (!gridItemNodeDef) return gridItem

        // calculate min and max height at runtime in case we change them in the future
        const minH = NodeDefLayoutSizes.getMinGridItemHeight({ nodeDef: gridItemNodeDef })
        const maxH = NodeDefLayoutSizes.getMaxGridItemHeight({ nodeDef: gridItemNodeDef })
        return { ...gridItem, minH, maxH }
      }),
    [childDefs, cycle, entry, node, nodeDef, rdgLayoutOriginal, record, survey]
  )
  // react-grid-layout items: the layout children positions (w, h always set in form layout)
  const gridLayout = rdgLayout as LayoutItem[]

  const styleByNodeDefUuid = useMemo(() => {
    if (!entry) {
      // react-grid-layout sets position and size
      return Object.fromEntries(
        rdgLayout.map(({ h, i, minH = 1 }) => {
          const rows = Math.max(minH, h)
          return [i, { '--grid-item-min-height': `${rows * editRowHeight + (rows - 1) * editRowMargin}px` }]
        })
      )
    }
    let lastColumnEnd = 0
    let lastRowOffset = 0
    let currentRowMaxRowEnd = 0
    return rdgLayout.reduce((acc, layoutItem) => {
      const { h, i, minH = 1, x, y, w } = layoutItem
      const minHeight = `${Math.max(minH, h) * rowMinHeight}rem`

      const newRow = x < lastColumnEnd - 1

      const rowOffset = newRow ? Math.max(currentRowMaxRowEnd - y, 0) : lastRowOffset

      const gridRowStart = y + 1 + rowOffset
      const gridRowEnd = gridRowStart + h - 1
      const gridColumnStart = x + 1
      const gridColumnEnd = gridColumnStart + w

      const childDef = Survey.getNodeDefByUuid(i)(survey)
      // a multiple taxon attribute keeps the height set in the designer: its values scroll inside it
      const height = childDef && NodeDef.isTaxon(childDef) && NodeDef.isMultiple(childDef) ? minHeight : undefined

      acc[i] = {
        gridColumnStart,
        gridColumnEnd,
        gridRowStart,
        gridRowEnd,
        minHeight,
        height,
        // height set in the designer, used to size the content (e.g. image preview)
        '--grid-item-min-height': minHeight,
      }

      currentRowMaxRowEnd = newRow ? gridRowEnd : Math.max(currentRowMaxRowEnd, gridRowEnd)
      lastColumnEnd = gridColumnEnd
      lastRowOffset = rowOffset
      return acc
    }, {})
  }, [entry, rdgLayout, survey])

  const visibleNodeDefsComponents = useMemo(
    () =>
      visibleNodeDefsInnerPage.map((childDef) => {
        const nodeDefUuid = NodeDef.getUuid(childDef)
        const style = styleByNodeDefUuid[nodeDefUuid]
        return (
          <div key={nodeDefUuid} className={classNames('grid-item', { 'fixed-height': !!style?.height })} style={style}>
            <NodeDefSwitch
              edit={edit}
              entry={entry}
              preview={preview}
              recordUuid={recordUuid}
              surveyInfo={surveyInfo}
              surveyCycleKey={cycle}
              nodeDef={childDef}
              parentNode={node}
              canEditDef={canEditDef}
              canEditRecord={canEditRecord}
              canAddNode={canAddNode}
            />
          </div>
        )
      }),
    [
      canAddNode,
      canEditDef,
      canEditRecord,
      cycle,
      edit,
      entry,
      node,
      preview,
      recordUuid,
      styleByNodeDefUuid,
      surveyInfo,
      visibleNodeDefsInnerPage,
    ]
  )

  if (nodeDefsInnerPage.length === 0) return null

  if (edit) {
    return (
      <Responsive
        // the grid element is measured (as WidthProvider did in react-grid-layout v2) and scrolled to top on change
        ref={gridRef}
        width={gridWidth}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        autoSize={entry}
        rowHeight={editRowHeight}
        cols={{ lg: columns, md: columns, sm: columns, xs: columns, xxs: 1 }}
        layouts={{ lg: gridLayout, md: gridLayout, sm: gridLayout, xs: gridLayout }}
        containerPadding={canEditDef ? [15, 40] : [15, 15]}
        margin={[editRowMargin, editRowMargin]}
        // pressing the edit buttons or dragging a table column must not drag the grid item
        dragConfig={{
          enabled: canEditDef,
          cancel: '.survey-form__node-def-edit-buttons, .survey-form__node-def-entity-table-cell',
        }}
        resizeConfig={{ enabled: canEditDef }}
        compactor={resizing ? resizeCompactor : dragCompactor}
        positionStrategy={absoluteStrategy}
        // eslint-disable-next-line react-hooks/refs -- mountedRef only flips after the initial render (pre-existing)
        className={classNames('survey-form__node-def-entity-form-grid', { mounted: !!mountedRef.current })}
        onDragStop={onChangeLayout}
        onResizeStart={onResizeStart}
        onResizeStop={onResizeStop}
      >
        {visibleNodeDefsComponents}
      </Responsive>
    )
  }

  return (
    <div
      className="survey-form__node-def-entity-form-grid-entry"
      ref={entryContainerRef}
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {visibleNodeDefsComponents}
    </div>
  )
}

export default NodeDefEntityFormGrid
