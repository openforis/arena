import './SettingsList.scss'

import { Fragment } from 'react'

import { useI18n } from '@webapp/store/system'

import type { Setting } from './systemSettings'

type Props = {
  // i18n key prefix of the labels of the settings
  labelPrefix: string
  settings: Setting[]
  testId?: string
}

/**
 * Read-only list of settings with their labels.
 */
export const SettingsList = ({ labelPrefix, settings, testId }: Props) => {
  const i18n = useI18n()
  return (
    <dl className="settings-list" data-testid={testId}>
      {settings.map(({ key, value }) => (
        <Fragment key={key}>
          <dt>{i18n.t(`${labelPrefix}.${key}`)}</dt>
          <dd>{'text' in value ? value.text : i18n.t(value.i18nKey)}</dd>
        </Fragment>
      ))}
    </dl>
  )
}
