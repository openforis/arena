import { useCallback } from 'react'

import * as JobSerialized from '@common/job/jobSerialized'
import { FileFormats } from '@core/fileFormats'
import * as ItemImageUtils from '@core/survey/itemImage'
import * as Taxonomy from '@core/survey/taxonomy'
import { prepareItemImagesImportZip } from '@webapp/components/survey/ItemImages'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { JobActions } from '@webapp/store/app'
import { SurveyActions, useSurveyId } from '@webapp/store/survey'
import { NotificationActions } from '@webapp/store/ui'
import { FileUtils } from '@webapp/utils/fileUtils'
import { State } from '../state'

import { useRefreshTaxonomy } from './useRefreshTaxonomy'

// ZIP: table file with the taxon images
const allowedFileFormats = new Set([FileFormats.csv, FileFormats.xlsx, FileFormats.zip])

const zipFileFormatOrUndefined = (file: File) =>
  FileUtils.getExtension(file)?.toLowerCase() === FileFormats.zip ? FileFormats.zip : undefined

export const useUpload = ({ setState }) => {
  const dispatch = useAppDispatch()

  const refreshTaxonomy = useRefreshTaxonomy({ setState })
  const surveyId = useSurveyId()

  const onUploadComplete = useCallback(
    async ({ taxonomyUuid, job }) => {
      await refreshTaxonomy({ taxonomyUuid })
      dispatch(SurveyActions.metaUpdated())
      const jobResult = JobSerialized.getResult(job)
      const missingPublishedTaxaCodes = jobResult?.missingPublishedTaxaCodes
      const missingPublishedTaxaCodesTotal = jobResult?.missingPublishedTaxaCodesTotal
      if (missingPublishedTaxaCodesTotal > 0) {
        dispatch(JobActions.hideJobMonitor())

        const codes = missingPublishedTaxaCodes.join(', ')
        const extra = missingPublishedTaxaCodesTotal - missingPublishedTaxaCodes.length
        const key =
          extra > 0 ? 'taxonomy.edit.importMissingPublishedTaxaTruncated' : 'taxonomy.edit.importMissingPublishedTaxa'

        dispatch(
          NotificationActions.notifyWarning({
            key,
            params: { count: missingPublishedTaxaCodesTotal, codes, extra },
            autoHide: false,
          })
        )
      }
    },
    [dispatch, refreshTaxonomy]
  )

  return useCallback(
    async ({ state, file }) => {
      const fileFormat = FileUtils.determineFileFormatFromFileName(file.name) ?? zipFileFormatOrUndefined(file)
      if (!allowedFileFormats.has(fileFormat)) {
        const extension = FileUtils.getExtension(file)
        dispatch(
          NotificationActions.notifyWarning({ key: 'dropzone.error.invalidFileExtension', params: { extension } })
        )
        return
      }
      const taxonomy = State.getTaxonomy(state)
      const taxonomyUuid = Taxonomy.getUuid(taxonomy)
      // the images in the ZIP file are resized before the upload
      const fileToUpload =
        fileFormat === FileFormats.zip
          ? await prepareItemImagesImportZip({ file, quality: ItemImageUtils.getQuality(taxonomy) })
          : file
      const formData = API.objectToFormData({ file: fileToUpload, fileFormat })

      const { data } = await API.uploadTaxa({ surveyId, taxonomyUuid, formData })

      dispatch(
        JobActions.showJobMonitor({
          job: data.job,
          onComplete: (job) => onUploadComplete({ taxonomyUuid, job }),
        })
      )
    },
    [dispatch, onUploadComplete, surveyId]
  )
}
