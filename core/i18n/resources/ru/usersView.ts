export default {
  accessRequestDate: 'Дата запроса доступа',
  confirmUserWillBeSystemAdmin: 'Пользователь станет системным администратором. Продолжить?',
  copyInvitationLink: 'Скопировать ссылку-приглашение в буфер обмена',
  copyInvitationLinkConfirmMessage: `Если приглашенный пользователь не получил никаких писем на адрес {{email}},
вы можете скопировать ссылку-приглашение в буфер обмена и поделиться ею с ним другими способами.

Скопировать ссылку-приглашение в буфер обмена?`,
  copyPasswordResetLink: 'Скопировать ссылку для сброса пароля в буфер обмена?',
  copyPasswordResetLinkConfirmMessage: `Если пользователь сбросил свой пароль, но не получил никаких писем на адрес {{email}},
вы можете скопировать ссылку для сброса пароля в буфер обмена и поделиться ею с ним другими способами.

Скопировать ссылку для сброса пароля в буфер обмена?`,
  editSurveyUserExtraPropsForUser:
    'Редактировать дополнительные свойства пользователя опроса для пользователя "{{userName}}"',
  filterPlaceholder: 'Фильтровать по имени или email',
  invitationExpiredClickToSendAgainTheInvitation: 'Приглашение истекло: нажмите, чтобы отправить приглашение снова',
  invitationLinkCopiedToClipboard: 'Ссылка-приглашение скопирована в буфер обмена',
  invitedBy: 'Приглашен(а) кем',
  invitedDate: 'Дата приглашения',
  inviteUser: 'Пригласить',
  lastLogin: 'Последний вход',
  moreThan30DaysAgo: 'Более 30 дней назад',
  notAcceptedYet: 'Приглашение еще не принято',
  passwordResetLink: 'Ссылка для сброса пароля',
  passwordResetLinkCopiedToClipboard: 'Ссылка для сброса пароля скопирована в буфер обмена',
  prefs: {
    title: 'Настройки уведомлений',
    notifyOnUserAccessRequest: 'Новые запросы на доступ',
    notifyOnUserSelfRegistration: 'Новые самостоятельные регистрации пользователей',
  },
  profile: {
    sectionsNav: 'Разделы профиля',
    newUser: 'Новый пользователь',
    changePicture: 'Изменить фото',
    profilePicture: 'Фото профиля',
    unsavedChanges: 'Есть несохранённые изменения',
    invitationExpired: 'Срок действия приглашения истёк до того, как пользователь его принял.',
    invitationExpiredShort: 'Приглашение истекло',
    systemAdminDescription: 'Полный доступ ко всем опросам и к управлению пользователями.',
    surveyManagerDescription: 'Может создавать новые опросы.',
    twoFactorDescription: 'Устройства, генерирующие коды подтверждения, запрашиваемые при входе.',
    notifyOnUserAccessRequestDescription: 'Сообщать мне по эл. почте, когда кто-то запрашивает доступ к Arena.',
    notifyOnUserSelfRegistrationDescription:
      'Сообщать мне по электронной почте, когда кто-то создаёт учётную запись в Arena.',
    removeFromSurveyDescription: 'Пользователь больше не будет иметь доступа к опросу "{{survey}}".',
    sections: {
      personal: 'Личные данные',
      personalDescription: 'Как пользователь отображается для других пользователей.',
      personalDescriptionOwn: 'Как вы отображаетесь для других пользователей.',
      access: 'Доступ и права',
      accessDescription: 'Что пользователь может делать в текущем опросе и в Arena.',
      security: 'Вход и безопасность',
      securityDescription: 'Способы, которыми пользователь может входить в Arena.',
      securityDescriptionOwn: 'Способы входа в Arena и защиты вашей учётной записи.',
      integrations: 'Интеграции',
      integrationsDescription: 'Ваши личные ключи для картографических сервисов.',
      aiFeaturesDescription: 'Помощь ИИ в Arena и провайдер ИИ, используемый для ваших запросов.',
      notificationsDescription: 'Письма, которые Arena отправляет вам.',
      activity: 'Активность входа',
      activityDescription:
        'Где и когда используется ваша учетная запись: открытые сеансы и входы за последние 90 дней.',
    },
  },
  registered: 'Зарегистрирован',
  registrationCompleted: 'Регистрация завершена',
  roleInCurrentSurvey: 'Роль в текущем опросе',
  roleInSurvey: 'Роль в опросе',
  signInActivity: {
    sessions: 'Открытые сеансы ({{count}})',
    signIns: 'Последние входы ({{count}})',
    noSessions: 'Нет открытых сеансов.',
    noSignIns: 'Входы пока не зарегистрированы.',
    lastActivity: 'Последняя активность: {{date}}',
    emailAndPassword: 'Эл. почта и пароль',
    unknownApp: 'Неизвестное приложение',
    browser: 'Браузер',
    operatingSystem: 'Операционная система',
    device: 'Устройство',
    loadError: 'Не удалось загрузить активность входа.',
    retentionInfo: 'Входы хранятся 90 дней. Страна определяется по IP-адресу.',
    ipGeolocationCredit: 'IP-геолокация: DB-IP',
  },
  signInMethods: {
    title: 'Способы входа',
    password: 'Пароль',
    passwordSet: 'Задан',
    passwordNotSet: 'Не задан: вход через внешнего провайдера',
    setPassword: 'Задать пароль',
    linkWith: 'Привязать {{provider}}',
    unlink: 'Отвязать',
    lastUsed: 'последнее использование {{date}}',
    lastMethodHint: 'Задайте пароль или привяжите другого провайдера, прежде чем отвязывать последний способ входа.',
    unlinkConfirm: 'Отвязать {{provider}}? Его больше нельзя будет использовать для входа в эту учётную запись.',
    unlinkLastMethodConfirm:
      'Отвязать {{provider}}? Это последний способ входа этого пользователя: вернуться он сможет только через «Забыли пароль?».',
    linked: 'Провайдер привязан к вашей учётной записи.',
    unlinked: 'Провайдер отвязан.',
  },
  surveyExtraProp: {
    label: 'Дополнительное свойство опроса',
    label_few: 'Дополнительные свойства опроса',
    label_many: 'Дополнительные свойства опроса',
    label_other: 'Дополнительные свойства опроса',
  },
  surveyName: 'Название опроса',
  surveysDraft: 'Опросы (черновик)',
  surveysPublished: 'Опросы (опубликовано)',
  updateUserConfirmation: 'Пользователь {{name}} обновлен',
  user: {
    mapApiKeys: {
      title: 'Ключи API карты',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'Этот ключ API действителен',
      keyIsNotCorrect: 'Этот ключ API НЕ действителен',
    },
    title: 'Звание',
    titleValues: {
      mr: 'Г-н',
      ms: 'Г-жа',
      preferNotToSay: 'Предпочитаю не говорить',
    },
  },
  userGroup: {
    new: 'Новая группа',
    edit: 'Редактировать группу',
    name: 'Название',
    label: 'Метка',
    qualifier: 'Квалификатор {{index}}',
    qualifier_few: 'Квалификаторы',
    qualifier_many: 'Квалификаторы',
    qualifier_other: 'Квалификаторы',
    qualifierKey: 'Ключ',
    qualifierValue: 'Значение',
    addQualifier: 'Добавить квалификатор',
    members: 'Участники',
    addMember: 'Добавить участника',
    noMembers: 'Пока нет участников',
    memberAlreadyInGroup: 'В настоящее время в "{{groupName}}"',
    tabs: {
      groups: 'Группы пользователей',
      assignments: 'Распределение по группам',
      report: 'Отчёт по участникам',
    },
    memberName: 'Имя участника',
    memberEmail: 'Email участника',
    memberRole: 'Роль в опросе',
    memberStatus: 'Статус',
    status: {
      INVITED: 'Приглашен',
      ACCEPTED: 'Принято',
      FORCE_CHANGE_PASSWORD: 'Требуется смена пароля',
    },
    unassigned: 'Не назначено',
    confirmDelete: 'Удалить группу "{{name}}"? Ее участники станут неназначенными. Продолжить?',
    deleteConfirmed: 'Группа "{{name}}" была удалена',
    saveConfirmed: 'Группа "{{name}}" была сохранена',
    confirmReassign: '{{userName}} в настоящее время находится в группе "{{groupName}}". Переместить его в эту группу?',
    notFound: 'Группа не найдена',
    readableGroups: 'Может просматривать записи групп',
    readableGroupsInfo:
      'Участники этой группы могут просматривать, экспортировать и загружать (также в Arena Mobile) записи выбранных групп, но не могут их редактировать',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Пригласить пользователя {{email}} в качестве системного администратора?',
    confirmInviteSystemAdmin_few: 'Пригласить пользователей {{email}} в качестве системных администраторов?',
    confirmInviteSystemAdmin_many: 'Пригласить пользователей {{email}} в качестве системных администраторов?',
    confirmInviteSystemAdmin_other: 'Пригласить пользователей {{email}} в качестве системных администраторов?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(usersView:userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `{{skppedEmailsCount}} адресов были пропущены (они уже были приглашены в этот опрос ранее): {{skippedEmails}}`,
    invalidEmailsWarning:
      'Адрес электронной почты {{emails}} недоступен и, возможно, не существует. Он оставлен в списке ниже: исправьте или удалите его и повторите приглашение.',
    invalidEmailsWarning_few:
      'Адреса электронной почты {{emails}} недоступны и, возможно, не существуют. Они оставлены в списке ниже: исправьте или удалите их и повторите приглашение.',
    invalidEmailsWarning_many:
      'Адреса электронной почты {{emails}} недоступны и, возможно, не существуют. Они оставлены в списке ниже: исправьте или удалите их и повторите приглашение.',
    invalidEmailsWarning_other:
      'Адреса электронной почты {{emails}} недоступны и, возможно, не существуют. Они оставлены в списке ниже: исправьте или удалите их и повторите приглашение.',
    groupPermissions: {
      label: 'Разрешения',
      systemAdmin: `
        <li>Полные права доступа к системе</li>`,
      surveyManager: `
        <li>Опросы:
          <ul>
            <li>создавать</li>
            <li>клонировать</li>
            <li>редактировать собственные опросы</li>
            <li>удалять собственные опросы</li>
          </ul>
        </li>
        <li>Пользователи:
          <ul>
            <li>приглашать пользователей в собственные опросы</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Опросы:
          <ul>
            <li>клонировать</li>
            <li>редактировать собственные опросы</li>
            <li>удалять собственные опросы</li>
          </ul>
        </li>
        <li>Пользователи:
          <ul>
            <li>приглашать пользователей в собственные опросы</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Опросы:
          <ul>
            <li>редактировать собственные опросы</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Данные:
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
            <li>доступ к инструменту "Карта"</li>
          </ul>
        </li>
        <li>Анализ:
          <ul>
            <li>полные права доступа ко всем инструментам</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Данные:
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(usersView:userInviteView.groupPermissions.dataEditorData)
        <li>доступ к инструментам проверки данных</li>
        <li>отправлять записи на фазу "Анализ"</li>`,
      dataEditor: `
        <li>Данные:
          <ul>$t(usersView:userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>добавлять новые записи (собственные опросы)</li>
        <li>редактировать существующие записи (собственные опросы)</li>
        <li>отправлять записи на фазу "Очистка"</li>`,
      surveyGuest: `
        <li>Данные:
          <ul>
            <li>просматривать записи (собственные опросы) без их редактирования</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Сообщение (необязательно)',
    messageInfo: `Сообщение появится в электронном письме, отправленном пользователю.
Это может быть простой текст или язык Markdown (https://www.markdownguide.org).`,
    sendInvitation: 'Отправить приглашение',
    surveyNotPublishedWarning: `**Внимание**: опрос не опубликован.
      Пользователи могут быть приглашены только с ролями ***$t(auth:authGroups.systemAdmin.label)*** и ***$t(auth:authGroups.surveyAdmin.label)***.
      Если вы хотите пригласить пользователей с другими ролями, вы должны сначала опубликовать опрос.`,
    typeEmail: 'Введите адрес электронной почты, затем нажмите кнопку Добавить',
  },
  userNotInvitedToAnySurvey: `Пользователь не приглашен ни в один опрос`,
  userPasswordChangeView: {
    changingPasswordForUser: 'Смена пароля для пользователя: {{user}}',
    oldPassword: 'Старый пароль',
    newPassword: 'Новый пароль',
    confirmPassword: 'Подтвердите новый пароль',
    changePassword: 'Сменить пароль',
    passwordChangedSuccessfully: 'Пароль успешно изменен!',
    notAuthorizedToChangePasswordOfAnotherUser: 'У вас нет прав на изменение пароля другого пользователя',
  },
  userRemovedFromSurveyGoToSurveysRequired: `Вы были удалены из этого опроса.  
Нажмите «Перейти к опросам», чтобы открыть список опросов.`,
  userRoleUpdatedRefreshRequired: `Ваша роль в этом опросе была обновлена.  
$t(common.pressRefreshToReloadPage)`,
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Принято',
      CREATED: 'В ожидании',
      SELF_REGISTERED: 'Самостоятельная регистрация',
    },
    acceptedBy: 'Принято',
    dateAccepted: 'Дата принятия',
    createdSurvey: 'Созданный опрос',
    registrationComplete: 'Регистрация завершена',
    acceptRequest: {
      accept: 'Принять',
      acceptRequestAndCreateSurvey: 'Принять запрос и создать опрос',
      confirmAcceptRequestAndCreateSurvey:
        'Принять запрос на доступ для **{{email}}** как **{{role}}** и создать новый опрос **{{surveyName}}**?',
      error: 'Ошибка при принятии запроса на доступ: {{error}}',
      requestAcceptedSuccessfully: 'Запрос на доступ успешно принят. $t(common.emailSentConfirmation)',
      surveyLabelInitial: '(Измените название и метку опроса при необходимости)',
      surveyName: 'Название опроса',
      newSurvey: 'Новый опрос',
      requestDetails: 'Подробности запроса',
      template: 'Шаблон',
    },
  },
  usersBackup: {
    menu: 'Резервное копирование / Восстановление',
    backup: 'Резервная копия пользователей',
    backupTitle: 'Резервная копия пользователей',
    backupInfo:
      'Пользователи будут экспортированы вместе с их ролями в опросах и группами пользователей, чтобы их можно было восстановить на другом сервере Arena. Устройства 2FA не экспортируются.',
    exportScope: {
      all: 'Все пользователи',
      selected: 'Выбранные пользователи ({{count}})',
      emails: 'Пользователи с этими адресами эл. почты',
      emailsPlaceholder: 'Один адрес на строку (или через запятую)',
    },
    includePasswords: 'Включить пароли',
    passwordsWarning:
      'Файл резервной копии будет содержать хеши паролей: храните его в надежном месте и удалите после использования.',
    restore: 'Восстановить пользователей',
    restoreTitle: 'Восстановление пользователей из резервной копии',
    restoreInfo: `- Пользователи сопоставляются по адресу электронной почты
- Роли в опросах и группы пользователей сопоставляются по названию опроса и названию группы
- Роли и группы пользователей в опросах, отсутствующих на этом сервере, игнорируются
- После нажатия «Восстановить пользователей» вы сможете выбрать действие для каждого пользователя`,
    backupFileInfo: 'Резервная копия создана {{email}} {{date}} (сервер: {{serverUrl}})',
    passwordsNotIncluded: 'Пароли не включены в эту резервную копию: новым пользователям нужно будет сбросить пароль',
    allNewUsers: 'Все новые пользователи ({{count}})',
    allExistingUsers: 'Все существующие пользователи ({{count}})',
    userStatus: 'Статус',
    userActionHeader: 'Действие',
    userNew: 'Новый',
    userExisting: 'Существующий',
    userAction: {
      insert: 'Добавить',
      skip: 'Пропустить',
      updateRoles: 'Обновить роли в опросах',
      updateAll: 'Обновить роли в опросах и данные',
    },
    sysAdmin: 'Сист. админ',
    restorePassword: 'Пароль',
    restorePasswordInfo:
      'Восстановить пароль из резервной копии (только при добавлении пользователя или обновлении его данных)',
    userActionShort: {
      insert: 'Добавить',
      skip: 'Пропустить',
      updateRoles: 'Роли',
      updateAll: 'Роли + данные',
    },
    details: {
      survey: 'Опрос',
      roleInBackup: 'Роль в резервной копии',
      currentRole: 'Текущая роль',
      notFoundInThisServer: '(не найдено на этом сервере)',
      userGroup: 'Группа пользователей',
      inBackup: 'В резервной копии',
      currentMember: 'Текущий участник',
    },
    summaryImported: 'Пользователи восстановлены',
    summary: {
      usersTotal: 'Пользователей в резервной копии: {{count}}',
      usersInserted: 'Новых пользователей: {{count}}',
      usersUpdated: 'Обновленных пользователей: {{count}}',
      usersSkipped: 'Пропущенных пользователей: {{count}}',
      authGroupsAdded: 'Добавлено ролей в опросах: {{count}}',
      userGroupsAdded: 'Добавлено членств в группах пользователей: {{count}}',
    },
    surveysNotFound: 'Опросы не найдены (роли проигнорированы): {{names}}',
    userGroupsNotFound: 'Группы пользователей не найдены (членство проигнорировано): {{names}}',
  },
  userSurveys: 'Опросы пользователя',
  userView: {
    scale: 'Масштаб',
    rotate: 'Повернуть',
    dragAndDrop: 'Перетащите изображение сюда или',
    upload: 'нажмите здесь, чтобы загрузить',
    remove: 'Удалить фото профиля?',
    sendNewInvitation: 'Отправить новое приглашение',
    removeFromSurvey: 'Удалить из опроса',
    confirmRemove: 'Вы уверены, что хотите лишить пользователя {{user}} доступа к опросу {{survey}}?',
    removeUserConfirmation: 'Пользователь {{user}} удален из опроса {{survey}}',
    maxSurveysUserCanCreate: 'Максимальное количество опросов, которые может создать пользователь',
    preferredUILanguage: {
      label: 'Предпочитаемый язык интерфейса',
      auto: 'Автоматически определено ({{detectedLanguage}})',
    },
    newPassword: 'Пароль',
    confirmPassword: 'Подтвердите пароль',
    manageTwoFactorDevices: {
      label: 'Управление 2FA',
      title: 'Управление устройствами двухфакторной аутентификации',
    },
  },
}
