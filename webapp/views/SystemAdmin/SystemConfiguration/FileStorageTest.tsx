import './FileStorageTest.scss'

import { useState } from 'react'

import type { SystemFileStorageTestResult } from '@common/systemConfiguration/systemConfigurationTypes'
import { Alert } from '@webapp/components/Alert'
import { Button } from '@webapp/components/buttons'
import { testFileStorage } from '@webapp/service/api/systemConfiguration'
import { TestId } from '@webapp/utils/testId'

const getResultText = (result: SystemFileStorageTestResult) => {
  const key = 'step' in result ? `failed.${result.step}` : 'passed'
  return `systemConfigurationView:fileStorage.test.${key}`
}

/**
 * Button to write, read and delete a small file in the file storage, with the result.
 */
export const FileStorageTest = () => {
  const [testing, setTesting] = useState(false)
  const [result, setResult] = useState<SystemFileStorageTestResult | null>(null)

  const onClick = async () => {
    setTesting(true)
    setResult(null)
    try {
      setResult(await testFileStorage())
    } catch {
      // shown by the service errors handler (appErrorsMiddleware)
    } finally {
      setTesting(false)
    }
  }

  return (
    <div className="file-storage-test">
      <Button
        disabled={testing}
        label="systemConfigurationView:fileStorage.test.run"
        onClick={onClick}
        testId={TestId.systemConfiguration.fileStorageTest}
      />
      {result && (
        <Alert
          severity={result.ok ? 'success' : 'error'}
          testId={TestId.systemConfiguration.fileStorageTestResult}
          text={getResultText(result)}
          textParams={'error' in result ? { error: result.error } : undefined}
        />
      )}
    </div>
  )
}
