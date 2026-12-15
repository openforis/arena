import type { Writable } from 'node:stream'

import * as AuthGroup from '@core/auth/authGroup'
import { Countries } from '@core/countries'
import i18nInstance from '@core/i18n/i18nFactory'
import * as FlatDataWriter from '@server/utils/file/flatDataWriter'
import * as UserManager from '../manager/userManager'

const exportUsersIntoStream = async ({ outputStream, fileFormat }: { outputStream: Writable; fileFormat: string }) => {
  const transformSurveyNames = (surveyNames) =>
    surveyNames
      ? Object.values(AuthGroup.groupNames).reduce(
          (acc, groupName) => acc.replaceAll(groupName, i18nInstance.t(`auth:authGroups.${groupName}.label`)),
          surveyNames
        )
      : ''

  const transformTitle = (title) => (title ? i18nInstance.t(`usersView:user.titleValues.${title}`) : '')

  const transformCountry = (countryCode) => (countryCode ? Countries.getCountryName({ code: countryCode }) : '')

  const fields = [
    'email',
    'name',
    'title',
    'country',
    'status',
    'system_administrator',
    'surveys',
    'invited_date',
    'access_request_date',
    'last_login_time',
  ]

  const objectTransformer = (obj) => ({
    ...obj,
    surveys: transformSurveyNames(obj.surveys),
    title: transformTitle(obj.title),
    country: transformCountry(obj.country),
  })
  await UserManager.fetchUsersIntoStream({
    processor: (dbStream) =>
      FlatDataWriter.writeItemsStreamToStream({
        stream: dbStream,
        fields,
        options: { objectTransformer },
        outputStream,
        fileFormat,
      }),
  })
}

export const UserExportService = {
  exportUsersIntoStream,
}
