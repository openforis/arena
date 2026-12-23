import './SurveyForm.scss'
import './react-grid-layout.scss'

import { useCallback, useEffect } from 'react'
import classNames from 'classnames'
import { connect } from 'react-redux'

import type { ArenaAnyNodeDef, ArenaRecordNode, ArenaUuid } from '@openforis/arena-core'

import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import * as Survey from '@core/survey/survey'
import { appModuleUri, designerModules } from '@webapp/app/appModules'
import { Split } from '@webapp/components'
import { AppIcon } from '@webapp/components/AppIcon'
import { ButtonIconClose } from '@webapp/components/buttons'
import { ButtonGroup } from '@webapp/components/form'
import { useLocationPathMatcher, useOnUpdate } from '@webapp/components/hooks'
import { NodeDefTreeSelect } from '@webapp/components/survey/NodeDefsSelector'
import { TreeSelectViewMode } from '@webapp/model'
import { useIsSidebarOpened } from '@webapp/service/storage/sidebar'
import { useAppDispatch } from '@webapp/store'
import { SurveyState, useIsSurveyDirty, useSurvey } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { RecordActions, RecordState } from '@webapp/store/ui/record'
import {
  SurveyFormActions,
  SurveyFormState,
  useActiveNodeDefUuid,
  useNotAvailableEntityPageUuids,
  useTreeSelectViewMode,
} from '@webapp/store/ui/surveyForm'
import { dispatchWindowResize } from '@webapp/utils/domUtils'
import { TestId } from '@webapp/utils/testId'
import NodeDefDetails from '../NodeDefDetails'

import AddNodeDefPanel from './components/AddNodeDefPanel'
import { FormPagesEditButtons } from './components/FormPageEditButtons'
import { RecordCompletionBar } from './components/RecordCompletionBar'
import { RecordTreeItemStatusSuffix } from './components/RecordTreeItemStatusSuffix'
import FormHeader from './FormHeader'
import NodeDefSwitch from './nodeDefs/NodeDefSwitch'

const hasChildrenInSamePage = ({ survey, surveyCycleKey, nodeDef }) =>
  Survey.getNodeDefChildren({ nodeDef })(survey).some((childDef) =>
    NodeDefLayout.isDisplayInParentPage(surveyCycleKey)(childDef)
  )

const treeSelectViewModeItems = Object.keys(TreeSelectViewMode).map((mode) => ({
  key: mode,
  label: `surveyForm:nodeDefsTreeSelectMode.${mode}`,
}))

type SurveyFormProps = {
  activePageNodeDef: ArenaAnyNodeDef
  analysis?: boolean
  canEditDef?: boolean
  canEditRecord?: boolean
  disableLockUnlock?: boolean
  disableValidationReport?: boolean
  edit?: boolean
  entry?: boolean
  hasNodeDefAddChildTo?: boolean
  parentNode?: ArenaRecordNode
  preview?: boolean
  recordUuid?: ArenaUuid
  showPageNavigation?: boolean
  surveyInfo: Record<string, any>
  surveyCycleKey: string
}

const SurveyForm = (props: SurveyFormProps) => {
  const {
    analysis = false,
    surveyInfo = null,
    // Form in edit mode
    edit = false,
    // Form in data entry mode
    entry = false,
    // Form in preview mode
    preview = false,
    // Can edit the form definition
    canEditDef = false,
    // Uuid of current record
    recordUuid = null,

    surveyCycleKey,
    activePageNodeDef,
    hasNodeDefAddChildTo,
    showPageNavigation,
    canEditRecord,
    parentNode,

    disableLockUnlock = false,
    disableValidationReport = false,
  } = props

  const i18n = useI18n()
  const dispatch = useAppDispatch()
  const notAvailablePageEntityDefsUuids = useNotAvailableEntityPageUuids({ edit })

  const isSideBarOpened = useIsSidebarOpened()
  const survey = useSurvey()
  const surveyIsDirty = useIsSurveyDirty()
  const treeSelectViewMode = useTreeSelectViewMode()
  const viewOnlyPages = treeSelectViewMode === TreeSelectViewMode.onlyPages
  const selectedNodeDefUuid = useActiveNodeDefUuid()

  const editAllowed = edit && canEditDef

  const className = classNames('survey-form', {
    edit: editAllowed,
    entry,
    'form-actions-off': !hasNodeDefAddChildTo,
    'page-navigation-off': !showPageNavigation,
    'form-preview': preview,
  })

  // If showPageNavigation, addNodeDefAddChildTo or sideBar change, trigger window resize to re-render react-grid-layout form
  useOnUpdate(() => {
    const reactGridLayoutElems = document.querySelectorAll('.react-grid-layout')
    for (const el of reactGridLayoutElems) {
      el.classList.remove('mounted')
    }

    dispatchWindowResize()
    setTimeout(() => {
      for (const el of reactGridLayoutElems) {
        el.classList.add('mounted')
      }
    }, 100)
  }, [showPageNavigation, hasNodeDefAddChildTo, isSideBarOpened])

  // On cycle update, reset form
  useOnUpdate(() => {
    dispatch(SurveyFormActions.resetForm())
  }, [surveyCycleKey])

  useEffect(() => {
    // on mount, if edit is allowed and node def is empty, show add child to sidebar
    if (
      editAllowed &&
      !hasNodeDefAddChildTo &&
      NodeDef.isEntity(activePageNodeDef) &&
      !hasChildrenInSamePage({ survey, surveyCycleKey, nodeDef: activePageNodeDef })
    ) {
      dispatch(SurveyFormActions.setFormNodeDefAddChildTo(activePageNodeDef))
    }

    // OnUnmount if it's in editAllowed mode, set nodeDefAddChildTo to null
    return () => {
      if (editAllowed) {
        dispatch(SurveyFormActions.setFormNodeDefAddChildTo(null))
      }
    }
  }, [])

  const pathMatcher = useLocationPathMatcher()

  useEffect(() => {
    // reset form on unmount and not editing survey form or node def
    return () => {
      // the entity navigation state should remain if we open a nodeDef
      if (
        !pathMatcher(appModuleUri(designerModules.formDesigner)) &&
        !pathMatcher(`${appModuleUri(designerModules.nodeDef)}:uuid`)
      ) {
        dispatch(SurveyFormActions.resetForm())
      }
    }
  }, [])

  const onNodeDefTreeSelect = useCallback(
    (nodeDefToSelect) => {
      if (viewOnlyPages) {
        const showAddChildTo =
          NodeDefLayout.isRenderForm(surveyCycleKey)(nodeDefToSelect) &&
          !hasChildrenInSamePage({ survey, surveyCycleKey, nodeDef: nodeDefToSelect })
        dispatch(SurveyFormActions.setFormActivePage({ nodeDef: nodeDefToSelect, showAddChildTo }))
      } else {
        dispatch(SurveyFormActions.setFormActiveNodeDefUuid(NodeDef.getUuid(nodeDefToSelect)))
      }
    },
    [dispatch, survey, surveyCycleKey, viewOnlyPages]
  )

  const isNodeDefIncluded = useCallback(
    (nodeDefArg) => !notAvailablePageEntityDefsUuids.includes(NodeDef.getUuid(nodeDefArg)),
    [notAvailablePageEntityDefsUuids]
  )

  if (!activePageNodeDef) {
    return null
  }

  const internalContainer = viewOnlyPages ? (
    <NodeDefSwitch
      surveyInfo={surveyInfo}
      surveyCycleKey={surveyCycleKey}
      nodeDef={activePageNodeDef}
      edit={edit}
      entry={entry}
      preview={preview}
      recordUuid={recordUuid}
      parentNode={parentNode}
      canEditDef={canEditDef}
      canEditRecord={canEditRecord}
    />
  ) : (
    <NodeDefDetails nodeDefUuid={selectedNodeDefUuid} />
  )

  return (
    <div className="survey-form-wrapper">
      <FormHeader
        disableLockUnlock={disableLockUnlock}
        disableValidationReport={disableValidationReport}
        edit={edit}
        analysis={analysis}
        entry={entry}
        preview={preview}
        canEditDef={canEditDef}
      />

      {preview && (
        <div className="survey-form__preview-label">
          <AppIcon name="view" size={14} />
          {i18n.t('common.preview')}
          <ButtonIconClose
            label="surveyForm:formEntryActions.closePreview"
            onClick={() => dispatch(RecordActions.deleteRecordUuidPreview())}
            testId={TestId.surveyForm.previewCloseBtn}
          />
        </div>
      )}

      <div className={className} data-testid={TestId.surveyForm.surveyForm}>
        {showPageNavigation && (
          <Split sizes={[20, 80]} minSize={[0, 300]}>
            <div className="survey-form__sidebar">
              {entry && <RecordCompletionBar />}
              <NodeDefTreeSelect
                disableSelection={surveyIsDirty}
                isNodeDefIncluded={isNodeDefIncluded}
                nodeDefUuidActive={viewOnlyPages ? NodeDef.getUuid(activePageNodeDef) : selectedNodeDefUuid}
                onlyPages={viewOnlyPages}
                includeMultipleAttributes={!viewOnlyPages}
                includeSingleAttributes={!viewOnlyPages}
                includeSingleEntities
                onSelect={onNodeDefTreeSelect}
                showExpandButton={!entry}
                renderItemSuffix={
                  entry
                    ? (item, { isExpanded }) => <RecordTreeItemStatusSuffix item={item} isExpanded={isExpanded} />
                    : undefined
                }
              />
              {edit && (
                <div className="display-flex sidebar-bottom-bar">
                  <ButtonGroup
                    disabled={surveyIsDirty}
                    items={treeSelectViewModeItems}
                    onChange={(mode) => dispatch(SurveyFormActions.setTreeSelectViewMode(mode))}
                    selectedItemKey={treeSelectViewMode}
                  />
                  {canEditDef && viewOnlyPages && <FormPagesEditButtons />}
                </div>
              )}
            </div>
            <div className="survey-form__internal-container-wrapper width100 height100">{internalContainer}</div>
          </Split>
        )}
        {!showPageNavigation && internalContainer}
        {editAllowed && hasNodeDefAddChildTo && <AddNodeDefPanel />}
      </div>
    </div>
  )
}

const mapStateToProps = (state, props) => {
  const survey = SurveyState.getSurvey(state)
  const surveyInfo = Survey.getSurveyInfo(survey)
  const activePageNodeDef = SurveyFormState.getFormActivePageNodeDef(state)
  const hasNodeDefAddChildTo = Boolean(SurveyFormState.getNodeDefAddChildTo(state))
  const record = RecordState.getRecord(state)
  const showPageNavigation = SurveyFormState.showPageNavigation(state)

  const mapEntryProps = () => ({
    parentNode: activePageNodeDef ? SurveyFormState.getFormPageParentNode(activePageNodeDef)(state) : null,
    recordUuid: Record.getUuid(record),
  })

  return {
    surveyInfo,
    surveyCycleKey: SurveyState.getSurveyCycleKey(state),
    activePageNodeDef,
    hasNodeDefAddChildTo,
    showPageNavigation,
    analysis: Record.isInAnalysisStep(record),
    ...(props.entry && record ? mapEntryProps() : {}),
  }
}

export default connect(mapStateToProps)(SurveyForm)
