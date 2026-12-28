import type { ArenaMessage, ArenaUser, ArenaUuid } from '@openforis/arena-core'

import * as MessageNotificationsSeen from '@core/message/messageNotificationsSeen'
import * as User from '@core/user/user'
import { helpModules } from '@webapp/app/appModules'
import * as SideBarModule from '@webapp/layouts/AppLayout/SideBar/Modules/utils'

const message = (uuid: ArenaUuid) => ({ uuid }) as ArenaMessage
const userWithSeen = (uuids: ArenaUuid[]) =>
  ({ prefs: { messageNotificationsSeenUuids: uuids } }) as unknown as ArenaUser

describe('Message notifications: seen messages', () => {
  // the key is persisted in the user prefs (JSONB): renaming it would show the dismissed messages again
  test('keeps the persisted pref key stable', () => {
    expect(User.keysPrefs.messageNotificationsSeenUuids).toBe('messageNotificationsSeenUuids')
  })

  test('every message is unseen when the user has no prefs', () => {
    const messages = [message('m1'), message('m2')]
    expect(MessageNotificationsSeen.getUnseenMessages({ user: {} as ArenaUser, messages })).toEqual(messages)
  })

  test('the messages marked as seen are not unseen anymore', () => {
    const messages = [message('m1'), message('m2'), message('m3')]
    const user = MessageNotificationsSeen.assocMessagesSeen({
      user: userWithSeen(['m1']),
      messages,
      messagesSeen: [message('m2')],
    })
    expect(User.getPrefMessageNotificationsSeenUuids(user)).toEqual(['m1', 'm2'])
    expect(MessageNotificationsSeen.getUnseenMessages({ user, messages })).toEqual([message('m3')])
  })

  test('the uuids of the messages not notified anymore are removed from the prefs', () => {
    const user = MessageNotificationsSeen.assocMessagesSeen({
      user: userWithSeen(['expired', 'm1']),
      messages: [message('m1'), message('m2')],
      messagesSeen: [message('m2'), message('m1')],
    })
    expect(User.getPrefMessageNotificationsSeenUuids(user)).toEqual(['m1', 'm2'])
  })
})

describe('SideBar: Help > Notifications module', () => {
  const isNotificationsModuleVisible = (hasMessageNotifications: boolean): boolean => {
    const helpModule = SideBarModule.getModulesHierarchy({}, null, 'en', { hasMessageNotifications }).find(
      (module: any) => SideBarModule.getKey(module) === 'help'
    )
    return SideBarModule.getChildren(helpModule).some(
      (module: any) => SideBarModule.getKey(module) === helpModules.messageNotifications.key
    )
  }

  test('visible when the user has message notifications', () => {
    expect(isNotificationsModuleVisible(true)).toBe(true)
  })

  test('hidden when the user has no message notifications', () => {
    expect(isNotificationsModuleVisible(false)).toBe(false)
  })
})
