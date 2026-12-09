export default {
  authProvider: {
    notFound: 'Провайдер входа не найден',
    readOnly: 'Этот провайдер задан в конфигурации сервера и не может быть изменён здесь',
    idAlreadyUsed: 'Идентификатор "{{id}}" уже используется другим провайдером',
    encryptionKeyMissing: 'Не настроен ключ шифрования секретов клиентов (AUTH_PROVIDER_SECRET_ENCRYPTION_KEY)',
    validation: 'Некоторые поля заполнены неверно',
    iconInvalid: 'Недопустимый значок: используйте файл PNG или SVG размером до 100 КБ',
    identityNotFound: 'Привязанная учётная запись не найдена',
    lastSignInMethod: 'Это последний способ входа: сначала задайте пароль или привяжите другого провайдера',
    idInvalid: 'Недопустимый идентификатор: используйте строчные буквы, цифры и дефисы (до 64 символов)',
    typeInvalid: 'Недопустимый тип провайдера',
    labelInvalid: 'Надпись кнопки обязательна (до 64 символов)',
    issuerInvalid: 'Недопустимый URL издателя (требуется https)',
    tenantInvalid: 'Недопустимый тенант',
    clientIdRequired: 'Требуется ID клиента',
    scopesMissingOpenid: 'Области доступа должны включать "openid"',
    emailDomainInvalid: 'Недопустимый домен эл. почты',
    clientSecretRequired: 'Требуется секрет клиента',
  },
  mapCustomLayers: {
    urlInvalid: 'Недопустимый URL сервиса',
    urlNotAllowed: 'Можно использовать только публичные адреса http и https',
    hostNotFound: 'Хост не найден: {{host}}',
    redirectNotFollowed: 'Сервис перенаправляет на {{location}}: используйте этот URL',
    responseTooLarge: 'Ответ сервиса больше {{limitMb}} МБ',
    timeout: 'Сервис не ответил за {{seconds}} с',
    fetchFailed: 'Сервис ответил с HTTP-статусом {{status}}',
    unreachable: 'Сервис недоступен',
    notCapabilities: 'По этому URL не найдены capabilities WMS или WMTS',
    noLayers: 'У сервиса нет слоёв, которые можно показать',
    invalidLayers: 'Недопустимые слои карты',
    tooManyLayers: 'Можно добавить не более {{max}} пользовательских слоёв карты',
    busy: 'Сервер занят загрузкой других сервисов: повторите попытку чуть позже',
  },
  aiDataQueryDescriptionMissing: 'Опишите обычным языком данные, которые вы хотите увидеть.',
  aiDataQueryEmpty: 'Сначала выберите сущность и атрибуты (или измерения и меры).',
  aiAssistantNoAnswer: 'Ассистент завершил работу, не написав ответ. Повторите попытку или задайте более узкий вопрос.',
  aiAssistantContextFull:
    'Контекст модели заполнился до того, как ассистент смог ответить. Начните новый разговор, задайте более узкий вопрос или используйте модель с большим контекстом.',
  aiAssistantToolCallText:
    'Модель записала вызов инструмента как текст вместо того, чтобы вызвать инструмент. Повторите попытку или используйте более крупную модель.',
  aiLocalServerUnreachable:
    'Не удалось подключиться к серверу ИИ по адресу {{baseUrl}}. Запущен ли он с включённым CORS? Не заблокировал ли браузер доступ к устройствам локальной сети?',
  aiLocalServerModelMissing:
    'Модель «{{modelId}}» недоступна на локальном сервере ИИ. Загрузите её в LM Studio или выберите другую модель в настройках ИИ.',
  aiLocalServerContextExceeded:
    'Запрос слишком длинный для размера контекста локальной модели. Загрузите модель с большим контекстом в LM Studio или сократите запрос.',
  aiLocalServerError: 'Локальный сервер ИИ вернул ошибку (HTTP {{status}}).',
  aiNoEngineAvailable: 'Для этого запроса нельзя использовать ни один движок ИИ.',
  aiLocalServerConsentCancelled: 'Запрос отменён.',
  aiProviderChooseAnother: 'Запрос не отправлен. Выберите другого поставщика ИИ.',
  aiDataQueryInvalid: 'ИИ не удалось сформировать корректный запрос по этому описанию: {{errors}}',
  aiDataQueryNoEntities: 'В этом опросе нет сущностей, по которым можно выполнить запрос.',
  aiDataQuerySummaryInvalid: 'ИИ не удалось предложить название и описание для этого запроса. Попробуйте ещё раз.',
  aiApplyTimeout:
    'Сервер не ответил вовремя. Некоторые изменения могли быть применены: перезагрузите страницу, чтобы проверить.',
  userCannotDeleteHasMessages:
    'Этого пользователя нельзя удалить: он является автором сообщений ({{count}}); сначала удалите или переназначьте их',
  userCannotDeleteLastSystemAdmin: 'Этого пользователя нельзя удалить: он последний системный администратор',
  userCannotDeleteOwnsSurveys:
    'Этого пользователя нельзя удалить: он является владельцем опросов ({{count}}); сначала передайте права владения',
  userCannotDeleteSelf: 'Вы не можете удалить собственную учетную запись',
  userEmailInvalid: 'Не удалось доставить письмо с приглашением на адрес {{email}}; проверьте правильность адреса',
  aggregateFunctionInvalid: `Пользовательская агрегатная функция "{{name}}" недействительна: отредактируйте её, чтобы исправить`,
  cannotGetChild: "Не удается получить дочерний элемент '{{childName}}' из атрибута {{name}}",
  cannotImportFilesExceedingQuota: 'Невозможно импортировать файлы записей: будет превышена квота хранения файлов',
  cannotInsertFileExceedingQuota: 'Невозможно вставить файл: будет превышена квота хранения файлов',
  cannotOverridePublishedTaxa: 'Невозможно перезаписать опубликованные таксоны',
  cantUpdateStep: 'Не удается обновить шаг',
  categoryItemLabelsInvalid: 'Недопустимый запрос меток категорий ({{reason}}).',
  categoryItemLabelsTooLarge:
    'Эта категория слишком велика для проверки отсутствующих подписей; повторите попытку позже.',
  chainCannotBeSaved: 'Цепочка недействительна и не может быть сохранена',
  csv: {
    emptyHeaderFound: 'Обнаружен пустой заголовок в столбце {{columnPosition}}',
    emptyHeaders: 'Обнаружены пустые заголовки',
  },
  dataExport: {
    excelMaxCellsLimitExceeded:
      'Ошибка экспорта данных (слишком много элементов). Попробуйте экспортировать данные в формате CSV.',
    noRecordsMatchingSearchCriteria: 'Нет записей, соответствующих критериям поиска',
  },
  dataImport: {
    importFromMobileNotAllawed: 'Импорт данных из Arena Mobile не разрешен',
    invalidNodeInRecord:
      'Недопустимый узел в записи "{{recordUuid}}", узел "{{nodeUuid}}" с определением узла "{{nodeDefName}}" (uuid "{{nodeDefUuid}}"): {{details}}',
    noRecordsFound: 'В файле импорта не найдено записей или неверный формат файла',
    pendingImportFileNotFoundOrExpired:
      'Ранее загруженный файл не найден; возможно, срок его действия истек. Пожалуйста, загрузите его снова.',
    recordMergeWithSameKeysNotAllowed:
      'Невозможно импортировать запись "{{recordKeyValues}}": другая запись с такими же ключами уже существует, а объединение записей с одинаковыми ключами в этом опросе не разрешено',
    recordOfAnotherUserGroup:
      'Невозможно обновить запись "{{recordKeyValues}}", так как она принадлежит другой группе пользователей',
    recordOwnedByAnotherUser:
      'Невозможно обновить запись "{{recordKeyValues}}", так как она принадлежит другому пользователю',
  },
  entryDataNotFound: 'Данные записи не найдены: {{entryName}}',
  expression: {
    identifierNotFound: 'Идентификатор не найден',
    undefinedFunction: 'Неопределенная функция',
  },
  forbidden: 'У вас нет прав на это действие.',
  functionHasTooFewArguments: 'Функция {{fnName}} требует как минимум {{minArity}} (получено {{numArgs}})',
  functionHasTooManyArguments: 'Функция {{fnName}} принимает не более {{maxArity}} (получено {{numArgs}})',
  generic: 'Неожиданная ошибка: {{text}}',
  unexpectedServerError: 'На сервере произошла непредвиденная ошибка.',
  tooManyRequests: 'Слишком много запросов. Подождите несколько минут и повторите попытку.',
  geoWhispApiError: 'Сервис Whisp временно недоступен.',
  geoWhispSamplingPointDataCategoryMissing: 'Категория данных точек выборки не найдена.',
  geoWhispSamplingPointDataLocationsMissing:
    'Не найдено ни одного элемента данных точек выборки с допустимым местоположением.',
  importingDataIntoWrongCollectSurvey: 'Импорт данных в неверный опрос Collect. Ожидаемый URI: {{collectSurveyUri}}',
  invalidParams: 'Неверные параметры запроса.',
  invalidType: 'Неверный тип {{type}}',
  jobCanceledOrErrorsFound: 'Задача отменена или обнаружены ошибки; откат транзакции',
  jobOrphanedOnRestart: 'Задача была прервана из-за перезапуска сервера. Повторите попытку.',
  mobileAppVersionNotSupported:
    'Эта версия Arena Mobile не поддерживается сервером: обновите её до версии {{minVersion}} или более поздней',
  paramIsRequired: 'Параметр {{param}} обязателен',
  paramMustBeInteger: 'Параметр {{param}} должен быть целым числом',
  propUpdateNotAllowed: 'Свойство "{{key}}" нельзя изменить',
  unableToFindParent: 'Не удается найти родителя {{name}}',
  unableToFindNode: 'Не удается найти узел с именем {{name}}',
  unableToFindSibling: 'Не удается найти родственный элемент с именем {{name}}',
  undefinedFunction: "Неопределенная функция '{{fnName}}' или неверные типы параметров",
  invalidSyntax: 'Недопустимый синтаксис выражения',
  networkError: 'Ошибка связи с сервером',
  nodeDefConversionNotAllowed: `'{{name}}' нельзя преобразовать в {{toType}}`,
  nodeDefTypeInvalid: 'Недопустимый тип определения узла: {{type}}',
  record: {
    errorUpdating: 'Ошибка при обновлении записи',
    entityNotFound: 'Сущность "{{entityName}}" с ключами "{{keyValues}}" не найдена',
    updateSelfAndDependentsDefaultValues:
      'Ошибка обновления записи; ошибка при оценке выражения в узле {{nodeDefName}}: {{details}}',
    lockTimeout: 'Запись занята; повторите попытку через несколько секунд.',
    nodeNotInRecord: 'Узел не принадлежит записи {{recordUuid}}.',
    nodesBatchInvalid: 'Недопустимый запрос пакетного редактирования ({{reason}}).',
    nodesBatchBusy: 'Другое пакетное редактирование ещё выполняется; повторите попытку через несколько секунд.',
    nodesBatchInvalidValue: 'Новое значение "{{attributeName}}" недопустимо для этого атрибута.',
    nodesBatchWouldClearValues:
      'Эта правка очистит другие значения, которые станут неприменимыми; измените это значение в форме, чтобы подтвердить.',
    nodesBatchUnexpected: 'Не удалось применить правку из-за непредвиденной ошибки на сервере.',
    nodesBatchRolledBack: 'Правка не применена, потому что не удалась другая правка той же записи.',
  },
  recordPrintableExport: {
    missingEntityParams: 'Для экспорта текущей страницы требуются entityDefUuid и entityNodeUuid',
    entityNotFound: 'Сущность не найдена для указанного экспорта',
    missingServerUrl: 'Для экспорта с QR-кодом требуется публичный URL сервера',
    qrTokenMismatch: 'Не удалось завершить экспорт с QR-кодом; повторите попытку',
  },
  sessionExpiredRefreshPage: 'Срок действия сеанса мог истечь.\nПопробуйте обновить страницу.',
  taxonomyEdit: {
    vernacularLanguagePublishedInUse:
      'Язык {{lang}} нельзя удалить: его используют опубликованные местные названия ({{count}})',
    extraPropNameReserved:
      'Имя дополнительного свойства «{{name}}» зарезервировано: это столбец файла таксонов (code, family, genus, scientific_name) или код языка',
    vernacularLanguageInUse: 'Язык {{lang}} нельзя удалить: его используют местные названия ({{count}})',
    invalidSortBy: 'Недопустимое поле сортировки: {{sortBy}}',
    predefinedTaxonNotEditable: 'Предопределённые таксоны (Неизвестный, Не в списке) нельзя изменить или удалить',
    publishedTaxonNotDeletable: 'Опубликованный таксон нельзя удалить',
    taxonNotFound: 'Таксон не найден',
  },
  survey: {
    nodeDefNameNotFound: 'Определение узла не найдено: {{name}}',
    dataMigrationInProgress: 'Это анкетирование обновляется; повторите попытку через некоторое время.',
    fileNotFound: 'Файл не найден',
    nodeDefRefLocked: '{{name}} опубликован, поэтому его категорию или таксономию изменить нельзя.',
    languageCodeInvalid: 'Недопустимый код языка: {{lang}}',
    cycleKeysInvalid: 'Циклы должны быть пронумерованы последовательно, начиная с 1',
    srsCodeInvalid: 'Недопустимый код системы пространственной привязки: {{code}}',
  },
  unsupportedFunctionType: 'Неподдерживаемый тип функции: {{exprType}}',
  aiSessionExpired: 'Сеанс истёк. Войдите снова.',
  aiNotAuthorized: 'У вас нет прав на использование этой функции ИИ здесь.',
  aiNotConfigured:
    'ИИ не настроен. Укажите личного провайдера в настройках ИИ или попросите администратора настроить провайдера по умолчанию.',
  aiPolicyRefused:
    'Политика ИИ этого опроса не разрешает отправлять $t(common:aiPolicy.dataClass.{{dataClass}}) $t(common:aiPolicy.hostingClass.{{hostingClass}}).',
  aiPolicyDataAboveSchema:
    'Данные записей не могут быть менее строгими, чем структура опроса (структура: «$t(common:aiPolicy.level.{{schema}})», данные записей: «$t(common:aiPolicy.level.{{data}})»).',
  aiPolicyInvalid: 'Недопустимая политика ИИ: выберите уровень для структуры опроса и для данных записей.',
  aiPolicyAboveCeiling:
    'Уровень «$t(common:aiPolicy.level.{{level}})» не разрешён на этом экземпляре Arena: нельзя передавать ИИ $t(common:aiPolicy.dataClass.{{dataClass}}) (максимум: «$t(common:aiPolicy.level.{{ceiling}})»).',
  aiFeaturesDisabled: 'Функции ИИ отключены в этом развертывании.',
  aiFeatureDisabled: 'Функция ИИ "{{feature}}" отключена.',
  aiPromptTooLarge: 'Запрос к ИИ слишком большой ({{size}} символов; лимит {{limit}}).',
  aiInputTooLong: 'Поле ввода ИИ "{{field}}" превышает лимит в {{limit}} символов.',
  aiFeatureUnknown: 'Неизвестная функция ИИ «{{feature}}».',
  aiCallInvalid: 'Недопустимый запрос к ИИ ({{reason}}).',
  aiRateLimited: 'Слишком много запросов к ИИ. Подождите минуту и повторите попытку.',
  aiDailyBudgetExceeded:
    'Вы достигли сегодняшнего лимита ИИ-провайдера Arena по умолчанию. Он обнуляется в полночь по UTC. Вы можете продолжить работу со своим провайдером в настройках ИИ.',
  aiRequestTimeout: 'ИИ слишком долго отвечал. Повторите попытку.',
  aiToolNotOffered:
    'ИИ запросил инструмент, который ему не разрешено использовать, поэтому ответ отброшен. Повторите попытку.',
  aiProviderAuth:
    'Поставщик ИИ отклонил учётные данные. Проверьте ключ API в настройках ИИ или обратитесь к администратору.',
  aiProviderRateLimited: 'Поставщик ИИ ограничивает запросы. Повторите попытку чуть позже.',
  aiProviderRejected: 'Поставщик ИИ отклонил запрос (проверьте название модели в настройках ИИ).',
  aiDataDictionaryInvalid: 'ИИ не вернул пригодные описания полей.',
  aiDescriptionsInvalid: 'Описания полей от ИИ, отправленные с экспортом, недействительны.',
  aiIncludeAiDescriptionsRemoved: 'Эта страница устарела. Перезагрузите её и повторите экспорт.',
  aiProviderInvalid: 'Неподдерживаемый провайдер ИИ: {{provider}}.',
  aiModelMissing: 'Требуется идентификатор модели ИИ.',
  aiApiKeyMissing: 'Для провайдера {{provider}} требуется ключ API.',
  aiBaseUrlMissing: 'Для провайдера, совместимого с OpenAI, требуется базовый URL.',
  aiBaseUrlNotAllowed:
    'Этот базовый URL указывает на внутренний адрес, к которому сервер Arena не обращается. Для модели на вашем компьютере используйте Локальный сервер ИИ. Для сервера вашей организации попросите администратора добавить его в серверы моделей организации.',
  aiProviderUnavailable: 'Не удалось связаться с поставщиком ИИ. Повторите попытку позже.',
  aiProviderResponseTooLarge:
    'ИИ-провайдер прислал слишком большой ответ, и он был прерван. Повторите попытку или выберите другого провайдера.',
  aiSurveyChanged: 'Опрос изменился, пока ассистент работал. Задайте вопрос ещё раз, чтобы использовать текущий опрос.',
  aiModelListFailed: 'Не удалось получить список моделей от провайдера.',
  aiProviderNotFound: 'Этот провайдер ИИ не существует или не принадлежит вам. Выберите другого провайдера.',
  aiProviderNotGateway: 'Провайдер, сохранённый в этом браузере, вызывается из браузера, а не через сервер Arena.',
  aiApiKeyUnreadable:
    'Сохранённый ключ API этого провайдера больше не читается (изменился секрет шифрования сервера). Измените провайдера в настройках ИИ и введите ключ снова.',
  aiEncryptionMissing:
    'Ключи API нельзя сохранить: на сервере нет секрета шифрования. Попросите администратора задать AI_USER_KEY_ENCRYPTION_SECRET.',
  aiProviderChanged:
    'Этот провайдер ИИ был изменён или удалён во время проверки. Перезагрузите настройки ИИ и повторите попытку.',
  aiProviderFieldTooLong:
    'Значение провайдера слишком длинное: $t(appErrors:aiProviderFieldNames.{{field}}) может содержать не более {{max}} символов.',
  aiProviderFieldNames: { model: 'Модель', baseUrl: 'Базовый URL', apiKey: 'Ключ API' },
  aiProviderLimitReached: 'Можно сохранить не более {{max}} провайдеров ИИ. Удалите один, чтобы добавить другой.',
  aiExpressionDescriptionMissing: 'Опишите нужное выражение простыми словами.',
  aiExpressionTypeInvalid: 'Неизвестный тип выражения: {{expressionType}}.',
  aiExpressionNodeDefMissing: 'Невозможно сгенерировать выражение без целевого поля.',
  aiExpressionNodeDefNotFound: 'Не удалось найти целевое поле (uuid {{nodeDefUuid}}).',
  aiExpressionExpressionMissing: 'Невозможно объяснить пустое выражение.',
  aiTranslationSourceLangMissing: 'Для перевода требуется исходный язык.',
  aiTranslationTargetLangsMissing: 'Для перевода требуется хотя бы один целевой язык.',
  aiTranslationItemsMissing: 'Нечего переводить.',
  aiTranslationInvalid: 'ИИ не вернул пригодный перевод. Попробуйте ещё раз.',
  aiTranslationTooManyItems: 'Слишком много элементов в одном пакете ({{count}}); лимит — {{limit}}.',
  userHasPendingInvitation:
    "У пользователя с адресом электронной почты '{{email}}' уже есть ожидающее приглашение; его/ее нельзя пригласить в этот опрос, пока оно не будет принято",
  userHasRole: 'Данный пользователь уже имеет роль в этом опросе',
  userHasRole_few: 'Данные пользователи уже имеют роль в этом опросе',
  userHasRole_many: 'Данные пользователи уже имеют роль в этом опросе',
  userHasRole_other: 'Данные пользователи уже имеют роль в этом опросе',
  userInvalid: 'Неверный пользователь',
  userInvitationLinkNotAvailable:
    'Только системный администратор может скопировать ссылку-приглашение этого пользователя, так как у пользователя есть роли или приглашения вне этого опроса',
  surveyCompareFileTooLarge:
    'Файл опроса слишком большой (макс. {{maxSize}} МБ): экспортируйте опрос без данных, записи и их файлы не нужны для сравнения опросов',
  userIsAdmin: 'Данный пользователь уже является системным администратором',
  userNotAllowedToChangePref: 'Пользователю не разрешено изменять настройки',
  userPrefsInvalid: 'Настройки пользователя недопустимы',
  userNotAuthorized: 'Пользователь {{userName}} не авторизован',
  jobOutputFileNotFoundOrExpired:
    'Файл для загрузки больше не найден; возможно, срок его хранения истёк. Запустите экспорт снова.',
  userNotFound: 'Пользователь не найден: {{userUuid}}',
  userNotInvitedToSurvey: 'У пользователя нет ожидающего приглашения в этот опрос',
  usersBackupImport: {
    invalidFile: 'Файл не является корректной резервной копией пользователей Arena',
  },
}
