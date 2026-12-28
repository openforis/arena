import type { ArenaUuid } from '@openforis/arena-core'

import {
  checkFileExistsInS3,
  copyObjectInS3,
  createS3BucketRepository,
  deleteObjectFromS3,
} from '@server/modules/file/repository/fileRepositoryS3BucketCommon'

export { checkCanAccessS3Bucket } from '@server/modules/file/repository/fileRepositoryS3BucketCommon'

const surveysFolder = 'surveys'

const getSurveyFolderKey = ({ surveyId }: { surveyId: number }) => `${surveysFolder}/${surveyId}/`

const getSubfolder = ({ recordUuid }: { recordUuid: ArenaUuid }) => (recordUuid ? 'record_files' : 'survey_files')

const getFileKey = ({
  surveyId,
  fileUuid,
  recordUuid = null,
}: {
  surveyId: number
  fileUuid: ArenaUuid
  recordUuid?: ArenaUuid
}) => `${getSurveyFolderKey({ surveyId })}${getSubfolder({ recordUuid })}/${fileUuid}`

// legacy keys (before the survey folders): <surveyId>_<fileUuid>
const legacyFileKeySeparator = '_'

const getLegacySurveyKeyPrefix = ({ surveyId }: { surveyId: number }) => `${surveyId}${legacyFileKeySeparator}`

const getLegacyFileKey = ({ surveyId, fileUuid }: { surveyId: number; fileUuid: ArenaUuid }) =>
  `${getLegacySurveyKeyPrefix({ surveyId })}${fileUuid}`

const {
  uploadFileContent,
  getFileContentAsStream: getFileContentAsStreamRaw,
  deleteFile,
  listFiles,
} = createS3BucketRepository({
  getFileKey,
})

const deleteFiles = async ({
  surveyId,
  files,
}: {
  surveyId: number
  files: { fileUuid: ArenaUuid; recordUuid?: ArenaUuid | null }[]
}) => {
  for (const { fileUuid, recordUuid } of files) {
    await deleteFile({ surveyId, fileUuid, recordUuid }) // NOSONAR
  }
}

// deletes every object of the survey (survey and record files, legacy keys included)
const deleteAllSurveyFiles = async ({ surveyId }: { surveyId: number }) => {
  const prefixes = [getSurveyFolderKey({ surveyId }), getLegacySurveyKeyPrefix({ surveyId })]
  for (const prefix of prefixes) {
    const objects = await listFiles({ prefix }) // NOSONAR
    for (const { Key } of objects) {
      await deleteObjectFromS3({ key: Key }) // NOSONAR
    }
  }
}

// unlike the shared temp-file repository (where a missing object is always an error), a record
// file registered in the DB can legitimately have no content left in the bucket, so return null
// instead of throwing, matching the other storage backends (filesystem, DB)
const getFileContentAsStream = async (params: Parameters<typeof getFileContentAsStreamRaw>[0]) => {
  try {
    return await getFileContentAsStreamRaw(params)
  } catch (error) {
    if (error.name === 'NoSuchKey') {
      return null
    }
    throw error
  }
}

export const migrateFileToNewKey = async ({
  surveyId,
  fileUuid,
  recordUuid,
}: {
  surveyId: number
  fileUuid: ArenaUuid
  recordUuid: ArenaUuid
}) => {
  const legacyKey = getLegacyFileKey({ surveyId, fileUuid })
  const exists = await checkFileExistsInS3({ key: legacyKey })
  if (!exists) {
    return false
  }
  const newKey = getFileKey({ surveyId, fileUuid, recordUuid })
  await copyObjectInS3({ sourceKey: legacyKey, destinationKey: newKey })
  await deleteObjectFromS3({ key: legacyKey })
  return true
}

export { uploadFileContent, getFileContentAsStream, deleteFiles, deleteAllSurveyFiles }
