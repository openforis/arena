import type { ArenaUser, ArenaUuid } from '@openforis/arena-core'

import * as AuthGroup from '@core/auth/authGroup'
import { canUserReadJobSummary, jobRowToSummary, jobStatus } from '@server/job/jobUtils'

describe('canUserReadJobSummary', () => {
  const jobSummary = jobRowToSummary({
    uuid: 'job-1',
    userUuid: 'owner-uuid',
    surveyId: 1,
    type: 'SurveyExportJob',
    status: jobStatus.succeeded,
    processed: 1,
    total: 1,
    props: { result: { downloadToken: 'token' } },
    dateCreated: new Date(),
    dateModified: new Date(),
  })

  const newUser = (uuid: ArenaUuid, authGroups: unknown[] = []) => ({ uuid, authGroups }) as unknown as ArenaUser

  test('the job owner can read it', () => {
    expect(canUserReadJobSummary({ user: newUser('owner-uuid'), jobSummary })).toBe(true)
  })

  test('another user cannot read it', () => {
    expect(canUserReadJobSummary({ user: newUser('other-uuid'), jobSummary })).toBe(false)
  })

  test('a system admin can read it', () => {
    const systemAdminGroup = { name: AuthGroup.groupNames.systemAdmin }
    expect(canUserReadJobSummary({ user: newUser('admin-uuid', [systemAdminGroup]), jobSummary })).toBe(true)
  })
})
