import { useCallback, useEffect } from 'react'

import * as A from '@core/arena'
import * as NodeDef from '@core/survey/nodeDef'
import * as Validation from '@core/validation/validation'
import { Checkbox } from '@webapp/components/form'
import ButtonGroup from '@webapp/components/form/ButtonGroup'
import { FormItem, Input } from '@webapp/components/form/Input'
import { useI18n } from '@webapp/store/system'

import { NodeDefSingleExpressionProp } from './ExpressionsProp/NodeDefSingleExpressionProp'
import { State, useNodeDefEditReadOnly } from './store'

const fileTypes = Object.keys(NodeDef.fileTypeValues).map((key) => ({
  key,
  label: `nodeDefEdit:fileProps.fileTypes.${key}`,
}))

type FilePropsProps = {
  state: Record<string, any>
  Actions: Record<string, any>
}

const FileProps = (props: FilePropsProps) => {
  const { state, Actions } = props

  const i18n = useI18n()
  const readOnly = useNodeDefEditReadOnly()

  const nodeDef = State.getNodeDef(state)
  const validation = State.getValidation(state)

  const selectFileType = useCallback(
    (value) => {
      Actions.setProp({ state, key: NodeDef.propKeys.fileType, value })
    },
    [Actions, state]
  )

  useEffect(() => {
    if (A.isEmpty(NodeDef.getFileType(nodeDef))) {
      selectFileType(NodeDef.fileTypeValues.other)
    }
  }, [nodeDef, selectFileType])

  return (
    <>
      {NodeDef.isNumberOfFilesEnabled(nodeDef) && (
        <FormItem label="">
          <p>{i18n.t('nodeDefEdit:fileProps.numberOfFiles')}</p>
        </FormItem>
      )}
      <FormItem label="nodeDefEdit:fileProps.maxFileSize">
        <Input
          className="max-file-size"
          disabled={readOnly}
          placeholder="nodeDefEdit:fileProps.maxFileSize"
          value={NodeDef.getMaxFileSize(nodeDef)}
          type="number"
          onChange={(value) => Actions.setProp({ state, key: NodeDef.propKeys.maxFileSize, value })}
          validation={Validation.getFieldValidation(NodeDef.propKeys.maxFileSize)(validation)}
        />
      </FormItem>
      <FormItem label="nodeDefEdit:fileProps.fileNameExpression">
        <NodeDefSingleExpressionProp
          canBeConstant
          excludeCurrentNodeDef
          isBoolean={false}
          nodeDef={nodeDef}
          onChange={({ query: value }) => {
            Actions.setProp({ state, key: NodeDef.keysPropsAdvanced.fileNameExpression, value })
          }}
          qualifier="fileNameExpression"
          query={NodeDef.getFileNameExpression(nodeDef)}
          validation={Validation.getFieldValidation(NodeDef.keysPropsAdvanced.fileNameExpression)(validation)}
        />
      </FormItem>
      <FormItem label="nodeDefEdit:fileProps.fileType">
        <div className="form-item_body">
          <ButtonGroup
            disabled={readOnly}
            selectedItemKey={NodeDef.getFileType(nodeDef)}
            onChange={selectFileType}
            items={fileTypes}
          />
          {NodeDef.canShowImagePreview(nodeDef) && (
            <Checkbox
              checked={NodeDef.isImagePreviewShown(nodeDef)}
              disabled={readOnly}
              label="nodeDefEdit:fileProps.showImagePreview"
              onChange={(value) => Actions.setProp({ state, key: NodeDef.propKeys.imagePreviewShown, value })}
            />
          )}
          {NodeDef.canShowGeotagInformation(nodeDef) && (
            <Checkbox
              checked={NodeDef.isGeotagInformationShown(nodeDef)}
              disabled={readOnly}
              label="nodeDefEdit:fileProps.showGeotagInformation"
              onChange={(value) => Actions.setProp({ state, key: NodeDef.propKeys.geotagInformationShown, value })}
            />
          )}
          {NodeDef.canAllowScreenCaptureInMap(nodeDef) && (
            <Checkbox
              checked={NodeDef.isScreenCaptureInMapAllowed(nodeDef)}
              disabled={readOnly}
              label="nodeDefEdit:fileProps.allowScreenCaptureInMap"
              onChange={(value) => Actions.setProp({ state, key: NodeDef.propKeys.screenCaptureInMapAllowed, value })}
            />
          )}
        </div>
      </FormItem>
    </>
  )
}

export default FileProps
