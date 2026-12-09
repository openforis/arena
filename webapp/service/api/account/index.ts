import axios from 'axios'

import type { AccountSession, AccountSignIn } from '@common/account/accountTypes'

/**
 * Fetches the latest sign-ins of the logged-in user, the latest first.
 */
export const fetchAccountSignIns = async (): Promise<AccountSignIn[]> => {
  const { data } = await axios.get('/api/account/sign-ins')
  return data.list
}

/**
 * Fetches the open sessions of the logged-in user, the most recently active first.
 */
export const fetchAccountSessions = async (): Promise<AccountSession[]> => {
  const { data } = await axios.get('/api/account/sessions')
  return data.list
}
