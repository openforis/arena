import { useCallback } from 'react'
import axios from 'axios'

import * as A from '@core/arena'
import { FileFormats } from '@core/fileFormats'
import { prepareItemImagesImportZip } from '@webapp/components/survey/ItemImages'
import { objectToFormData } from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { useSurveyId } from '@webapp/store/survey'
import { NotificationActions } from '@webapp/store/ui'
import { FileUtils } from '@webapp/utils/fileUtils'
import { State } from '../../state'

const zipFileFormatOrUndefined = (file: File) =>
  FileUtils.getExtension(file)?.toLowerCase() === FileFormats.zip ? FileFormats.zip : undefined

export const useUploadCategory = ({ setState }) => {
  const dispatch = useAppDispatch()
  const surveyId = useSurveyId()

  return useCallback(
    async ({ categoryUuid, file, onUploadProgress, imagesQuality }) => {
      const fileFormat = FileUtils.determineFileFormatFromFileName(file.name) ?? zipFileFormatOrUndefined(file)
      // ZIP file with the item images: the images are resized before the upload
      const fileToUpload =
        fileFormat === FileFormats.zip ? await prepareItemImagesImportZip({ file, quality: imagesQuality }) : file
      const formData = objectToFormData({ file: fileToUpload, fileFormat })
      const {
        data: { summary, error },
      } = await axios.post(`/api/survey/${surveyId}/categories/${categoryUuid}/upload`, formData, {
        onUploadProgress,
      })
      if (error) {
        const { key, params } = error
        dispatch(NotificationActions.notifyError({ key: key ?? error, params }))
      } else if (summary) {
        setState(A.pipe(State.assocImportSummary({ summary }), State.assocFileFormat({ fileFormat })))
      }
    },
    [dispatch, setState, surveyId]
  )
}
