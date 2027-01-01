import axios from 'axios'

import type {
  SystemConfiguration,
  SystemFileStorageTestResult,
  SystemTestEmailResult,
} from '@common/systemConfiguration/systemConfigurationTypes'

/**
 * Fetches the configuration of the server (system admins only).
 */
export const fetchSystemConfiguration = async (): Promise<SystemConfiguration> => {
  const { data } = await axios.get('/api/admin/configuration')
  return data
}

/**
 * Sends a test email with the email service of the server (system admins only).
 */
export const sendTestEmail = async ({ to }: { to: string }): Promise<SystemTestEmailResult> => {
  const { data } = await axios.post('/api/admin/configuration/email/test', { to })
  return data
}

/**
 * Writes, reads and deletes a small file in the file storage of the server (system admins only).
 */
export const testFileStorage = async (): Promise<SystemFileStorageTestResult> => {
  const { data } = await axios.post('/api/admin/configuration/file-storage/test')
  return data
}
