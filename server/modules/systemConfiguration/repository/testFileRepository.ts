import { text } from 'node:stream/consumers'

import * as ProcessUtils from '@core/processUtils'
import { fileContentStorageTypes } from '@server/modules/file/manager/fileManagerCommon'
import * as TempFileRepositoryS3Bucket from '@server/modules/file/repository/tempFileRepositoryS3Bucket'
import * as FileUtils from '@server/utils/file/fileUtils'

/**
 * Operations on a small file stored in the same folder or bucket of the files of the surveys.
 */
export type TestFileRepository = {
  write: (params: { fileName: string; content: string }) => Promise<unknown>
  read: (params: { fileName: string }) => Promise<string>
  delete: (params: { fileName: string }) => Promise<unknown>
}

/**
 * Repository of the test file in a folder of the server.
 */
export const createFileSystemTestFileRepository = (folderPath: string): TestFileRepository => {
  const getPath = (fileName: string) => FileUtils.join(folderPath, fileName)
  return {
    write: ({ fileName, content }) => FileUtils.writeFile(getPath(fileName), content),
    read: ({ fileName }) => FileUtils.readFile(getPath(fileName)),
    delete: ({ fileName }) => FileUtils.deleteFileAsync(getPath(fileName)),
  }
}

// stored with the temporary files: if it cannot be deleted, the periodic cleanup does it
const s3TestFileRepository: TestFileRepository = {
  write: ({ fileName, content }) => TempFileRepositoryS3Bucket.uploadFileContent({ fileUuid: fileName, content }),
  read: async ({ fileName }) => text(await TempFileRepositoryS3Bucket.getFileContentAsStream({ fileUuid: fileName })),
  delete: ({ fileName }) => TempFileRepositoryS3Bucket.deleteFile({ fileNameOrPath: fileName }),
}

/**
 * Repository of the test file for a storage type; null when the files are in the database (nothing else to test).
 */
export const getTestFileRepository = (storageType: string): TestFileRepository | null => {
  if (storageType === fileContentStorageTypes.fileSystem) {
    return createFileSystemTestFileRepository(ProcessUtils.ENV.fileStoragePath)
  }
  return storageType === fileContentStorageTypes.s3Bucket ? s3TestFileRepository : null
}
