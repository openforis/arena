import './UserPasswordChange.scss'

import { useEffect, useState } from 'react'
import classNames from 'classnames'
import { useParams } from 'react-router'

import * as User from '@core/user/user'
import { UserPasswordChangeForm } from '@core/user/userPasswordChangeForm'
import { UserPasswordChangeFormValidator } from '@core/user/userPasswordChangeFormValidator'
import * as Validation from '@core/validation/validation'
import { Button, ButtonBack } from '@webapp/components'
import { LabelWithTooltip } from '@webapp/components/form/LabelWithTooltip'
import { useNotifyInfo } from '@webapp/components/hooks'
import { useIsMobile } from '@webapp/components/hooks/useIsMobile'
import * as API from '@webapp/service/api'
import { useI18n } from '@webapp/store/system'
import { useUser, useUserIsSystemAdmin } from '@webapp/store/user'

import { UserPasswordSetForm } from './UserPasswordSetForm'

const defaultState = {
  form: UserPasswordChangeForm.newForm(),
  userToUpdate: null,
  validation: Validation.newInstance(),
}

const UserPasswordChange = () => {
  const { userUuid } = useParams()
  const i18n = useI18n()
  const notifyInfo = useNotifyInfo()
  const user = useUser()
  const isSystemAdmin = useUserIsSystemAdmin()
  const isMobile = useIsMobile()
  const [state, setState] = useState(defaultState)
  const { form, userToUpdate, validation } = state
  const empty = UserPasswordChangeForm.isEmpty(form)
  const canEdit = isSystemAdmin || !userUuid || userUuid === User.getUuid(user)

  useEffect(() => {
    const fetchAndSetUser = async () => {
      const userLoaded = await API.fetchUser({ userUuid })
      setState((statePrev) => ({ ...statePrev, userToUpdate: userLoaded }))
    }
    if (userUuid) {
      void fetchAndSetUser()
    }
  }, [userUuid])

  const setStateProp = (prop) => async (value) => {
    const formNext = { ...form, [prop]: value }
    const validationNext = await UserPasswordChangeFormValidator.validate(formNext, {
      includeOldPassword: !isSystemAdmin,
    })
    setState((statePrev) => ({ ...statePrev, form: formNext, validation: validationNext }))
  }

  const resetState = () => setState(defaultState)

  const onChangePasswordClick = async () => {
    const { validation: validationUpdated } = await API.changeUserPassword({ form, userUuid })
    if (!validationUpdated) {
      notifyInfo({ key: 'usersView:userPasswordChangeView.passwordChangedSuccessfully' })
      resetState()
    } else {
      setState((statePrev) => ({ ...statePrev, validation: validationUpdated }))
    }
  }

  if (!canEdit) {
    return (
      <div className="user-change-password">
        {i18n.t('usersView:userPasswordChangeView.notAuthorizedToChangePasswordOfAnotherUser')}
      </div>
    )
  }

  return (
    <div className="user-change-password">
      {userUuid && userToUpdate && (
        <LabelWithTooltip
          className={classNames('title', { mobile: isMobile })}
          label={i18n.t('usersView:userPasswordChangeView.changingPasswordForUser', {
            user: `${User.getName(userToUpdate)} (${User.getEmail(userToUpdate)})`,
          })}
        />
      )}
      <UserPasswordSetForm
        form={form}
        onFieldChange={(key) => (value) => setStateProp(key)(value)}
        passwordChange={!isSystemAdmin}
        validation={validation}
      />

      <div className="button-bar">
        <ButtonBack />

        <Button
          className="btn-primary"
          disabled={Validation.isNotValid(validation) || empty}
          label="usersView:userPasswordChangeView.changePassword"
          onClick={onChangePasswordClick}
        />
      </div>
    </div>
  )
}

export default UserPasswordChange
