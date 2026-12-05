import { useEffect, useState } from 'react'

import type { ArenaAppInfo } from '@openforis/arena-core'

import type { AccountSession, AccountSignIn } from '@common/account/accountTypes'
import { AppInfo } from '@core/app/appInfo'
import { Countries } from '@core/countries'
import * as DateUtils from '@core/dateUtils'
import { AppIcon, IconName } from '@webapp/components/AppIcon'
import { TooltipNew } from '@webapp/components/TooltipNew'
import { fetchAccountSessions, fetchAccountSignIns } from '@webapp/service/api/account'
import { fetchLoginProviders } from '@webapp/service/api/authProviders'
import { useI18n } from '@webapp/store/system'
import { UserEditSection } from '../UserEditSection'

import { parseUserAgent, type UserAgentDetails } from './userAgentDetails'

type ActivityData = {
  signIns: AccountSignIn[]
  sessions: AccountSession[]
  providerLabelById: Record<string, string>
}

const platformNames: Record<string, string> = { android: 'Android', ios: 'iOS', web: 'Web' }

const platformIcons: Record<string, IconName> = { android: 'mobile', ios: 'mobile', web: 'desktop' }

const fetchProviderLabelById = async (): Promise<Record<string, string>> => {
  const providers: { id: string; label: string }[] = await fetchLoginProviders()
  return Object.fromEntries(providers.map(({ id, label }) => [id, label]))
}

const useActivityData = () => {
  const [data, setData] = useState<ActivityData | null>(null)
  const [error, setError] = useState(false)
  useEffect(() => {
    let canceled = false
    Promise.all([fetchAccountSignIns(), fetchAccountSessions(), fetchProviderLabelById()])
      .then(([signIns, sessions, providerLabelById]) => {
        if (!canceled) setData({ signIns, sessions, providerLabelById })
      })
      .catch(() => {
        if (!canceled) setError(true)
      })
    return () => {
      canceled = true
    }
  }, [])
  return { data, error }
}

const getAppLabel = (appInfo: ArenaAppInfo | null, unknownLabel: string): string => {
  if (!appInfo) return unknownLabel
  const { appId, version, platform } = appInfo
  const platformName = platform ? (platformNames[platform] ?? platform) : null
  return [`${AppInfo.getAppNameById(appId)} ${version}`.trim(), platformName].filter(Boolean).join(' · ')
}

const getCountryName = (alpha2: string | null): string | null => {
  const code = alpha2 ? Countries.getCodeByAlpha2(alpha2) : null
  return code ? Countries.getCountryName({ code }) : alpha2
}

const joinDetails = (details: (string | null | undefined)[]): string => details.filter(Boolean).join(' · ')

const userAgentDetailLabelKeys: Record<keyof UserAgentDetails, string> = {
  browser: 'usersView:signInActivity.browser',
  operatingSystem: 'usersView:signInActivity.operatingSystem',
  device: 'usersView:signInActivity.device',
}

// parsed browser, operating system and device, then the full user agent
const UserAgentTooltipContent = ({ userAgent }: { userAgent: string }) => {
  const i18n = useI18n()
  const details = parseUserAgent(userAgent)
  const keys = (Object.keys(userAgentDetailLabelKeys) as (keyof UserAgentDetails)[]).filter((key) => details[key])
  return (
    <div className="user-edit-activity__user-agent">
      {keys.length > 0 && (
        <dl>
          {keys.map((key) => (
            <div key={key}>
              <dt>{i18n.t(userAgentDetailLabelKeys[key])}</dt>
              <dd>{details[key]}</dd>
            </div>
          ))}
        </dl>
      )}
      <span className="user-edit-activity__user-agent-raw">{userAgent}</span>
    </div>
  )
}

// device and browser details (user agent) in a tooltip
const UserAgentInfoIcon = ({ userAgent }: { userAgent: string }) => (
  <TooltipNew renderTitle={() => <UserAgentTooltipContent userAgent={userAgent} />}>
    {/* focusable, so the tooltip opens from the keyboard too */}
    <span aria-label={userAgent} className="user-edit-activity__info" role="img" tabIndex={0}>
      <AppIcon name="info" size={18} />
    </span>
  </TooltipNew>
)

type ActivityRowProps = {
  appInfo: ArenaAppInfo | null
  details: string
  userAgent: string | null
}

const ActivityRow = (props: ActivityRowProps) => {
  const { appInfo, details, userAgent } = props
  const i18n = useI18n()
  const iconName = platformIcons[appInfo?.platform ?? ''] ?? 'laptop'
  return (
    <div className="user-edit-section__row">
      <AppIcon className="user-edit-section__row-icon" name={iconName} />
      <div className="user-edit-section__row-text">
        <span className="user-edit-section__row-title">
          {getAppLabel(appInfo, i18n.t('usersView:signInActivity.unknownApp'))}
        </span>
        <span className="user-edit-section__row-description">{details}</span>
      </div>
      {userAgent && <UserAgentInfoIcon userAgent={userAgent} />}
    </div>
  )
}

type ActivityListProps = {
  title: string
  emptyLabel: string
  children: React.ReactNode[]
}

const ActivityList = (props: ActivityListProps) => {
  const { title, emptyLabel, children } = props
  const i18n = useI18n()
  return (
    <div className="user-edit-activity__list">
      <h3 className="user-edit-activity__list-title">{i18n.t(title, { count: children.length })}</h3>
      {children.length > 0 ? (
        <div className="user-edit-section__rows">{children}</div>
      ) : (
        <p className="user-edit-section__row-description">{i18n.t(emptyLabel)}</p>
      )}
    </div>
  )
}

/**
 * Open sessions and latest sign-ins of the logged-in user, with app, time, country and IP address.
 */
export const SignInActivitySection = () => {
  const i18n = useI18n()
  const { data, error } = useActivityData()

  const getProviderLabel = (authProvider: string | null): string =>
    authProvider
      ? (data?.providerLabelById[authProvider] ?? authProvider)
      : i18n.t('usersView:signInActivity.emailAndPassword')

  return (
    <UserEditSection
      description="usersView:profile.sections.activityDescription"
      id="user-edit-activity"
      title="usersView:profile.sections.activity"
    >
      {error && <p className="user-edit-section__row-description">{i18n.t('usersView:signInActivity.loadError')}</p>}
      {data && (
        <>
          <ActivityList emptyLabel="usersView:signInActivity.noSessions" title="usersView:signInActivity.sessions">
            {data.sessions.map((session) => (
              <ActivityRow
                key={session.uuid}
                appInfo={session.appInfo}
                details={joinDetails([
                  i18n.t('usersView:signInActivity.lastActivity', {
                    date: DateUtils.convertDateTimeFromISOToDisplay(session.lastActivityAt),
                  }),
                  getCountryName(session.country),
                  session.ipAddress,
                ])}
                userAgent={session.userAgent}
              />
            ))}
          </ActivityList>
          <ActivityList emptyLabel="usersView:signInActivity.noSignIns" title="usersView:signInActivity.signIns">
            {data.signIns.map((signIn) => (
              <ActivityRow
                key={signIn.id}
                appInfo={signIn.appInfo}
                details={joinDetails([
                  DateUtils.convertDateTimeFromISOToDisplay(signIn.dateCreated),
                  getProviderLabel(signIn.authProvider),
                  getCountryName(signIn.country),
                  signIn.ipAddress,
                ])}
                userAgent={signIn.userAgent}
              />
            ))}
          </ActivityList>
          <p className="user-edit-activity__note">
            {i18n.t('usersView:signInActivity.retentionInfo')}{' '}
            <a href="https://db-ip.com" rel="noopener noreferrer" target="_blank">
              {i18n.t('usersView:signInActivity.ipGeolocationCredit')}
            </a>
          </p>
        </>
      )}
    </UserEditSection>
  )
}
