export default {
  accessRequestDate: 'アクセス申請日',
  confirmUserWillBeSystemAdmin: 'このユーザーはシステム管理者になります。続けますか？',
  copyInvitationLink: '招待リンクをクリップボードにコピー',
  copyInvitationLinkConfirmMessage: `招待されたユーザーがメールアドレス{{email}}にメールを受信していない場合、
招待リンクをクリップボードにコピーして、他の方法で共有できます。

招待リンクをクリップボードにコピーしますか？`,
  copyPasswordResetLink: 'パスワード再設定リンクをクリップボードにコピーしますか？',
  copyPasswordResetLinkConfirmMessage: `ユーザーがパスワードを再設定したものの、メールアドレス{{email}}にメールを受信していない場合、
パスワード再設定リンクをクリップボードにコピーして、他の方法で共有できます。

パスワード再設定リンクをクリップボードにコピーしますか？`,
  editSurveyUserExtraPropsForUser: 'ユーザー「{{userName}}」の調査ユーザー追加プロパティを編集',
  filterPlaceholder: '名前またはメールアドレスで絞り込み',
  invitationExpiredClickToSendAgainTheInvitation: '招待の有効期限が切れています：クリックして招待を再送信',
  invitationLinkCopiedToClipboard: '招待リンクをクリップボードにコピーしました',
  invitedBy: '招待者',
  invitedDate: '招待日',
  inviteUser: '招待',
  lastLogin: '最終ログイン',
  moreThan30DaysAgo: '30日以上前',
  notAcceptedYet: '招待はまだ承認されていません',
  passwordResetLink: 'パスワード再設定リンク',
  passwordResetLinkCopiedToClipboard: 'パスワード再設定リンクをクリップボードにコピーしました',
  prefs: {
    title: '通知設定',
    notifyOnUserAccessRequest: '新規ユーザーのアクセス申請',
    notifyOnUserSelfRegistration: '新しいユーザーのセルフ登録',
  },
  profile: {
    sectionsNav: 'プロフィールのセクション',
    newUser: '新規ユーザー',
    changePicture: '画像を変更',
    profilePicture: 'プロフィール画像',
    unsavedChanges: '保存されていない変更があります',
    invitationExpired: 'ユーザーが承認する前に招待の有効期限が切れました。',
    invitationExpiredShort: '招待の有効期限切れ',
    systemAdminDescription: 'すべての調査とユーザー管理へのフルアクセス。',
    surveyManagerDescription: '新しい調査を作成できます。',
    twoFactorDescription: 'サインイン時に求められる確認コードを生成するデバイス。',
    notifyOnUserAccessRequestDescription: 'Arenaへのアクセス申請があったときにメールで通知します。',
    notifyOnUserSelfRegistrationDescription: '誰かがArenaでアカウントを作成したときにメールで通知します。',
    removeFromSurveyDescription: 'ユーザーは調査「{{survey}}」にアクセスできなくなります。',
    sections: {
      personal: '個人情報',
      personalDescription: '他のユーザーにこのユーザーがどのように表示されるか。',
      personalDescriptionOwn: '他のユーザーにあなたがどのように表示されるか。',
      access: 'アクセスと権限',
      accessDescription: '現在の調査およびArenaでこのユーザーができること。',
      security: 'サインインとセキュリティ',
      securityDescription: 'このユーザーがArenaにサインインする方法。',
      securityDescriptionOwn: 'Arenaにサインインする方法とアカウントの保護。',
      integrations: '連携サービス',
      integrationsDescription: '地図サービス用の個人キー。',
      aiFeaturesDescription: 'ArenaのAIアシスタンスと、リクエストに使用するAIプロバイダー。',
      notificationsDescription: 'Arenaから送信されるメール。',
      activity: 'サインインのアクティビティ',
      activityDescription: 'アカウントが使用された場所と日時: 開いているセッションと過去 90 日間のサインイン。',
    },
  },
  registered: '登録済み',
  registrationCompleted: '登録完了',
  roleInCurrentSurvey: '現在の調査での役割',
  roleInSurvey: '調査での役割',
  signInActivity: {
    sessions: '開いているセッション ({{count}})',
    signIns: '最近のサインイン ({{count}})',
    noSessions: '開いているセッションはありません。',
    noSignIns: '記録されたサインインはまだありません。',
    lastActivity: '最終アクティビティ: {{date}}',
    emailAndPassword: 'メールアドレスとパスワード',
    unknownApp: '不明なアプリ',
    browser: 'ブラウザー',
    operatingSystem: 'オペレーティングシステム',
    device: 'デバイス',
    loadError: 'サインインのアクティビティを読み込めませんでした。',
    retentionInfo: 'サインインは 90 日間保存されます。国は IP アドレスから推定されます。',
    ipGeolocationCredit: 'IP ジオロケーション: DB-IP',
  },
  signInMethods: {
    title: 'サインイン方法',
    password: 'パスワード',
    passwordSet: '設定済み',
    passwordNotSet: '未設定：外部プロバイダーでサインイン',
    setPassword: 'パスワードを設定',
    linkWith: '{{provider}}を連携',
    unlink: '連携解除',
    lastUsed: '最終使用 {{date}}',
    lastMethodHint: '最後のサインイン方法を解除する前に、パスワードを設定するか別のプロバイダーを連携してください。',
    unlinkConfirm: '{{provider}}の連携を解除しますか？このアカウントへのサインインに使用できなくなります。',
    unlinkLastMethodConfirm:
      '{{provider}}の連携を解除しますか？これはこのユーザーの最後のサインイン方法です。「パスワードをお忘れですか？」でのみ再びアクセスできます。',
    linked: 'プロバイダーをアカウントに連携しました。',
    unlinked: 'プロバイダーの連携を解除しました。',
  },
  surveyExtraProp: {
    label: '調査追加プロパティ',
    label_other: '調査追加プロパティ',
  },
  surveyName: '調査名',
  surveysDraft: '調査（下書き）',
  surveysPublished: '調査（公開済み）',
  updateUserConfirmation: 'ユーザー{{name}}を更新しました',
  user: {
    mapApiKeys: {
      title: '地図APIキー',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'このAPIキーは有効です',
      keyIsNotCorrect: 'このAPIキーは無効です',
    },
    title: '敬称',
    titleValues: {
      mr: 'Mr',
      ms: 'Ms',
      preferNotToSay: '回答しない',
    },
  },
  userGroup: {
    new: '新規グループ',
    edit: 'グループを編集',
    name: '名前',
    label: 'ラベル',
    qualifier: 'グループ識別属性{{index}}',
    qualifier_other: 'グループ識別属性',
    qualifierKey: 'キー',
    qualifierValue: '値',
    addQualifier: 'グループ識別属性を追加',
    members: 'メンバー',
    addMember: 'メンバーを追加',
    noMembers: 'メンバーはまだいません',
    memberAlreadyInGroup: '現在「{{groupName}}」に所属しています',
    tabs: {
      groups: 'ユーザーグループ',
      assignments: 'グループ割り当て',
      report: 'メンバーレポート',
    },
    memberName: 'メンバー名',
    memberEmail: 'メンバーのメールアドレス',
    memberRole: '調査での役割',
    memberStatus: '状態',
    status: {
      INVITED: '招待済み',
      ACCEPTED: '承認済み',
      FORCE_CHANGE_PASSWORD: 'パスワードの変更が必要です',
    },
    unassigned: '未割り当て',
    confirmDelete: 'グループ「{{name}}」を削除しますか？そのメンバーは未割り当てになります。続けますか？',
    deleteConfirmed: 'グループ「{{name}}」を削除しました',
    saveConfirmed: 'グループ「{{name}}」を保存しました',
    confirmReassign: '{{userName}}は現在グループ「{{groupName}}」に所属しています。このグループに移動しますか？',
    notFound: 'グループが見つかりません',
    readableGroups: '記録を閲覧できるグループ',
    readableGroupsInfo:
      'このグループのメンバーは、選択したグループの記録を閲覧、エクスポート、ダウンロード（Arena Mobileでも）できますが、編集はできません',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'ユーザー{{email}}をシステム管理者として招待しますか？',
    confirmInviteSystemAdmin_other: 'ユーザー{{email}}をシステム管理者として招待しますか？',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(usersView:userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `{{skppedEmailsCount}}件のアドレスをスキップしました（既にこの調査に招待済みです）：{{skippedEmails}}`,
    invalidEmailsWarning: `メールアドレス{{emails}}に到達できませんでした。存在しない可能性があります。以下のリストに残していますので、修正するか削除してから再度招待してください。`,
    invalidEmailsWarning_other: `メールアドレス{{emails}}に到達できませんでした。存在しない可能性があります。以下のリストに残していますので、修正または削除してから再度招待してください。`,
    groupPermissions: {
      label: '権限',
      systemAdmin: `
        <li>すべてのシステムアクセス権限</li>`,
      surveyManager: `
        <li>調査：
          <ul>
            <li>作成</li>
            <li>複製</li>
            <li>自分の調査を編集</li>
            <li>自分の調査を削除</li>
          </ul>
        </li>
        <li>ユーザー：
          <ul>
            <li>自分の調査にユーザーを招待</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>調査：
          <ul>
            <li>複製</li>
            <li>自分の調査を編集</li>
            <li>自分の調査を削除</li>
          </ul>
        </li>
        <li>ユーザー：
          <ul>
            <li>自分の調査にユーザーを招待</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>調査：
          <ul>
            <li>自分の調査を編集</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>データ：
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
            <li>地図ツールへのアクセス</li>
          </ul>
        </li>
        <li>分析：
          <ul>
            <li>すべてのツールへのフルアクセス権限</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>データ：
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(usersView:userInviteView.groupPermissions.dataEditorData)
        <li>データ検証ツールへのアクセス</li>
        <li>記録を「分析」フェーズへ提出</li>`,
      dataEditor: `
        <li>データ：
          <ul>$t(usersView:userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>新規記録の追加（自分の調査）</li>
        <li>既存記録の編集（自分の調査）</li>
        <li>記録を「クレンジング」フェーズへ提出</li>`,
      surveyGuest: `
        <li>データ：
          <ul>
            <li>記録の閲覧（自分の調査）、編集は不可</li>
          </ul>
        </li>`,
    },
    messageOptional: 'メッセージ（任意）',
    messageInfo: `このメッセージはユーザーに送信されるメールに表示されます。
プレーンテキストまたはMarkdown記法（https://www.markdownguide.org）が使用できます。`,
    sendInvitation: '招待を送信',
    surveyNotPublishedWarning: `**警告**：調査は公開されていません。
      ユーザーを招待できるのは***$t(auth:authGroups.systemAdmin.label)***と***$t(auth:authGroups.surveyAdmin.label)***の役割のみです。
      それ以外の役割でユーザーを招待したい場合は、先に調査を公開してください。`,
    typeEmail: 'メールアドレスを入力し、追加ボタンを押してください',
  },
  userNotInvitedToAnySurvey: `このユーザーはどの調査にも招待されていません`,
  userPasswordChangeView: {
    changingPasswordForUser: 'パスワードを変更するユーザー：{{user}}',
    oldPassword: '現在のパスワード',
    newPassword: '新しいパスワード',
    confirmPassword: '新しいパスワード（確認）',
    changePassword: 'パスワードを変更',
    passwordChangedSuccessfully: 'パスワードを変更しました！',
    notAuthorizedToChangePasswordOfAnotherUser: '他のユーザーのパスワードを変更する権限がありません',
  },
  userRemovedFromSurveyGoToSurveysRequired: `この調査から削除されました。
「調査一覧へ」を押して調査一覧を開いてください。`,
  userRoleUpdatedRefreshRequired: `この調査でのあなたの役割が更新されました。
$t(common.pressRefreshToReloadPage)`,
  usersAccessRequestView: {
    status: {
      ACCEPTED: '承認済み',
      CREATED: '保留中',
      SELF_REGISTERED: 'セルフ登録',
    },
    acceptedBy: '承認者',
    dateAccepted: '承認日',
    createdSurvey: '作成された調査',
    registrationComplete: '登録完了',
    acceptRequest: {
      accept: '承認',
      acceptRequestAndCreateSurvey: '申請を承認して調査を作成',
      confirmAcceptRequestAndCreateSurvey:
        '**{{email}}**のアクセス申請を**{{role}}**として承認し、新しい調査**{{surveyName}}**を作成しますか？',
      error: 'アクセス申請の承認中にエラーが発生しました：{{error}}',
      requestAcceptedSuccessfully: 'アクセス申請を承認しました。$t(common.emailSentConfirmation)',
      surveyLabelInitial: '（必要に応じて調査名とラベルを変更してください）',
      surveyName: '調査名',
      newSurvey: '新しい調査',
      requestDetails: 'リクエストの詳細',
      template: 'テンプレート',
    },
  },
  usersBackup: {
    menu: 'バックアップ / 復元',
    backup: 'ユーザーのバックアップ',
    backupTitle: 'ユーザーのバックアップ',
    backupInfo:
      'ユーザーは調査でのロールとユーザーグループとともにエクスポートされ、別のArenaサーバーに復元できます。2FAデバイスはエクスポートされません。',
    exportScope: {
      all: 'すべてのユーザー',
      selected: '選択したユーザー（{{count}}）',
      emails: '次のメールアドレスのユーザー',
      emailsPlaceholder: '1行に1つのメールアドレス（またはカンマ区切り）',
    },
    includePasswords: 'パスワードを含める',
    passwordsWarning:
      'バックアップファイルにはパスワードのハッシュが含まれます。安全な場所に保管し、使用後は削除してください。',
    restore: 'ユーザーの復元',
    restoreTitle: 'バックアップからユーザーを復元',
    restoreInfo: `- ユーザーはメールアドレスで照合されます
- 調査でのロールとユーザーグループは、調査名とグループ名で照合されます
- このサーバーに存在しない調査のロールとユーザーグループは無視されます
- 「ユーザーの復元」を押した後、ユーザーごとに処理を選択できます`,
    backupFileInfo: '{{email}} が {{date}} に作成したバックアップ（サーバー：{{serverUrl}}）',
    passwordsNotIncluded:
      'このバックアップにはパスワードが含まれていません：新規ユーザーはパスワードをリセットする必要があります',
    allNewUsers: 'すべての新規ユーザー（{{count}}）',
    allExistingUsers: 'すべての既存ユーザー（{{count}}）',
    userStatus: '状態',
    userActionHeader: '処理',
    userNew: '新規',
    userExisting: '既存',
    userAction: {
      insert: '追加',
      skip: 'スキップ',
      updateRoles: '調査でのロールを更新',
      updateAll: '調査でのロールと詳細を更新',
    },
    sysAdmin: 'システム管理者',
    restorePassword: 'パスワード',
    restorePasswordInfo: 'バックアップに保存されたパスワードを復元します（ユーザーの追加時または詳細の更新時のみ）',
    userActionShort: {
      insert: '追加',
      skip: 'スキップ',
      updateRoles: 'ロール',
      updateAll: 'ロール＋詳細',
    },
    details: {
      survey: '調査',
      roleInBackup: 'バックアップ内のロール',
      currentRole: '現在のロール',
      notFoundInThisServer: '（このサーバーに存在しません）',
      userGroup: 'ユーザーグループ',
      inBackup: 'バックアップ内',
      currentMember: '現在のメンバー',
    },
    summaryImported: 'ユーザーを復元しました',
    summary: {
      usersTotal: 'バックアップ内のユーザー：{{count}}',
      usersInserted: '新規ユーザー：{{count}}',
      usersUpdated: '更新されたユーザー：{{count}}',
      usersSkipped: 'スキップされたユーザー：{{count}}',
      authGroupsAdded: '追加された調査でのロール：{{count}}',
      userGroupsAdded: '追加されたユーザーグループのメンバーシップ：{{count}}',
    },
    surveysNotFound: '見つからない調査（ロールは無視されました）：{{names}}',
    userGroupsNotFound: '見つからないユーザーグループ（メンバーシップは無視されました）：{{names}}',
  },
  userSurveys: 'ユーザーの調査',
  userView: {
    scale: '拡大縮小',
    rotate: '回転',
    dragAndDrop: '上に画像をドロップするか、',
    upload: 'アップロード',
    remove: 'プロフィール画像を削除しますか？',
    sendNewInvitation: '招待を再送信',
    removeFromSurvey: '調査から削除',
    confirmRemove: '{{user}}の調査{{survey}}へのアクセスを取り消してもよろしいですか？',
    removeUserConfirmation: 'ユーザー{{user}}を調査{{survey}}から削除しました',
    maxSurveysUserCanCreate: 'ユーザーが作成できる調査の最大数',
    preferredUILanguage: {
      label: '優先ユーザー画面言語',
      auto: '自動検出（{{detectedLanguage}}）',
    },
    newPassword: 'パスワード',
    confirmPassword: 'パスワード（確認）',
    manageTwoFactorDevices: {
      label: '2FA（二段階認証）を管理',
      title: '二要素認証デバイスの管理',
    },
  },
}
