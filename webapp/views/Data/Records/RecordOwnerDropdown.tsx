import { useEffect, useMemo, useState } from 'react'

import type { ArenaUuid } from '@openforis/arena-core'

import * as User from '@core/user/user'
import { Dropdown } from '@webapp/components/form'
import * as API from '@webapp/service/api'
import { useSurveyId } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { useUserIsSystemAdmin } from '@webapp/store/user'

type RecordOwnerDropdownProps = {
  selectedUuid?: ArenaUuid
  onChange: (...args: any[]) => any
}

export const RecordOwnerDropdown = (props: RecordOwnerDropdownProps) => {
  const { selectedUuid, onChange } = props

  const i18n = useI18n()
  const surveyId = useSurveyId()
  const isSystemAdmin = useUserIsSystemAdmin()

  const [state, setState] = useState({ loading: true, users: [] })

  const { users } = state
  const selectedUser = useMemo(() => users.find((user) => User.getUuid(user) === selectedUuid), [selectedUuid, users])

  useEffect(() => {
    API.fetchUsersBySurvey({
      surveyId,
      onlyAccepted: true,
      includeSystemAdmins: isSystemAdmin,
    })
      .then((usersFetched) => {
        setState({ loading: false, users: usersFetched })
      })
      // the error is shown by the axios interceptor
      .catch(() => setState({ loading: false, users: [] }))
  }, [isSystemAdmin, surveyId])

  return (
    <Dropdown
      className="width100"
      clearable={false}
      items={users}
      itemValue={User.keys.uuid}
      itemLabel={(user) => User.getName(user) ?? User.getEmail(user)}
      onChange={onChange}
      placeholder={i18n.t('common.owner')}
      selection={selectedUser}
    />
  )
}
