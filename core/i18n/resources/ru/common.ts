import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  common: {
    active: 'Активно',
    add: 'Добавить',
    advancedFunctions: 'Расширенные функции',
    and: 'и',
    appName: 'Arena',
    appNameFull: '$t(common.openForis) Arena',
    apply: 'Применить',
    aggregateFunction: 'Агрегатная функция',
    aggregateFunction_few: 'Агрегатные функции',
    aggregateFunction_many: 'Агрегатные функции',
    aggregateFunction_other: 'Агрегатные функции',
    attribute: 'Атрибут',
    attribute_few: 'Атрибуты',
    attribute_many: 'Атрибуты',
    attribute_other: 'Атрибуты',
    avg: 'Среднее',
    ascending: 'По возрастанию',
    areaBased: 'по площади',
    back: 'Назад',
    baseUnit: 'Базовая единица',
    cancel: 'Отмена',
    cancelConfirm: `**Есть несохраненные изменения**.

Вы хотите их игнорировать?`,
    cantUndoWarning: 'Эту операцию нельзя отменить',
    cantBeDeletedUsedItem: 'Невозможно удалить: {{item}} используется определениями узлов',
    chain: 'Цепочка',
    chain_few: 'Цепочки',
    chain_many: 'Цепочки',
    chain_other: 'Цепочки',
    childrenEmpty: 'Определите хотя бы один дочерний элемент',
    clear: 'Очистить',
    clone: 'Клонировать',
    close: 'Закрыть',
    cloneFrom: 'Клонировать из',
    cnt: 'Количество',
    code: 'Код',
    collapse: 'Свернуть',
    confirm: 'Подтвердить',
    convert: 'Преобразовать',
    copy: 'Копировать',
    createdWith: 'Создано с помощью',
    createdWithApp: `$t(common.createdWith) {{app}}`,
    cycle: 'Цикл',
    cycle_few: 'Циклы',
    cycle_many: 'Циклы',
    cycle_other: 'Циклы',
    dateCreated: 'Дата создания',
    dateLastModified: 'Дата последнего изменения',
    delete: 'Удалить',
    deleted: 'Удалено!',
    descending: 'По убыванию',
    description: 'Описание',
    description_few: 'Описания',
    description_many: 'Описания',
    description_other: 'Описания',
    designerNotes: 'Заметки дизайнера',
    designerNotesInfo: `Заметки дизайнера будут видны только в дизайнере формы опроса и не будут видны в форме ввода данных.`,
    details: 'Подробности',
    dimension: 'Измерение',
    dimension_few: 'Измерения',
    dimension_many: 'Измерения',
    dimension_other: 'Измерения',
    done: 'Готово',
    download: 'Скачать',
    draft: 'Черновик',
    edit: 'Редактировать',
    elapsed: 'Прошедшее время',
    email: 'Электронная почта',
    email_few: 'Электронные письма',
    email_many: 'Электронные письма',
    email_other: 'Электронные письма',
    emailSentConfirmation: `Письмо на адрес {{email}} отправлено.

Пожалуйста, сообщите получателю, чтобы он проверил папку "Спам/Нежелательная почта".`,
    logoutServerNotReached:
      'Не удалось связаться с сервером, поэтому ваш сеанс на сервере может оставаться активным. Если это общий компьютер, закройте браузер.',
    emailSentToSelfConfirmation: `Вы должны были получить письмо на адрес {{email}}.

Пожалуйста, проверьте папку "Спам/Нежелательная почта".`,
    empty: 'Пусто',
    entity: 'Сущность',
    error: 'Ошибка',
    error_other: 'Ошибки',
    error_few: 'Ошибки',
    error_many: 'Ошибки',
    errorFound: 'Найдена 1 ошибка',
    errorFound_one: 'Найдена {{count}} ошибка',
    errorFound_few: 'Найдено {{count}} ошибки',
    errorFound_many: 'Найдено {{count}} ошибок',
    errorFound_other: 'Найдено {{count}} ошибок',
    errorMessage: 'Сообщение об ошибке',
    errorMessage_few: 'Сообщения об ошибках',
    errorMessage_many: 'Сообщения об ошибках',
    errorMessage_other: 'Сообщения об ошибках',
    expand: 'Развернуть',
    expandCollapse: '$t(common.expand) / $t(common.collapse)',
    export: 'Экспорт',
    exportAll: 'Экспортировать все',
    exportToCSV: 'Экспортировать в CSV',
    exportToExcel: 'Экспортировать в Excel',
    exportToExcelTooManyItems: 'Слишком много элементов для экспорта в Excel; пожалуйста, используйте экспорт CSV.',
    expression: 'Выражение',
    false: 'Ложь',
    fetchError: 'Не удалось загрузить данные: {{message}}',
    file: 'Файл',
    file_few: 'Файлы',
    file_many: 'Файлы',
    file_other: 'Файлы',
    formContainsErrors: 'Форма содержит ошибки',
    formContainsErrorsCannotContinue: 'Форма содержит ошибки. Пожалуйста, исправьте их, прежде чем продолжить.',
    formContainsErrorsCannotSave: 'Форма содержит ошибки. Пожалуйста, исправьте их, прежде чем сохранить.',
    from: 'От',
    function: 'Функция',
    goToHomePage: 'Перейти на домашнюю страницу',
    goToSurveys: 'Перейти к опросам',
    group: 'Группа',
    help: 'Помощь',
    hide: 'Скрыть',
    hideValue: 'Скрыть значение',
    id: 'id',
    import: 'Импорт',
    importFromExcelOrCSVFile: 'Импорт из Excel (.xlsx) или CSV файла',
    info: 'Информация',
    invalid: 'НЕВЕРНЫЙ',
    item: 'Элемент',
    item_few: 'Элементы',
    item_many: 'Элементы',
    item_other: 'Элементы',
    itemAlreadyAdded: 'Элемент уже добавлен',
    label: 'Метка',
    label_few: 'Метки',
    label_many: 'Метки',
    label_other: 'Метки',
    language: 'Язык',
    language_few: 'Языки',
    language_many: 'Языки',
    language_other: 'Языки',
    leavePageConfirmMessage: `На форме есть несохраненные изменения.

При подтверждении все изменения будут потеряны.
Вы хотите продолжить?`,
    local: 'Локально',
    loading: 'Загрузка...',
    lock: 'Заблокировать',
    showValue: 'Показать значение',
    unlock: 'Разблокировать',
    max: 'Максимум',
    med: 'Медиана',
    manage: 'Управление',
    messages: 'Сообщения',
    measure: 'Измерение',
    measure_few: 'Измерения',
    measure_many: 'Измерения',
    measure_other: 'Измерения',
    measurePrevSteps: 'Измерения предыдущих шагов',
    measurePrevSteps_other: 'Измерения предыдущих шагов',
    measurePrevSteps_few: 'Измерения предыдущих шагов',
    measurePrevSteps_many: 'Измерения предыдущих шагов',
    min: 'Минимум',
    moveUp: 'Переместить вверх',
    moveDown: 'Переместить вниз',
    name: 'Имя',
    new: 'Новый',
    next: 'Далее',
    no: 'Нет',
    noItems: `$t(common.no) $t(common.item_other)`,
    notification: 'Уведомление',
    notification_few: 'Уведомления',
    notification_many: 'Уведомления',
    notification_other: 'Уведомления',
    notSpecified: '---Не указано---',
    orderBy: 'Сортировать по',
    of: 'из',
    ok: 'ОК',
    openForis: 'Open Foris',
    openForisShort: 'OF',
    openInNewWindow: 'Открыть в новом окне',
    options: 'Опции',
    owner: 'Владелец',
    path: 'Путь',
    pause: 'Приостановить',
    preview: 'Режим предварительного просмотра',
    previous: 'Предыдущий',
    publish: 'Опубликовать',
    publishConfirm: `#### Вы собираетесь опубликовать опрос {{survey}} ####

###### Процесс публикации *безвозвратно удалит* следующую информацию: ######
- Метки, связанные с удаленными языками.
- Записи, связанные с удаленными циклами.
- Данные, связанные с удаленными полями формы.

###### После публикации: ######
- Поля формы нельзя будет изменить с одиночного на множественное и наоборот.
- Коды элементов категории нельзя будет изменить.
- Элементы категории нельзя будет удалить.
- Коды таксономии нельзя будет изменить.
- Таксоны нельзя будет удалить.

**Вы уверены, что хотите продолжить?**`,
    publishRecordValuesUpdateConfirm: `#### Публикация {{survey}} обновит уже записанные данные ####

{{reasons}}

Эта операция может безвозвратно изменить или удалить уже введённые данные.

Чтобы опубликовать без обновления существующих данных, отметьте «Пропустить обновление данных» ниже (не рекомендуется).`,
    publishRecordValuesUpdateConfirmHeader: 'Данные существующих записей будут обновлены',
    publishRecordValuesUpdateConfirmOk: 'Опубликовать и обновить данные',
    publishRecordValuesUpdateConfirmInputLabel:
      'Введите название анкеты "{{strongConfirmRequiredText}}" для подтверждения',
    publishRecordValuesUpdateReasonAttributeChanged:
      'Следующие атрибуты будут изменены, и их значения в существующих записях будут автоматически пересчитаны: **{{attributeNames}}**.',
    publishRecordValuesUpdateReasonCategoryOrTaxonomyExtraPropChanged:
      'Следующие атрибуты используют дополнительное свойство категории или таксономии, которое изменилось, из-за чего их значение будет пересчитано в существующих записях: **{{attributeNames}}**.',
    publishSkipDataUpdate: 'Пропустить обновление данных',
    publishSkipDataUpdateConfirmOk: 'Пропустить обновление данных и опубликовать',
    publishSkipDataUpdateImplications: 'Пропуск обновления данных означает следующее:\n\n{{implications}}',
    publishSkipDataUpdateImplicationInconsistentData:
      'Существующие записи могут перестать соответствовать новому определению анкеты',
    publishSkipDataUpdateImplicationStaleValues:
      'Затронутые значения не будут пересчитаны, пока не будут введены заново вручную',
    publishSkipDataUpdateImplicationChains:
      'Цепочки обработки, использующие эти атрибуты, могут выдавать устаревшие результаты',
    raiseTicketInSupportForum: `В случае проблем, пожалуйста, создайте заявку с тегом 'arena' на нашем <b>Форуме поддержки</b>: $t(links.supportForum)`,
    record: 'Запись',
    record_few: 'Записи',
    record_many: 'Записи',
    record_other: 'Записи',
    remaining: 'Оставшееся время',
    remote: 'Удаленно',
    required: 'Обязательно',
    requiredField: 'обязательное поле',
    reset: 'Сброс',
    refresh: 'Обновить',
    pressRefreshToReloadPage: 'Нажмите «Обновить», чтобы перезагрузить страницу.',
    resume: 'Возобновить',
    retry: 'Повторить',
    role: 'Роль',
    save: 'Сохранить',
    saveAndBack: 'Сохранить и вернуться',
    saved: 'Сохранено!',
    samplingPolygon: 'Полигон выборки',
    show: 'Показать',
    select: 'Выбрать',
    selectOne: 'Выберите один...',
    selectAll: 'Выбрать все',
    selected: 'Выбрано',
    showLabels: 'Показать метки',
    showLabelsAndNames: 'Показать метки и имена',
    showNames: 'Показать имена',
    sort: 'Сортировка',
    sortAsc: 'Сортировать по возрастанию',
    sortDesc: 'Сортировать по убыванию',
    sortNone: 'Убрать сортировку',
    srs: 'SRS',
    status: 'Статус',
    sum: 'Сумма',
    test: 'Тест',
    to: 'Кому',
    totalItems: 'Всего элементов',
    true: 'Истина',
    trySplittingFileIntoSmallerChunks: 'Попробуйте разбить файл на меньшие части.',
    type: 'Тип',
    undefinedName: 'Неопределенное имя',
    unique: 'Уникальный',
    upload: 'Загрузить',
    uploadErrorConfirm: {
      message: `Ошибка при загрузке файла: {{error}}.\n
Попробовать снова?`,
    },
    uploadFileChangedError: 'Похоже, что выбранный файл был изменен после выбора. Пожалуйста, выберите его снова.',
    uploadingFile: 'Загрузка файла ({{progressPercent}}%)',
    value: 'Значение',
    view: 'Просмотр',
    warning: 'Предупреждение',
    warning_few: 'Предупреждения',
    warning_many: 'Предупреждения',
    warning_other: 'Предупреждения',
    yes: 'Да',
    date: {
      aMomentAgo: 'Несколько секунд назад',
      hour: 'час',
      hour_few: 'часа',
      hour_many: 'часов',
      hour_other: 'часов',
      day: 'день',
      day_few: 'дня',
      day_many: 'дней',
      day_other: 'дней',
      minute: 'минуту',
      minute_few: 'минуты',
      minute_many: 'минут',
      minute_other: 'минут',
      week: 'неделю',
      week_few: 'недели',
      week_many: 'недель',
      week_other: 'недель',
      timeDiff: `{{count}} $t(common.date.{{unit}}, { 'count': {{count}} }) назад`,
    },
    paginator: {
      firstPage: 'Первая страница',
      goToPage: 'Перейти на страницу',
      itemsPerPage: 'Элементов на страницу',
      lastPage: 'Последняя страница',
      nextPage: 'Следующая страница',
      page: 'Страница',
      previousPage: 'Предыдущая страница',
    },
    table: {
      visibleColumns: 'Видимые столбцы',
    },
  },
  confirm: {
    strongConfirmInputLabel: 'Для подтверждения введите следующий текст: **{{strongConfirmRequiredText}}**',
  },
  dropzone: {
    acceptedFilesMessage: '(Будут приняты только файлы {{acceptedExtensions}} с максимальным размером {{maxSize}})',
    error: {
      fileNotValid: 'Выбранный файл недействителен',
      fileTooBig: 'Выбранный файл слишком большой',
      invalidFileExtension: 'Недопустимое расширение файла: {{extension}}',
    },
    message: 'Перетащите файл сюда или нажмите, чтобы выбрать его',
    selectedFile: 'Выбранный файл',
    selectedFile_few: 'Выбранные файлы',
    selectedFile_many: 'Выбранные файлы',
    selectedFile_other: 'Выбранные файлы',
  },
  error: {
    pageNotFound: 'Страница не найдена',
  },
  geo: {
    area: 'Площадь',
    vertices: 'Вершины',
    perimeter: 'Периметр',
  },
  files: {
    header: 'Файлы',
    missing: ' Отсутствующие файлы: {{count}}',
    totalSize: 'Общий размер: {{size}}',
    fileName: 'Имя файла',
    fileSize: 'Размер файла',
  },
  sidebar: {
    collapse: 'Свернуть меню',
    expand: 'Развернуть меню',
    logout: 'Выйти',
    navigation: 'Основная навигация',
  },
  header: {
    theme: {
      label: 'Тема',
      light: 'Светлая',
      dark: 'Тёмная',
      system: 'Системная',
    },
    myProfile: 'Мой профиль',
    qrCodeLoginDialog: {
      title: 'Вход в Arena Mobile с помощью QR-кода',
      instructions: `1. Откройте приложение **Arena Mobile** на вашем мобильном устройстве
2. Перейдите в меню **Настройки**
3. Выберите **Подключение к серверу**
4. Нажмите **Войти с помощью QR-кода**
5. Отсканируйте QR-код, отображаемый на этом экране`,
      success: 'Вход выполнен успешно!',
      error: 'Ошибка при генерации QR-кода: {{error}}',
    },
  },
  nodeDefsTypes: {
    integer: 'Целое число',
    decimal: 'Десятичное число',
    text: 'Текст',
    date: 'Дата',
    time: 'Время',
    boolean: 'Логическое',
    code: 'Код',
    coordinate: 'Координата',
    geo: 'Геопространственные данные',
    taxon: 'Таксон',
    file: 'Файл',
    entity: 'Сущность',
  },

  // ====== App modules and views
  appModules: {
    home: 'Главная',
    landing: 'Приветствие',
    dashboard: 'Панель управления',
    surveyNew: 'Новый опрос',
    surveys: 'Опросы',
    templateNew: 'Новый шаблон',
    templates: 'Шаблоны',
    usersAccessRequest: 'Запросы на доступ пользователей',
    collectImportReport: 'Отчет об импорте Collect',

    surveyInfo: 'Информация об опросе',
    designer: 'Опрос',
    formDesigner: 'Дизайнер форм',
    surveyHierarchy: 'Иерархия',
    surveyDependencyTree: 'Дерево зависимостей',
    surveyCompare: 'Сравнить / обновить из файла',
    category: 'Категория',
    categories: 'Категории',
    nodeDef: 'Определение узла',
    taxonomy: 'Таксономия',
    taxonomies: 'Таксономии',

    data: 'Данные',
    record: '$t(common.record)',
    records: '$t(common.record_other)',
    recordValidationReport: 'Отчет о проверке записей',
    explorer: 'Проводник',
    map: 'Карта',
    charts: 'Диаграммы',
    export: 'Экспорт данных',
    import: 'Импорт данных',
    validationReport: 'Отчет о проверке',
    formPreview: 'Предварительный просмотр формы',

    users: 'Пользователи',
    user: 'Профиль пользователя',
    userPasswordChange: 'Сменить пароль',
    userInvite: 'Пригласить пользователя',
    userNew: 'Новый пользователь',
    usersSurvey: 'Список пользователей',
    userGroup: 'Группа пользователей',
    userGroup_few: 'Группы пользователей',
    userGroup_many: 'Группы пользователей',
    userGroup_other: 'Группы пользователей',
    userGroupNew: 'Новая группа пользователей',
    usersList: 'Список пользователей (все)',
    user2FADevice: 'Устройство 2FA',
    user2FADevice_few: 'Устройства 2FA',
    user2FADevice_many: 'Устройства 2FA',
    user2FADevice_other: 'Устройства 2FA',
    user2FADeviceDetails: '$t(appModules.user2FADevice)',
    user2FADeviceList: '$t(appModules.user2FADevice_other)',

    analysis: 'Анализ',
    chain: 'Цепочка',
    chain_few: 'Цепочки',
    chain_many: 'Цепочки',
    chain_other: 'Цепочки',
    virtualEntity: 'Виртуальная сущность',
    entities: 'Виртуальные сущности',
    virtualEntity_few: '$t(appModules.entities)',
    virtualEntity_many: '$t(appModules.entities)',
    virtualEntity_other: '$t(appModules.entities)',
    instances: 'Сеансы RStudio',
    message: 'Сообщение',
    message_few: '$t(common.messages)',
    message_many: '$t(common.messages)',
    message_other: '$t(common.messages)',

    systemAdmin: 'Администрирование системы',
    systemDashboard: 'Панель мониторинга',
    systemStatistics: 'Статистика',
    appUsage: 'Использование приложений',
    jobMonitor: 'Монитор заданий',
    systemLogs: 'Системные журналы',
    authProviders: 'Провайдеры входа',
    authProvider: 'Провайдер входа',

    help: 'Помощь',
    about: 'О программе',
    changelog: 'Журнал изменений',
    whatsNew: 'Что нового',
    messageNotifications: 'Уведомления',
    termsOfService: 'Условия использования',
    privacyPolicy: 'Политика конфиденциальности',
    userManual: 'Руководство пользователя',
  },
  surveyDefsLoader: {
    requireSurveyPublish: 'Этот раздел доступен только после публикации опроса',
  },
  surveyDependencyTreeView: {
    dependencyTypesLabel: 'Типы зависимостей',
    dependencyTypes: {
      applicable: 'Применимость',
      defaultValues: 'Значение по умолчанию',
      editable: 'Редактируемый',
      fileName: 'Имя файла',
      itemsFilter: 'Фильтр элементов',
      maxCount: 'Макс. количество',
      minCount: 'Мин. количество',
      parentCode: 'Код родителя',
      validations: 'Проверки',
      visible: 'Видимый',
    },
    selectAtLeastOneDependencyType: 'Выберите хотя бы один тип зависимости',
    noDependenciesToDisplay: 'Нет зависимостей для отображения',
  },
  designerView: {
    formPreview: 'Предварительный просмотр формы',
  },
  recordView: {
    justDeleted: 'Эта запись только что была удалена',
    sessionExpired: 'Сессия записи истекла',
    errorLoadingRecord: 'Ошибка загрузки записи: {{details}}',
    recordEditModalTitle: 'Запись: {{keyValues}}',
    recordNotFound: 'Запись не найдена',
    keyAttributeEditing: {
      lock: 'Заблокировать редактирование ключевого атрибута',
      unlock: 'Разрешить редактирование ключевого атрибута',
    },
    qualifierAttributeEditing: {
      lock: 'Заблокировать редактирование атрибута-квалификатора',
      unlock: 'Разрешить редактирование атрибута-квалификатора',
    },
  },
  dataExplorerView: {
    customAggregateFunction: {
      confirmDelete: 'Удалить эту пользовательскую агрегатную функцию?',
      sqlExpression: 'SQL выражение',
    },
    editRecord: 'Редактировать запись',
  },
  mapView: {
    changeMarkerColor: 'Изменить цвет маркера',
    createRecord: 'Создать новую запись',
    editRecord: 'Редактировать запись',
    elevation: 'Высота (м)',
    location: 'Местоположение',
    locationEditInfo: 'Дважды щелкните на карте или перетащите маркер, чтобы обновить местоположение',
    locationNotValidOrOutOfRange: 'Местоположение недействительно или вне диапазона зоны UTM',
    locationUpdated: 'Местоположение обновлено',
    samplingPointDataLayerName: 'Данные точки выборки - уровень {{level}}',
    samplingPointDataLayerNameLoading: '$t(mapView.samplingPointDataLayerName) (загрузка...)',
    samplingPointItemPopup: {
      title: 'Элемент точки выборки',
      levelCode: 'Код уровня {{level}}',
    },
    selectedPeriod: 'Выбранный период',
  },

  mapWorkspace: {
    scenes: {
      tab: 'Sentinel-2',
      title: 'Снимки Sentinel-2',
      menuSearch: 'Найти свежие снимки Sentinel-2…',
      intro:
        'Sentinel-2 L2A, 10 м. Поиск выполняется в браузере по статическому индексу STAC GeoParquet, а снимки отрисовываются прямо из облачно-оптимизированного GeoTIFF каждого снимка. Без тайлового сервера.',
      area: {
        label: 'Область',
        view: 'Вид карты',
        plot: 'Выбранный участок',
        draw: 'Нарисовать область',
        drawAgain: 'Нарисовать заново',
      },
      period: {
        label: 'Период',
        hint: 'не более 6 месяцев назад',
        months_one: '{{count}} месяц',
        months_few: '{{count}} месяца',
        months_many: '{{count}} месяцев',
        months_other: '{{count}} месяца',
      },
      maxCloud: 'Макс. облачность',
      minCoverage: 'Мин. покрытие',
      percent: '{{value}} %',
      chart: {
        title: 'Безоблачные снимки по месяцам',
        allMonths: 'Все месяцы',
        bar_one: '{{month}}: {{count}} снимок',
        bar_few: '{{month}}: {{count}} снимка',
        bar_many: '{{month}}: {{count}} снимков',
        bar_other: '{{month}}: {{count}} снимка',
      },
      count_one: '{{count}} снимок',
      count_few: '{{count}} снимка',
      count_many: '{{count}} снимков',
      count_other: '{{count}} снимка',
      countInMonth_one: '{{count}} снимок за {{month}}',
      countInMonth_few: '{{count}} снимка за {{month}}',
      countInMonth_many: '{{count}} снимков за {{month}}',
      countInMonth_other: '{{count}} снимка за {{month}}',
      sort: {
        label: 'Сортировка',
        newest: 'Сначала новые',
        leastCloud: 'Меньше облаков',
        mostCoverage: 'Больше покрытие',
      },
      rowDetails: 'Тайл {{tile}} · облачность {{cloud}} · покрытие {{coverage}}',
      unknownValue: '–',
      thumbnailAlt: 'Превью снимка от {{date}}',
      addAsLayer: 'Добавить как слой',
      alreadyOnMap: 'Уже на карте',
      useAsBaseMap: 'Сделать базовой картой',
      loadingScene: 'Загрузка снимка…',
      bands: {
        label: 'Каналы',
        trueColour: 'Естественные цвета (быстро, один файл)',
        falseColourVegetation: 'Псевдоцвета, растительность (B8, B4, B3)',
        swir: 'Коротковолновый инфракрасный (B12, B8A, B4)',
        note: 'Другие комбинации каналов читают по три файла на снимок, поэтому загружаются медленнее.',
      },
      bandsShort: {
        trueColour: 'естественные цвета',
        falseColourVegetation: 'псевдоцвета',
        swir: 'SWIR',
      },
      layerName: 'Sentinel-2 {{date}} · {{tile}} · {{bands}}',
      baseLayerName: '{{name}} (базовая карта)',
      messages: {
        drawing: 'Щёлкните по двум противоположным углам карты, чтобы нарисовать область.',
        noPlot: 'Откройте маркер участка на карте, чтобы искать вокруг него.',
        noDrawnArea: 'Нарисуйте прямоугольник на карте, чтобы искать внутри него.',
        tooLarge: 'Область слишком велика: приблизьте карту, чтобы она охватывала не более {{max}} тайлов Sentinel-2.',
        outside: 'Тайлы Sentinel-2 покрывают только широты от 80° ю. ш. до 84° с. ш.',
        error: 'Не удалось прочитать индекс снимков.',
        retry: 'Повторить',
        searching_one: 'Поиск в {{count}} тайле…',
        searching_few: 'Поиск в {{count}} тайлах…',
        searching_many: 'Поиск в {{count}} тайлах…',
        searching_other: 'Поиск в {{count}} тайлах…',
        empty: 'Нет подходящих снимков. Допустите больше облаков или выберите более длинный период.',
        layerError: 'Не удалось показать снимок.',
      },
    },
    wms: {
      menuItem: 'Добавить сервис WMS / WMTS…',
      title: 'Добавить сервис WMS / WMTS',
      serviceUrl: 'URL сервиса',
      serviceUrlPlaceholder: 'https://example.org/geoserver/wms',
      loadLayers: 'Загрузить слои',
      loading: 'Загрузка…',
      urlHint: 'URL GetCapabilities сервиса WMS или WMTS либо шаблон тайлов XYZ с {z}/{x}/{y}',
      insecureUrlHint: 'Этот сервис использует http: браузер может заблокировать его тайлы на этой странице https',
      layersCount: 'Слоёв: {{count}}',
      layersCount_one: 'Слоёв: {{count}}',
      layersCount_few: 'Слоёв: {{count}}',
      layersCount_many: 'Слоёв: {{count}}',
      layersCount_other: 'Слоёв: {{count}}',
      webMercatorSupported: 'Web Mercator поддерживается',
      webMercatorMissing: 'Нет слоёв в Web Mercator',
      truncated: 'показаны только первые {{max}} слоёв',
      xyzSummary: 'Шаблон тайлов XYZ · capabilities не нужны',
      layersToAdd: 'Добавляемые слои',
      layerNotWebMercator: 'Недоступен в Web Mercator',
      addAs: 'Добавить как',
      addAsOverlay: 'Накладываемый слой',
      addAsOverlayDescription: 'Показывается поверх базовой карты, на вкладке «Слои»',
      addAsBaseMap: 'Базовая карта',
      addAsBaseMapDescription: 'Заменяет базовую карту, в меню «Базовая карта»',
      displayName: 'Отображаемое название',
      displayNameMultiple: 'Каждый слой сохраняет своё название',
      imageFormat: 'Формат изображения',
      formatPng: 'PNG (прозрачный)',
      formatJpeg: 'JPEG (меньший размер)',
      opacity: 'Непрозрачность',
      attribution: 'Атрибуция',
      whoSeesIt: 'Кто видит',
      scopeSurvey: 'Все участники этого опроса',
      scopeUser: 'Только я',
      submitOverlays: 'Добавить накладываемые слои: {{count}}',
      submitOverlays_one: 'Добавить накладываемые слои: {{count}}',
      submitOverlays_few: 'Добавить накладываемые слои: {{count}}',
      submitOverlays_many: 'Добавить накладываемые слои: {{count}}',
      submitOverlays_other: 'Добавить накладываемые слои: {{count}}',
      submitBaseMaps: 'Добавить базовые карты: {{count}}',
      submitBaseMaps_one: 'Добавить базовые карты: {{count}}',
      submitBaseMaps_few: 'Добавить базовые карты: {{count}}',
      submitBaseMaps_many: 'Добавить базовые карты: {{count}}',
      submitBaseMaps_other: 'Добавить базовые карты: {{count}}',
      removeSelectedBaseMap: 'Удалить выбранную пользовательскую базовую карту',
      hiddenForSession:
        'Слой скрыт до повторного открытия карты: удалять общие слои могут только те, кто может редактировать опрос',
      errors: {
        fetchLayersFailed: 'Не удалось загрузить пользовательские слои карты',
        loadFailed: 'Не удалось загрузить слои этого сервиса',
        saveFailed: 'Не удалось сохранить слои',
        removeFailed: 'Не удалось удалить слой',
      },
    },
    toolbarLabel: 'Инструменты карты',
    menus: {
      baseMap: 'Базовая карта',
      addData: 'Добавить данные',
      display: 'Отображение',
      imagery: 'Снимки',
      tools: 'Инструменты',
    },
    addData: {
      uploadFile: 'Загрузить KML, KMZ или Shapefile…',
    },
    display: {
      showLocationMarkers: 'Маркеры местоположения',
      showMarkersLabels: 'Подписи маркеров',
      showUtmGrid: 'Сетка UTM',
      imageInterpretation: 'Дешифрирование снимков',
      showSamplingPolygon: 'Полигон выборки',
      showControlPoints: 'Контрольные точки',
      showPlotReferencePoint: 'Точка привязки участка',
    },
    tools: {
      measureDistance: 'Измерить расстояние',
    },
    quick: {
      zoomToData: 'Приблизить к данным',
      fullScreen: 'Полноэкранный режим',
      exitFullScreen: 'Выйти из полноэкранного режима',
      noDataToZoom: 'На карте нет данных для приближения',
    },
    search: {
      label: 'Поиск по карте',
      placeholderFull: 'Ключ записи или координаты',
      placeholderCompact: 'Координаты',
      goTo: 'Перейти к {{coordinates}}',
      invalidCoordinates: 'Координаты вне допустимого диапазона',
      noMatch: 'Нет подходящих записей или координат',
      coordinatesHint: 'Введите координаты, например 41.9, 12.5',
    },
    rail: {
      label: 'Панели карты',
      close: 'Свернуть панель',
      resize: 'Изменить размер панели',
      tabs: {
        layers: 'Слои',
        records: 'Записи',
        legend: 'Легенда',
      },
      titles: {
        records: 'Записи на карте',
      },
      recordsEmpty: 'Покажите слой данных опроса, чтобы увидеть его записи',
    },
    layers: {
      noSurveyData: 'В этом опросе нет данных для показа на карте',
      groups: {
        custom: 'Пользовательские (WMS / WMTS)',
        scenes: 'Сцены Sentinel-2',
        uploaded: 'Загруженные файлы',
      },
      opacity: 'Непрозрачность: {{name}}',
      remove: 'Удалить {{name}}',
    },
    legend: {
      marker: 'Местоположение записи',
      cluster: 'Группа близких записей',
      samplingPolygon: 'Полигон выборки',
      utmGrid: 'Сетка UTM',
      addedLayers: 'Добавленные слои',
    },
    status: {
      changeNotation: 'Нажмите, чтобы сменить формат',
      notations: {
        latLon: 'Шир., Долг.',
        dms: 'ГМС',
        utm: 'UTM',
      },
      zoom: 'Зум',
      scale: 'Масштаб',
      recordsInView_one: '{{count}} запись в области просмотра',
      recordsInView_few: '{{count}} записи в области просмотра',
      recordsInView_many: '{{count}} записей в области просмотра',
      recordsInView_other: '{{count}} записи в области просмотра',
    },
    upload: {
      unsupported: 'Неподдерживаемый файл: выберите файл KML, KMZ, Shapefile в zip-архиве или GeoJSON',
      tooLarge: 'Файл слишком большой: не более {{maxSize}} МБ',
      error: 'Не удалось прочитать файл: {{details}}',
    },
    measure: {
      measureArea: 'Измерить площадь',
      barLabel: 'Измерение',
      modes: {
        distance: 'Расстояние',
        area: 'Площадь',
      },
      hint: 'Щёлкните, чтобы добавить точки, дважды щёлкните, чтобы завершить',
      units: 'Единицы',
      unitOptions: {
        auto: 'Автоматически',
        m: 'Метры (м)',
        km: 'Километры (км)',
        m2: 'Квадратные метры (м²)',
        ha: 'Гектары (га)',
        km2: 'Квадратные километры (км²)',
      },
      unitSymbols: {
        m: 'м',
        km: 'км',
        m2: 'м²',
        ha: 'га',
        km2: 'км²',
      },
      perimeter: 'Периметр {{value}}',
      done: 'Готово',
    },
    screenshot: {
      quickButton: 'Снимок экрана',
      title: 'Снимок карты',
      capture: 'Область',
      captureView: 'Текущий вид',
      capturePlot: 'По участку',
      include: 'Включить',
      includeData: 'Маркеры и измерения',
      includeScale: 'Масштабная линейка и стрелка севера',
      includeStamp: 'Участок, дата, координаты, базовая карта',
      saveTo: 'Сохранить в',
      targetRecord: 'Прикрепить к записи участка',
      targetRecordHint: 'Сохраняется в атрибуте-изображении',
      targetFile: 'Только скачать',
      targetFileHint: 'PNG-файл на этом компьютере',
      plot: 'Запись участка',
      attribute: 'Атрибут-изображение',
      fileName: 'Имя файла',
      mobileNote:
        'Показаны только атрибуты-изображения участка. Полевые группы увидят это изображение в Arena Mobile после загрузки записи на устройство.',
      noPlots:
        'В области просмотра карты нет участков. Чтобы прикрепить изображение к записи участка, включите слой местоположений на вкладке «Слои» и переместите карту к участку.',
      noImageAttributes:
        'У этого участка нет редактируемых атрибутов-изображений, допускающих снимки экрана (включите «Разрешить сохранение снимка экрана в режиме карты» в конструкторе форм).',
      previewLoading: 'Подготовка предпросмотра…',
      previewAlt: 'Предпросмотр снимка карты',
      alsoDownload: 'Также скачать',
      downloadPng: 'Скачать PNG',
      saving: 'Сохранение…',
      replace: 'Заменить',
      keep: 'Оставить текущее изображение',
      confirmReplace: 'В этом атрибуте уже есть изображение «{{fileName}}». Заменить его снимком?',
      saved: 'Снимок сохранён в {{plot}} › {{attribute}}. Полевые группы получат его при следующей загрузке записей.',
      savedPending: 'Снимок отправлен в {{plot}}. Запись ещё обновляется: проверьте её чуть позже.',
      notices: {
        mapHidden: 'Карта скрыта на этом экране. Закройте боковую панель или расширьте окно и повторите попытку.',
        tilesMissing: 'Пропущено фрагментов карты (их сервер этого не разрешает или они не загрузились): {{count}}',
        equalEarth:
          'Базовую карту Equal Earth нельзя сохранить снимком. Выберите другую базовую карту в меню «Базовая карта».',
      },
      errors: {
        captureFailed: 'Не удалось сделать снимок карты: {{details}}',
        cannotEditRecord: 'Вы не можете редактировать эту запись (или опрос не опубликован).',
        fileTooLarge: 'Размер изображения {{size}} МБ, больше допустимых для этого атрибута {{limit}} МБ.',
        quotaExceeded: 'В этом опросе недостаточно свободного места для файлов.',
        plotNotFound: 'Участок не найден в записи. Возможно, он был удалён.',
        saveFailed: 'Снимок не сохранён: {{details}}',
        fileNameRequired: 'Введите имя файла.',
        rowNotConfirmed:
          'Новая строка для изображения не была подтверждена вовремя, поэтому снимок не сохранён. Проверьте запись, прежде чем повторить попытку.',
        notApplicable: 'Нельзя добавить изображение: атрибут не применим в этом участке.',
        clearsOtherValues:
          'Снимок не сохранён: его добавление очистит значения других полей записи. Добавьте его через редактор записей.',
      },
    },
  },

  samplingPolygonOptions: {
    circle: 'Круг',
    controlPointOffsetEast: 'Смещение опорной точки на восток (м)',
    controlPointOffsetNorth: 'Смещение опорной точки на север (м)',
    lengthLatitude: 'Длина широты (м)',
    lengthLongitude: 'Длина долготы (м)',
    numberOfControlPoints: 'Количество контрольных точек',
    numberOfPointsEast: 'Количество контрольных точек на восток',
    numberOfPointsNorth: 'Количество контрольных точек на север',
    offsetEast: 'Смещение на восток (м)',
    offsetNorth: 'Смещение на север (м)',
    radius: 'Радиус (м)',
    rectangle: 'Прямоугольник',
    samplingPolygon: 'Полигон выборки',
    shape: 'Форма',
  },

  surveysView: {
    chains: 'Цепочки',
    confirmUpdateSurveyOwner: `Изменить владельца опроса "{{surveyName}}" на "{{ownerName}}"?`,
    cycles: 'Циклы',
    datePublished: 'Дата публикации',
    editUserExtraProps: 'Редактировать дополнительные свойства пользователя',
    editUserExtraPropsForSurvey: 'Редактировать дополнительные свойства пользователя для опроса "{{surveyName}}"',
    filter: 'Фильтр',
    filterPlaceholder: 'Фильтровать по имени, метке или владельцу',
    languages: 'Языки',
    nodes: 'Узлы',
    noSurveysMatchingFilter: 'Нет опросов, соответствующих указанному фильтру',
    onlyOwn: 'Только собственные опросы',
    records: 'Записи',
    recordsCreatedWithMoreApps: 'Записи, созданные с использованием нескольких приложений:',
    status: {
      published: 'Опубликован',
      draft: 'Черновик',
      'published-draft': 'Опубликован/Черновик',
    },
  },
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
  userPasswordChangeView: {
    changingPasswordForUser: 'Смена пароля для пользователя: {{user}}',
    oldPassword: 'Старый пароль',
    newPassword: 'Новый пароль',
    confirmPassword: 'Подтвердите новый пароль',
    changePassword: 'Сменить пароль',
    passwordChangedSuccessfully: 'Пароль успешно изменен!',
    notAuthorizedToChangePasswordOfAnotherUser: 'У вас нет прав на изменение пароля другого пользователя',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Пригласить пользователя {{email}} в качестве системного администратора?',
    confirmInviteSystemAdmin_few: 'Пригласить пользователей {{email}} в качестве системных администраторов?',
    confirmInviteSystemAdmin_many: 'Пригласить пользователей {{email}} в качестве системных администраторов?',
    confirmInviteSystemAdmin_other: 'Пригласить пользователей {{email}} в качестве системных администраторов?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(userInviteView.skippedEmailsNotice)`,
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
        $t(userInviteView.groupPermissions.dataAnalyst)`,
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
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Опросы:
          <ul>
            <li>редактировать собственные опросы</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Данные:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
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
            $t(userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(userInviteView.groupPermissions.dataEditorData)
        <li>доступ к инструментам проверки данных</li>
        <li>отправлять записи на фазу "Анализ"</li>`,
      dataEditor: `
        <li>Данные:
          <ul>$t(userInviteView.groupPermissions.dataEditorData)</ul>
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
  chainView: {
    baseUnit: {
      confirmDelete: 'При удалении базовой единицы вы снимите все отметки "переменная на основе площади". Продолжить?',
    },
    downloadSummaryJSON: 'Скачать сводку (JSON)',
    mauFile: {
      upload: 'Загрузить MAU.zip',
      download: 'Скачать MAU.zip',
      delete: 'Удалить MAU.zip',
      confirmCycleAssociation: 'Файл MAU.zip будет связан с текущим циклом ({{cycle}}). Продолжить?',
      confirmReplace: 'Файл MAU.zip уже загружен для этой цепочки. Заменить его?',
      confirmDelete: 'Удалить файл MAU.zip, загруженный для этой цепочки?',
      uploadComplete: 'Файл MAU.zip успешно загружен',
      deleteComplete: 'Файл MAU.zip удалён',
      invalidFileExtension: 'Пожалуйста, выберите файл .zip',
    },
    phase1Category: 'Категория 1-й фазы',
    phase1CategoryInfo: 'Выберите категорию, содержащую выборки 1-й фазы.',
    phase2JoinEntity: {
      label: 'Объект соединения (2-я фаза)',
      info: 'Объект, используемый для соединения базовой единицы с категорией 1-й фазы: сама базовая единица или одна из её родительских сущностей.',
    },
    phase2AsSamplingPointData: {
      label: 'Соединять с использованием связи Sampling Point Data',
      info: 'Ключ(и) объекта 2-й фазы считываются из таблицы Sampling Point Data, той же таблицы, что используется для 1-й фазы.',
    },
    phase1JoinAttribute: {
      label: 'Атрибут соединения (1-я фаза)',
      info: 'Выберите столбец таблицы $t(chainView.phase1Category) (дополнительное свойство или "code"), используемый для соединения с объектом соединения 2-й фазы.',
    },
    phase2JoinAttribute: {
      label: 'Атрибут соединения (2-я фаза)',
      info: 'Выберите атрибут (объекта 2-й фазы) для соединения с таблицей 1-й фазы; его значение сопоставляется с предыдущим атрибутом соединения 1-й фазы.',
    },
    formLabel: 'Метка цепочки обработки',
    formName: 'Название цепочки обработки',
    nameDuplicateNotSaved:
      'Название "{{name}}" уже используется другой цепочкой обработки, поэтому оно не сохранено: измените его, прежде чем покинуть редактор.',
    createChain: {
      dialogTitle: 'Новая цепочка обработки',
    },
    basic: 'Основное',
    records: 'Записи',
    recordsInStepCount: '{{step}}: {{recordsCount}}',
    submitOnlyAnalysisStepDataIntoR: 'Отправить только данные этапа анализа в RStudio',
    submitOnlySelectedRecordsIntoR: 'Отправить только выбранные записи в RStudio',
    includeEntitiesWithoutData: 'Включить сущности без данных',
    cannotStartRStudio: {
      common: 'Невозможно запустить RStudio',
      noRecords: '$t(chainView.cannotStartRStudio.common): нет записей для отправки',
      surveyNotPublished: '$t(chainView.cannotStartRStudio.common): сначала опубликуйте опрос',
    },
    nonResponseBiasCorrection: 'Коррекция смещения из-за неответной реакции',
    nonResponseBiasCorrectionInfo: `Чтобы реализовать метод корректировки по весовым классам, добавьте 'design_psu' и 'design_ssu' в таблицу категорий страты как дополнительные числовые свойства.`,
    pValue: 'P-значение',
    resultsBackFromRStudio: 'Результаты получены из RStudio',
    resultsBackFromRStudioInfo: `Включите эту опцию, если атрибуты результатов, вычисленные в RStudio, должны быть импортированы обратно на сервер Arena.
Этот процесс может быть медленным.`,
    samplingDesign: 'Дизайн выборки',
    samplingDesignDetails: 'Детали дизайна выборки',
    samplingStrategyLabel: 'Стратегия выборки',
    samplingStrategy: {
      simpleRandom: 'Простая случайная выборка',
      systematic: 'Систематическая выборка',
      stratifiedRandom: 'Стратифицированная случайная выборка',
      stratifiedSystematic: 'Стратифицированная систематическая выборка',
      twoPhase: 'Двухфазная выборка',
    },
    statisticalAnalysis: {
      header: 'Статистический анализ',
      entityToReport: 'Сущность для отчета',
      entityWithoutData: 'Сущность {{name}} не содержит данных',
      filter: 'Фильтр (R-скрипт)',
      reportingMethod: 'Метод отчетности',
      reportingMethods: {
        dimensionsCombined: 'Комбинация измерений',
        dimensionsSeparate: 'Измерения отдельно',
      },
      reportingArea: 'Общая площадь отчетности (га) (Необязательно)',
      reportingAreaInfo: `При стратифицированной выборке укажите площади страт в таблице категорий атрибута страты (название столбца 'area')`,
    },
    stratumAttribute: 'Атрибут страты',
    stratumAttributeInfo: 'Выберите переменную, используемую для стратификации выборки.',
    stratumAttribute2ndPhaseInfo: `Выберите переменную, используемую для подразделения выборки 1-й фазы на страты перед формированием окончательной детальной подвыборки. Показываются только те атрибуты, имя которых также присутствует как столбец категории 1-й фазы.`,
    postStratificationAttribute: 'Атрибут послестратификации',
    areaWeightingMethod: 'Метод взвешивания по площади',
    clusteringEntity: 'Сущность кластеризации',
    clusteringEntityInfo: `Сущность, определяющая первичные единицы выборки. Примечание: используется исключительно для кластерного анализа в рамках пакета R survey.`,
    clusteringOnlyVariances: 'Кластеризация только для дисперсий',
    errorNoLabel: 'Цепочка должна иметь допустимую метку',
    dateExecuted: 'Дата выполнения',
    deleteChain: 'Удалить цепочку',
    deleteConfirm: `Удалить эту цепочку обработки?
    
$t(common.cantUndoWarning)`,
    deleteComplete: 'Цепочка обработки удалена',
    cloneFromAnotherSurvey: 'Клонировать из другого опроса',
    cloneFromAnotherSurveyDialog: {
      title: 'Клонировать цепочку из другого опроса',
      sourceSurvey: 'Исходный опрос',
      sourceChain: 'Исходная цепочка',
      entityCheck: 'Совместимость сущностей',
      entityMissing: 'отсутствует в целевом опросе',
      skipMissingEntities: 'Пропустить атрибуты анализа для сущностей, отсутствующих в целевом опросе',
      noAnalysisAttributes: 'Эта цепочка не имеет атрибутов анализа',
      cloneComplete: 'Цепочка успешно клонирована',
      missingEntities: 'Невозможно клонировать: следующие сущности не существуют в целевом опросе: {{entities}}',
    },
    cannotSelectNodeDefNotBelongingToCycles: `Определение узла "{{label}}" не может быть выбрано, поскольку оно не принадлежит всем циклам цепочки обработки`,
    cannotSelectCycle: 'Этот цикл не может быть выбран, так как некоторые определения узлов не принадлежат этому циклу',
    copyRStudioCode: `#### Вы собираетесь открыть RStudio Server ####

##### Нажмите кнопку ОК, и эти команды будут скопированы в буфер обмена. #####

###### RStudio Server будет запущен; как только консоль RStudio станет активной, вставьте и запустите следующие строки для импорта кода цепочки: ######

{{rStudioCode}}
`,
    copyRStudioCodeLocal: `#### Цепочка обработки в RStudio ####

###### Нажмите кнопку ОК, и эти команды будут скопированы в буфер обмена. ######

###### Запустите RStudio на вашей машине (у вас должен быть установлен пакет 'rstudioapi'). ######

###### Как только консоль RStudio станет активной, вставьте и запустите следующие строки для импорта кода цепочки: ######


{{rStudioCode}}

`,
    entities: {
      new: 'Виртуальная сущность',
    },
    reportingDataCategory: 'Имя категории таблицы отчетных данных',
    reportingDataAttribute: 'Атрибут для {{level}}',
    reportingDataTableAndJoinsWithAttributes: 'Таблица отчетных данных и соединения с атрибутами',
    showSamplingAttributes: 'Показать атрибуты выборки',
  },
  instancesView: {
    title: '$t(appModules.instances)',
    terminate: 'Завершить',
    noSessionRunning: 'Нет запущенных сеансов RStudio.',
    noSessionRunningHint: 'Запустите сеанс из цепочки обработки с помощью кнопки RStudio.',
  },
  chain: {
    quantitative: 'Количественный',
    categorical: 'Категориальный',
    addQuantitative: 'Добавить количественный атрибут',
    addCategorical: 'Добавить категориальный атрибут',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts:
      'сущность и все связанные результирующие переменные будут исключены из скриптов RStudio',
    entityWithoutData: 'Сущность {{name}} не содержит данных; $t(chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle: 'Сущность {{name}} недоступна в текущем цикле; $t(chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Недействительный или просроченный токен',
    },
  },
  itemsTable: {
    unused: 'Неиспользуемые',
    noItemsAdded: 'Нет добавленных элементов',
    selectedItemsCount: '{{count}} элемент выбран',
    selectedItemsCount_few: '{{count}} элемента выбрано',
    selectedItemsCount_many: '{{count}} элементов выбрано',
    selectedItemsCount_other: '{{count}} элемента выбрано',
  },
  expression: {
    areaOfInterestNotFound:
      'Область интереса «{{name}}» не найдена: задайте её в разделе «Информация об обследовании» → «Карта»',
    functionHasTooFewArguments: 'Функция {{fnName}} требует как минимум {{minArity}} аргументов (получено {{numArgs}})',
    functionHasTooManyArguments: 'Функция {{fnName}} принимает не более {{maxArity}} аргументов (получено {{numArgs}})',
    identifierNotFound: 'Атрибут или сущность "{{name}}" не найдены',
    invalid: 'Неверное выражение: {{details}}',
    invalidAttributeValuePropertyName: 'Неверное имя свойства значения атрибута: {{attributeName}}.{{propName}}',
    invalidCategoryExtraProp: 'Неверное имя дополнительного свойства категории: {{propName}}',
    invalidCategotyName: 'Неверное имя категории: {{name}}',
    invalidTaxonomyExtraProp: 'Неверное имя дополнительного свойства таксономии: {{propName}}',
    invalidTaxonomyName: 'Неверное имя таксономии: {{name}}',
    invalidTaxonVernacularNameLanguageCode: 'Неверный код языка местного названия таксона: {{vernacularLangCode}}',
    missingFunctionParameters: 'Отсутствуют параметры функции',
    notSupported:
      'Выражение не поддерживается: проверьте его синтаксис (например, отсутствует оператор между двумя значениями)',
    undefinedFunction: 'Неопределенная функция: {{name}}',
  },

  // ====== Help views
  helpView: {
    about: {
      text: `
О программе
========

$t(common.appNameFull)
--------
 
 * Разработано: $t(links.openforis)
 * Версия: {{version}}
 * Веб-сайт: $t(links.openforisArenaWebsite)
 * Видеоуроки Arena в Академии онлайн-обучения ФАО: $t(links.arenaVideoTutorialsInFaoElearningAcademy)
 * Видеоуроки Arena на YouTube: $t(links.arenaVideoTutorialsInYouTube)
 * Форум поддержки: $t(links.supportForum)
 * Arena на GitHub: $t(links.arenaInGitHub)
 * Скрипты Arena R на GitHub: $t(links.arenaRScriptsInGitHub)
`,
    },
    changelog: {
      title: '$t(appModules.changelog)',
    },
  },

  // ====== Survey views
  languagesEditor: {
    languages: 'Язык(и)',
  },
  importTemplate: {
    download: 'Скачать',
    fileFormat: 'Формат файла',
    fileFormatInfo: 'Формат таблицы шаблона: CSV (текстовый файл, значения через запятую) или Excel (.xlsx).',
    fileFormats: {
      csv: 'CSV',
      xlsx: 'Excel',
    },
    templateType: 'Шаблон',
    withImages: 'Включить изображения',
    withImagesInfo:
      'Скачивает ZIP-файл с таблицей и папкой изображений: в таблице есть столбцы изображений (имя файла, тип изображения, подпись и автор), с примерами изображений.',
  },
  taxonomy: {
    header: 'Таксономия',
    createTaxonomy: {
      dialogTitle: 'Новая таксономия',
    },
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'таксономия'})`,
    confirmDelete: 'Удалить таксономию {{taxonomyName}}?\n$t(common.cantUndoWarning)',
    cloneFromAnotherSurvey: {
      title: 'Клонировать таксономию из другого опроса',
      sourceSurvey: 'Исходный опрос',
      sourceTaxonomy: 'Исходная таксономия',
      loadingSurveys: 'Загрузка опросов...',
      noSurveysAvailable: 'Нет доступных опросов',
      selectSurveyFirst: 'Сначала выберите опрос',
      loadingTaxonomies: 'Загрузка таксономий...',
      noTaxonomiesAvailable: 'В выбранном опросе нет доступных таксономий',
    },
    edit: {
      nameDuplicateNotSaved:
        'Имя "{{name}}" уже используется другой таксономией, поэтому оно не сохранено: измените его, прежде чем выйти из редактора.',
      taxonomyListName: 'Название списка таксономии',
      taxaNotImported: 'Таксоны не импортированы',
      family: 'Семейство',
      genus: 'Род',
      scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
      synonym: 'Синоним / Латинское название',
      importMissingPublishedTaxa:
        '{{count}} опубликованный таксон/таксона не найден(ы) в импортируемом файле: оставлен(ы) без изменений, после импортированных. Коды: {{codes}}',
      importMissingPublishedTaxaTruncated: '$t(taxonomy.edit.importMissingPublishedTaxa) (ещё {{extra}})',
      addTaxon: 'Добавить таксон',
      deleteTaxonConfirm: 'Удалить таксон {{code}} - {{scientificName}}?\n$t(common.cantUndoWarning)',
      filterTaxa: 'Фильтр',
      filterTaxaInfo:
        'Показывает только таксоны, у которых код, семейство, род, научное или местное название содержит введённый текст (без учёта регистра). Пока таксоны отфильтрованы, их нельзя перемещать вверх или вниз: используйте Позицию в форме таксона.',
      noTaxaMatchingFilter: 'Нет таксонов, соответствующих фильтру',
      importTemplate: {
        templateTypeInfo:
          'Специальный: столбцы этой таксономии (её языки местных названий и дополнительные свойства). Общий: примерные столбцы (синоним, несколько языков местных названий и дополнительные свойства) для адаптации к любой таксономии.',
        templateTypes: {
          generic: 'Общий',
          specific: 'Для этой таксономии',
        },
      },
      sortTaxa: 'Сортировать',
      sortTaxaBy: {
        code: 'По коду',
        scientificName: 'По научному названию',
      },
      sortTaxaConfirm: {
        code: 'Отсортировать все таксоны по коду? Предопределённые таксоны (Неизвестный, Не в списке) останутся в конце.',
        scientificName:
          'Отсортировать все таксоны по научному названию? Предопределённые таксоны (Неизвестный, Не в списке) останутся в конце.',
      },
      vernacularLanguages: {
        confirmDeleteWithNames:
          'Удалить язык {{language}}? Местные названия на этом языке будут удалены ({{count}}).\n$t(common.cantUndoWarning)',
        confirmDelete: 'Удалить язык {{language}}?',
        empty: 'Нет языков',
        info: 'Языки местных названий таксонов. Язык, используемый опубликованными местными названиями, нельзя удалить; неопубликованные названия удаляются вместе с ним.',
        title: 'Языки местных названий',
      },
      taxonEditor: {
        addVernacularName: 'Добавить название',
        deleteVernacularName: 'Удалить название',
        vernacularNamePublished: 'Опубликованное название: его можно переименовать, но нельзя удалить',
        codePublished: 'Код опубликованного таксона нельзя изменить',
        position: 'Позиция',
        title: 'Таксон',
        titleNew: 'Новый таксон',
        vernacularNames: 'Местные названия',
      },
    },
    taxaCount: 'Количество таксонов',
    vernacularNameLabel: 'Метка местного названия',
  },
  categoryList: {
    batchImport: 'Пакетный импорт категорий (из ZIP)',
    batchImportCompleteSuccessfully: `{{importedCategories}} категорий успешно импортировано!
{{insertedCategories}} новых
{{updatedCategories}} обновленных`,
    cloneFromAnotherSurvey: {
      title: 'Клонировать категорию из другого опроса',
      sourceSurvey: 'Исходный опрос',
      sourceCategory: 'Исходная категория',
      loadingSurveys: 'Загрузка опросов...',
      noSurveysAvailable: 'Нет доступных опросов',
      selectSurveyFirst: 'Сначала выберите опрос',
      loadingCategories: 'Загрузка категорий...',
      noCategoriesAvailable: 'В выбранном опросе нет доступных категорий',
    },
    itemsCount: 'Количество элементов',
    structure: 'Структура',
    types: {
      flat: 'Плоская',
      hierarchical: 'Иерархическая',
      reportingData: 'Отчетные данные',
      geoPackage: 'GeoPackage',
      samplingPointData: 'Данные точек выборки',
    },
  },
  itemImages: {
    title: 'Изображения',
    add: 'Добавить изображение',
    addHint:
      'Нажмите, перетащите или вставьте изображение (JPEG, PNG или WebP). Перед загрузкой оно автоматически уменьшается.',
    caption: 'Подпись',
    credit: 'Автор',
    creditPlaceholder: 'Фотограф, лицензия...',
    delete: 'Удалить изображение',
    deleteConfirm: 'Удалить это изображение?',
    download: 'Скачать изображение',
    enlarge: 'Нажмите, чтобы увеличить',
    errors: {
      formatNotSupported:
        'Формат не поддерживается: используйте JPEG, PNG или WebP (фото HEIC нужно сначала преобразовать)',
      maxCountReached: 'Достигнуто максимальное число изображений ({{maxCount}})',
      originalTooBig: 'Файл слишком большой ({{size}}): максимум {{maxSize}}',
      readError: 'Не удалось прочитать изображение',
    },
    maxCount: 'Макс. изображений на элемент',
    pictureType: 'Тип изображения',
    pictureTypes: {
      wholePlant: 'Дерево / растение целиком',
      leaf: 'Лист',
      bark: 'Кора',
      flower: 'Цветок',
      fruit: 'Плод',
      seed: 'Семя',
      general: 'Общий вид',
      detail: 'Деталь',
      other: 'Другое',
    },
    quality: 'Качество изображений',
    qualities: {
      standard: 'Стандартное (1280 px, ~200 КБ)',
      compact: 'Компактное (800 px, ~80 КБ)',
    },
    settingsTitle: 'Изображения элементов',
    uploading: 'Загрузка изображения...',
    viewerTitle: 'Изображения: {{item}}',
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        'Специальный: столбцы этой категории (её уровни, языки обследования и дополнительные свойства). Общий: примерные столбцы (три уровня и несколько дополнительных свойств) для адаптации к любой категории. Данные точек выборки: примерные столбцы данных точек выборки (три уровня и координаты местоположения), без изображений.',
      templateTypes: {
        generic: 'Общий',
        samplingPointData: 'Данные точек выборки',
        specific: 'Для этой категории',
      },
    },
    header: 'Категория',
    nameDuplicateNotSaved:
      'Имя "{{name}}" уже используется другой категорией, поэтому оно не сохранено: измените его, прежде чем выйти из редактора.',
    addLevel: 'Добавить уровень',
    categoryName: 'Название категории',
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'категория'})`,
    cantBeDeletedLevel: `$t(common.cantBeDeletedUsedItem, {'item': 'уровень категории'})`,
    confirmDelete: 'Удалить категорию {{categoryName}}?\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'Категория **пуста** и будет удалена. Продолжить?',
    confirmDeleteLevel: `Удалить уровень категории "{{levelName}}" со всеми элементами?\n$t(common.cantUndoWarning)`,
    confirmDeleteItem: `Удалить элемент?

$t(common.cantUndoWarning)`,
    confirmDeleteItemWithChildren: `Удалить элемент со всеми дочерними элементами?

$t(common.cantUndoWarning)`,
    convertToReportingDataCategory: {
      buttonLabel: 'Преобразовать в отчетные данные',
      confirmMessage: `Преобразовать эту категорию в категорию отчетных данных?

Уровни будут переименованы в level_1, level_2... level_N, и к элементам будет добавлено дополнительное свойство 'area'.`,
    },
    convertToSimpleCategory: {
      confirmMessage: `Преобразовать эту категорию отчетных данных в простую категорию?`,
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: 'Преобразовать в данные точек выборки',
      confirmMessage: `Преобразовать эту категорию в категорию данных точек выборки?

Категория будет переименована в '${samplingPointDataCategoryName}', и к элементам будет добавлено дополнительное свойство '${locationItemExtraDefName}'.`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'Преобразовать в категорию GeoPackage',
      confirmMessage: `Преобразовать эту категорию в категорию GeoPackage?

К элементам будет добавлено дополнительное свойство '${locationItemExtraDefName}'.`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: 'Преобразовать в простую категорию',
      confirmMessage: `Преобразовать эту категорию GeoPackage в простую категорию?

Дополнительное свойство '${locationItemExtraDefName}' будет разблокировано — его можно будет переименовать, изменить его тип или удалить, как любое другое дополнительное свойство. Данные при этом не пострадают.`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: 'Преобразовать в простую категорию',
      confirmMessage: `Преобразовать эту категорию данных точек выборки в простую категорию?

Имя категории будет очищено (вам нужно будет присвоить ей новое имя), а дополнительное свойство '${locationItemExtraDefName}' будет разблокировано — его можно будет переименовать, изменить его тип или удалить, как любое другое дополнительное свойство. Данные при этом не пострадают.`,
    },
    geoPackageCategory: 'Эта категория имеет геопространственные возможности',
    geoPackageCategoryInfo: `У этой категории есть дополнительное свойство '${locationItemExtraDefName}', которое позволяет экспортировать её в виде файла GeoPackage.`,
    samplingPointDataCategoryType: 'Это категория данных точек выборки',
    samplingPointDataCategoryTypeInfo: `Это предопределенная категория для данных точек выборки. У неё есть дополнительное свойство '${locationItemExtraDefName}', которое позволяет экспортировать её в виде файла GeoPackage.`,
    samplingPointDataCategoryLocationMissing: `Дополнительное свойство '${locationItemExtraDefName}' отсутствует`,
    createCategory: {
      dialogTitle: 'Новая категория',
      menuLabel: 'Добавить категорию',
      simple: 'Простая категория',
      otherTypes: 'Другие типы категорий',
    },
    createSamplingPointDataCategory: {
      buttonLabel: 'Категория данных точек выборки',
      description:
        'Предопределенная категория для данных точек выборки, включающая поле местоположения для каждого элемента.',
      message: `Создать новую категорию данных точек выборки?

К элементам будет добавлено дополнительное свойство '${locationItemExtraDefName}'.`,
    },
    createGeoPackageCategory: {
      buttonLabel: 'Категория с геопространственными возможностями',
      description:
        'Добавляет элементам поле местоположения, чтобы категорию можно было экспортировать в виде файла GeoPackage.',
      message: `Создать новую категорию с геопространственными возможностями?

К элементам будет добавлено дополнительное свойство '${locationItemExtraDefName}'.`,
    },
    deleteItem: 'Удалить элемент',
    level: {
      title: 'Уровень {{levelPosition}}',
      noItemsDefined: 'Не определены элементы',
      selectItemFromPreviousLevel: 'Выберите элемент с предыдущего уровня',
    },

    importSummary: {
      columnTypeImage: 'Изображение {{index}}',
      imagesInfo:
        'В ZIP-файле найдено файлов изображений: {{count}}. Изображения элементов будут заменены изображениями из файла (у элементов с пустыми столбцами изображений не будет изображений).',
      imagesInfoNoColumns: 'В ZIP-файле нет столбцов изображений: изображения элементов будут сохранены.',
      columns: 'Столбец',
      columnTypeSummary: 'Уровень {{level}} $t(categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: 'Описание ({{language}})',
      columnTypeLabel: 'Метка ({{language}})',
      columnType: {
        code: 'код',
        description: 'описание',
        label: 'метка',
        extra: '$t(extraProp.label)',
      },
      dataType: 'Тип данных',
      title: 'Сводка импорта категорий',
    },
    reportingData: 'Отчетные данные',
    exportToGeoPackage: 'Экспорт в GeoPackage',
    exportToGeoPackageSkippedItems: '{{count}} элемент(ов) без действительного местоположения были пропущены.',
    generateSamplingPointDataWhisp: {
      buttonLabel: 'Сгенерировать анализ Whisp',
      confirmMessage: `Сгенерировать анализ Whisp для всех точек выборки?

- каждая точка выборки с местоположением будет отправлена в Open Foris Whisp для анализа
- результаты будут объединены с данными точек выборки и сохранены в категории '${samplingPointDataWhispCategoryName}'
- если категория '${samplingPointDataWhispCategoryName}' уже существует, её содержимое будет заменено
- анализ выполняется в фоновом режиме и может занять несколько минут в зависимости от количества точек выборки`,
    },
  },
  extraProp: {
    label: 'Дополнительное свойство',
    label_few: 'Дополнительные свойства',
    label_many: 'Дополнительные свойства',
    label_other: 'Дополнительные свойства',
    addExtraProp: 'Добавить дополнительное свойство',
    dataTypes: {
      geometryPoint: 'Геометрия точки',
      number: 'Число',
      text: 'Текст',
    },
    editor: {
      title: 'Редактировать $t(extraProp.label_other)',
      confirmDelete: 'Удалить дополнительное свойство "{{name}}"?',
      confirmSave: `Сохранить изменения в определениях дополнительных свойств?

  **Предупреждения**:

  {{warnings}}`,
      warnings: {
        nameChanged: 'Имя изменено с {{nameOld}} на {{nameNew}}',
        dataTypeChanged: 'Тип данных изменен с {{dataTypeOld}} на {{dataTypeNew}}',
      },
    },
    name: 'Название свойства {{position}}',
    value: 'Значение',
  },
  record: {
    ancestorNotFound: 'Родительский узел не найден в записи',
    keyDuplicate: 'Дубликат ключа записи',
    oneOrMoreInvalidValues: 'Одно или несколько значений недействительны',
    uniqueAttributeDuplicate: 'Дублирующее значение',

    attribute: {
      customValidation: 'Неверное значение',
      uniqueDuplicate: 'Дублирующее значение',
      valueInvalid: 'Неверное значение',
      valueRequired: 'Требуемое значение',
    },
    entity: {
      keyDuplicate: 'Дубликат ключа сущности',
    },
    nodes: {
      count: {
        invalid: 'Узлов {{nodeDefName}} должно быть ровно {{count}}',
        maxExceeded: 'Узлов {{nodeDefName}} должно быть не более {{maxCount}}',
        minNotReached: 'Узлов {{nodeDefName}} должно быть не менее {{minCount}}',
      },
    },
  },

  // ====== Common components
  expressionEditor: {
    and: 'И',
    or: 'ИЛИ',
    group: 'Группа ()',
    var: 'Переменная',
    ancestorEntities: 'Родительские сущности',
    node: 'Узел (атрибут или сущность)',
    const: 'Постоянное значение',
    call: 'Функция',
    operator: 'Оператор',

    geoCoordinateAtDistanceEditor: {
      coordinateAttributeOrigin: 'Атрибут исходной координаты',
      distanceAttribute: 'Атрибут расстояния',
      bearingAttribute: 'Атрибут азимута',
    },

    areaOfInterestEditor: {
      areaOfInterest: 'Область интереса',
      areasOfInterestNotDefined:
        'Области интереса ещё не определены: задайте их в разделе «Информация об обследовании» → «Карта»',
    },
    coordinateAttribute: 'Атрибут координат',
    coordinateAttributeWithPosition: 'Атрибут координат {{position}}',

    dateTimeDiffEditor: {
      firstDateAttribute: 'Атрибут первой даты',
      firstTimeAttribute: 'Атрибут первого времени',
      secondDateAttribute: 'Атрибут второй даты',
      secondTimeAttribute: 'Атрибут второго времени',
    },
    error: {
      selectOneVariable: 'Пожалуйста, выберите одну переменную',
    },

    header: {
      editingExpressionForNodeDefinition: 'Редактирование выражения {{qualifier}} для "{{nodeDef}}"',
      editingFunctionForNodeDefinition: 'Редактирование функции "{{functionName}}" для "{{nodeDef}}"',
    },

    qualifier: {
      'default-values': 'значение по умолчанию',
      'default-values-apply-if': 'применить значение по умолчанию, если',
      'editable-if': 'редактируемо, если',
      'max-count': 'максимальное количество',
      'min-count': 'минимальное количество',
      'relevant-if': 'актуально, если',
      validations: 'правило проверки',
      'validations-apply-if': 'применить правило проверки, если',
      'visible-if': 'видимо, если',
    },

    selectAFunction: 'Выберите функцию',

    valueType: {
      constant: 'Константа',
      expression: 'Выражение',
    },
  },
  urls: {
    openforisWebsite: 'https://www.openforis.org',
    openforisArenaWebsite: '$t(urls.openforisWebsite)/arena',
    supportForum: 'https://openforis.support',
  },
  links: {
    openforis: '<a href="$t(urls.openforisWebsite)" target="_blank" rel="noopener noreferrer">$t(common.openForis)</a>',
    openforisArenaWebsite:
      '<a href="$t(urls.openforisArenaWebsite)" target="_blank" rel="noopener noreferrer">$t(urls.openforisArenaWebsite)</a>',
    supportForum: '<a href="$t(urls.supportForum)" target="_blank" rel="noopener noreferrer">$t(urls.supportForum)</a>',
    arenaVideoTutorialsInFaoElearningAcademy:
      '<a href="https://elearning.fao.org/course/view.php?id=1455" target="_blank" rel="noopener noreferrer">FAO elearning Academy</a>',
    arenaVideoTutorialsInYouTube:
      '<a href="https://www.youtube.com/playlist?list=PL0Rrgop7D4QAWSJMtRQojzKuhF4vPS6Rs" target="_blank" rel="noopener noreferrer">YouTube</a>',
    arenaInGitHub:
      '<a href="https://github.com/openforis/arena" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena</a>',
    arenaRScriptsInGitHub:
      '<a href="https://github.com/openforis/arena-r" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena-r</a>',
  },
  aiExpression: {
    title: 'Сгенерировать выражение по описанию',
    hint: 'Опишите простыми словами, что должно делать выражение. ИИ переведет его в синтаксис Arena. Нажмите Ctrl+Enter для генерации.',
    placeholder: 'например: высота дерева должна быть больше 0 и меньше 200',
    generate: 'Сгенерировать',
    generating: 'Генерация…',
    use: 'Использовать это выражение',
    useAnyway: 'Все равно использовать',
    tryAgain: 'Попробовать другое описание',
    parseError:
      'Сгенерированное выражение не удалось корректно разобрать: {{message}}. Вы все равно можете применить его и отредактировать вручную или попробовать переформулировать описание.',
    explain: {
      title: 'Объяснить это выражение',
      thinking: 'Запрашиваем у ИИ объяснение этого выражения…',
      error: 'Не удалось получить объяснение: {{message}}',
      timeout: 'ИИ слишком долго не отвечает. Повторите попытку.',
    },
  },

  aiBatch: {
    translateTitle: 'ИИ: Перевести метки',
    dataDictionaryTitle: 'ИИ: Описания полей',
    preparing: 'Подготовка…',
    progress: 'Выполнено запросов к ИИ: {{done}} из {{total}}',
    stop: 'Остановить',
    stopping: 'Остановка…',
    confirmStop: 'Остановить выполнение ИИ? Полученные результаты сохранятся.',
    keepRunning: 'Продолжить',
    stoppedCancelled: 'Остановлено после {{done}} из {{total}} запросов к ИИ. Полученные результаты сохранены.',
    stoppedError:
      'Остановлено после {{done}} из {{total}} запросов к ИИ ({{message}}). Полученные результаты сохранены.',
  },

  aiTranslation: {
    translateButton_one: 'Перевести на {{count}} другой язык',
    translateButton_few: 'Перевести на {{count}} других языка',
    translateButton_many: 'Перевести на {{count}} других языков',
    translateButton_other: 'Перевести на {{count}} другого языка',
    translateButton: 'Перевести на другие языки',
    success_one: 'Переведено на {{count}} язык. Проверьте и сохраните.',
    success_few: 'Переведено на {{count}} языка. Проверьте и сохраните.',
    success_many: 'Переведено на {{count}} языков. Проверьте и сохраните.',
    success_other: 'Переведено на {{count}} языка. Проверьте и сохраните.',
    success: 'Переведено. Проверьте и сохраните.',
    failed: 'Не удалось выполнить перевод: {{message}}',
    sourceChanged: 'Текст изменился во время перевода, поэтому перевод не был применён.',
  },
  aiActivityLog: {
    title: 'Сводка журнала активности',
    summarizeButton: 'Составить сводку',
    thinking: 'Собираем события и запрашиваем у ИИ сводку…',
    error: 'Не удалось получить сводку: {{message}}',
  },

  aiEngine: {
    unavailableTitle: 'Недоступно',
    unavailable: {
      policyForbids: 'Политика ИИ опроса не разрешает этого поставщика для этих данных.',
      notAvailable: 'Выбранный поставщик ИИ сейчас недоступен.',
      missingOnThisBrowser: 'Ваш поставщик по умолчанию находится на другом компьютере.',
      notSetUp: 'Поставщик ИИ не настроен. Добавьте его в настройках ИИ.',
      invalidAddress:
        'Адрес вашего локального сервера ИИ недопустим (без имени пользователя, пароля, ? и #). Исправьте его в настройках ИИ.',
    },
    localAddressInvalid: 'Адрес не может содержать имя пользователя, пароль, ? или #.',
    action: {
      retry: 'Повторить',
      changePolicy: 'Изменить политику ИИ опроса',
      openSettings: 'Открыть настройки ИИ',
    },
    consent: {
      title: 'Использовать ваш локальный сервер ИИ?',
      destination: 'Запросы этого опроса будут отправляться на {{baseUrl}} ({{location}}).',
      destinationNoSurvey: 'Запросы будут отправляться на {{baseUrl}} ({{location}}).',
      model: 'Модель: {{modelId}}',
      continue: 'Продолжить',
      chooseOther: 'Выбрать другого поставщика',
      sends: 'Запрос отправит {{what}}.',
      revokeHint: 'Вы разрешили Arena отправлять запросы на этот сервер.',
      revoke: 'Отозвать разрешение',
      revoked: 'Разрешение отозвано. Arena спросит снова перед следующим запросом.',
    },
  },

  aiAnalysis: {
    area: 'Анализ',
    empty:
      'Задайте вопрос о данных обследования, например: «Средняя высота деревьев по участкам». Я предложу запросы, которые можно открыть в Проводнике.',
    mapLayerCard: {
      title: 'Слой карты {{label}}',
      titleLocation: 'Местоположение на карте',
      search: 'Поиск: {{text}}',
      showOnMap: 'Показать на карте',
      missing: 'Этот слой больше недоступен.',
      noPermission: 'Вы не можете открыть карту этого опроса.',
    },
    queryCard: {
      title: 'Запрос {{queryId}}',
      columns: 'Столбцы',
      filter: 'Фильтр',
      openInExplorer: 'Открыть в Проводнике',
      showAsChart: 'Показать в виде диаграммы',
      missing: 'Этот запрос больше недоступен.',
    },
    recordDataNotice: {
      message: 'Эта беседа содержит данные записей. Продолжите с локальным сервером ИИ или начните новую беседу.',
      newConversation: 'Новая беседа',
    },
  },

  aiCleaning: {
    area: 'Очистка',
    empty:
      'Спросите меня об ошибках проверки или подозрительных значениях. Я предлагаю правки записей; вы их проверяете и применяете.',
    rowAction: {
      askAssistant: 'Спросить ассистента',
      question: 'Почему это значение недопустимо и как его исправить?',
      busy: 'Ассистент ещё отвечает. Дождитесь окончания или сначала остановите его.',
    },
    card: {
      empty: '(пусто)',
      newErrors: 'Новые ошибки в этой записи: {{count}}',
      applySelected: 'Применить выбранные ({{count}})',
      retryFailed: 'Повторить неудавшиеся ({{count}})',
      applying: 'Применение… {{done}} из {{total}}',
      counts: 'Применено: {{applied}} · Конфликты: {{conflict}} · Ошибки: {{failed}}',
    },
    badge: {
      fixes: 'Исправляет ошибку',
      stillInvalid: 'Всё ещё недопустимо',
      noErrors: 'Нет ошибок',
    },
    result: {
      applied: 'Применено',
      conflict: 'Не применено: значение изменилось после предложения',
      failed: 'Ошибка: {{message}}',
      skipped: 'Пропущено',
    },
  },
  aiAssistant: {
    open: 'ИИ-помощник',
    title: 'ИИ-помощник',
    close: 'Закрыть',
    resize: 'Изменить размер панели',
    providerChip: {
      answerWith: 'Отвечать с помощью',
      makeDefault: 'Сделать поставщиком по умолчанию',
      manage: 'Управление поставщиками…',
      none: 'Нет поставщика · Добавить',
      missing: 'Поставщик по умолчанию находится не на этом компьютере',
      removedNotice: 'Поставщик этой беседы удалён. Используется поставщик по умолчанию.',
      chooseAnother: 'Выбрать другого поставщика',
      defaultFailed: 'Не удалось изменить поставщика по умолчанию: {{message}}',
      title: 'Поставщик ИИ этой беседы: {{name}}',
      isDefault: 'по умолчанию',
    },
    tabs: {
      design: 'Дизайн',
      help: 'Справка',
    },
    unavailable: {
      noSurvey: 'Откройте опрос, чтобы использовать этот раздел.',
      policy: 'Политика ИИ опроса не разрешает настроенного поставщика ИИ.',
    },
    off: {
      message: 'Все функции помощника отключены в ваших настройках ИИ.',
      hint: 'Включите нужные функции в разделе «Функции ИИ» вашего профиля.',
      openSettings: 'Открыть настройки ИИ',
      loadFailed: 'Не удалось загрузить ваши настройки ИИ. Повторите попытку позже.',
    },
    menu: {
      label: 'Меню помощника',
      newConversation: 'Новый диалог',
      aiSettings: 'Настройки ИИ…',
      deleteAll: 'Удалить все диалоги…',
    },
    historyTitle: 'Диалоги',
    newConversationTitle: 'Новый диалог',
    noSuggestions: 'Предложений нет.',
    historyEmpty: 'Нет сохранённых диалогов.',
    historyKept: 'Последние {{count}} диалогов каждого опроса хранятся в этом браузере, пока вы их не удалите.',
    back: 'Назад',
    deleteAllConfirm:
      'Удалить все ваши диалоги с ИИ-помощником во всех опросах и во всех разделах? Это действие нельзя отменить.',
    start: {
      suggestions: 'Предложения',
      recent: 'Недавние диалоги',
      seeAll_one: 'Показать все диалоги ({{count}})',
      seeAll_few: 'Показать все диалоги ({{count}})',
      seeAll_many: 'Показать все диалоги ({{count}})',
      seeAll_other: 'Показать все диалоги ({{count}})',
      seeAllSuggestions_one: 'Показать все предложения ({{count}})',
      seeAllSuggestions_few: 'Показать все предложения ({{count}})',
      seeAllSuggestions_many: 'Показать все предложения ({{count}})',
      seeAllSuggestions_other: 'Показать все предложения ({{count}})',
    },
    searchConversations: 'Поиск диалогов',
    historyNoMatch: 'Нет подходящих диалогов.',
    deleteConversation: 'Удалить диалог',
    deleteConversationConfirm: 'Удалить этот диалог? Это действие нельзя отменить.',
    discardConfirm: 'Отклонить предложенные изменения? Они не будут применены.',
    deleteConversationFailed: 'Не удалось удалить диалог.',
    deleteAllFailed: 'Не удалось удалить диалоги.',
    day: {
      today: 'Сегодня',
      yesterday: 'Вчера',
      earlier: 'Ранее',
    },
    sentData: {
      ariaLabel: 'Отправляемые данные: {{label}}',
      questions: {
        label: 'Только вопросы',
        tooltip: 'Отправляются только ваши вопросы с фрагментами руководства Arena. Содержимое опроса не отправляется.',
      },
      schema: {
        label: 'Структура опроса',
        tooltip:
          'Отправляется структура опроса: сущности, атрибуты, категории и подписи. Данные записей не отправляются.',
      },
      data: {
        label: 'Данные записей',
        tooltip: 'Отправляются данные записей вместе со структурой опроса.',
      },
    },
    emptyDesign:
      'Попросите меня добавить атрибуты или написать подписи и выражения. Я предлагаю изменения, вы их применяете.',
    emptyHelp: 'Спросите меня о чём угодно в Open Foris Arena. Я отвечаю по руководству пользователя.',
    placeholder: 'Введите сообщение…',
    send: 'Отправить',
    stop: 'Остановить',
    retry: 'Повторить',
    stopped: 'Остановлено.',
    thinking: 'Размышления',
    thinkingActive: 'Размышляю…',
    inMemoryOnly: 'Этот браузер не может сохранять диалоги: они пропадут при перезагрузке страницы.',
    context: {
      label: 'Контекст, используемый этим диалогом',
      tokens: '{{used}} токенов',
      tokensOfWindow: '{{used}} / {{window}} токенов',
      assumed: '(предположительно)',
      nearLimit: 'Близко к пределу.',
      trimmed: 'Старые сообщения больше не отправляются модели.',
    },
    missingTextsBatch: {
      start_one: 'На языке {{lang}} отсутствует {{count}} текст. Перевожу его: вы проверите перевод до сохранения.',
      start_few:
        'На языке {{lang}} отсутствуют {{count}} текста. Перевожу их пакетами по {{size}}: это может занять несколько минут. Вы проверите переводы до сохранения.',
      start_many:
        'На языке {{lang}} отсутствуют {{count}} текстов. Перевожу их пакетами по {{size}}: это может занять несколько минут. Вы проверите переводы до сохранения.',
      start_other:
        'На языке {{lang}} отсутствуют {{count}} текста. Перевожу их пакетами по {{size}}: это может занять несколько минут. Вы проверите переводы до сохранения.',
      summary: 'Переводы текстов, отсутствующих на языке {{lang}}',
      done_one: 'Переведён {{count}} текст: проверьте его на карточке и примените.',
      done_few: 'Переведено {{count}} текста: проверьте их на карточке и примените.',
      done_many: 'Переведено {{count}} текстов: проверьте их на карточке и примените.',
      done_other: 'Переведено {{count}} текста: проверьте их на карточке и примените.',
      failed_one: 'Не удалось перевести {{count}} текст.',
      failed_few: 'Не удалось перевести {{count}} текста.',
      failed_many: 'Не удалось перевести {{count}} текстов.',
      failed_other: 'Не удалось перевести {{count}} текста.',
      nothing: 'Нет текстов для перевода: отсутствующие тексты не заполнены ни на одном другом языке.',
      categoryStart_one:
        'На языке {{lang}} отсутствует {{count}} метка категорий. Перевожу её: вы проверите перевод до сохранения.',
      categoryStart_few:
        'На языке {{lang}} отсутствуют {{count}} метки категорий. Перевожу их пакетами по {{size}}: это может занять несколько минут. Вы проверите переводы до сохранения.',
      categoryStart_many:
        'На языке {{lang}} отсутствуют {{count}} меток категорий. Перевожу их пакетами по {{size}}: это может занять несколько минут. Вы проверите переводы до сохранения.',
      categoryStart_other:
        'На языке {{lang}} отсутствуют {{count}} метки категорий. Перевожу их пакетами по {{size}}: это может занять несколько минут. Вы проверите переводы до сохранения.',
      categorySummary: 'Переводы меток категорий, отсутствующих на языке {{lang}}',
      progressTitle_one: 'Перевод {{count}} текста на язык {{lang}}',
      progressTitle_few: 'Перевод {{count}} текстов на язык {{lang}}',
      progressTitle_many: 'Перевод {{count}} текстов на язык {{lang}}',
      progressTitle_other: 'Перевод {{count}} текстов на язык {{lang}}',
      categoryProgressTitle_one: 'Перевод {{count}} метки категорий на язык {{lang}}',
      categoryProgressTitle_few: 'Перевод {{count}} меток категорий на язык {{lang}}',
      categoryProgressTitle_many: 'Перевод {{count}} меток категорий на язык {{lang}}',
      categoryProgressTitle_other: 'Перевод {{count}} меток категорий на язык {{lang}}',
      minutesLeft: 'осталось около {{minutes}} мин',
      lessThanMinuteLeft: 'осталось меньше минуты',
      descriptionsStart_one:
        'У {{count}} элемента нет описания. Пишу его на языках: {{lang}}. Вы проверите его до сохранения.',
      descriptionsStart_few:
        'У {{count}} элементов нет описания. Пишу их пакетами на языках: {{lang}}. Это может занять несколько минут. Вы проверите описания до сохранения.',
      descriptionsStart_many:
        'У {{count}} элементов нет описания. Пишу их пакетами на языках: {{lang}}. Это может занять несколько минут. Вы проверите описания до сохранения.',
      descriptionsStart_other:
        'У {{count}} элементов нет описания. Пишу их пакетами на языках: {{lang}}. Это может занять несколько минут. Вы проверите описания до сохранения.',
      descriptionsDone_one: 'Написано {{count}} описание: проверьте его на карточке, затем примените.',
      descriptionsDone_few: 'Написано {{count}} описания: проверьте их на карточке, затем примените.',
      descriptionsDone_many: 'Написано {{count}} описаний: проверьте их на карточке, затем примените.',
      descriptionsDone_other: 'Написано {{count}} описания: проверьте их на карточке, затем примените.',
      descriptionsFailed_one: 'Не удалось написать {{count}} описание.',
      descriptionsFailed_few: 'Не удалось написать {{count}} описания.',
      descriptionsFailed_many: 'Не удалось написать {{count}} описаний.',
      descriptionsFailed_other: 'Не удалось написать {{count}} описания.',
      descriptionsProgressTitle_one: 'Пишу описание {{count}} элемента',
      descriptionsProgressTitle_few: 'Пишу описания {{count}} элементов',
      descriptionsProgressTitle_many: 'Пишу описания {{count}} элементов',
      descriptionsProgressTitle_other: 'Пишу описания {{count}} элементов',
      descriptionsSummary: 'Описания элементов без описания',
      descriptionsNothing: 'Нечего описывать: у всех элементов есть описание.',
    },
    tools: {
      survey_getOverview: 'Прочитал структуру опроса',
      nodeDef_get: 'Посмотрел {{name}}',
      nodeDef_search: 'Искал «{{text}}»',
      survey_getValidation: 'Проверил ошибки дизайна',
      view_getCurrent: 'Проверил текущий экран',
      conversation_setTitle: 'Озаглавил диалог',
      expression_check: 'Проверил выражение',
      nodeDef_proposeCreate: 'Подготовил новые элементы',
      nodeDef_proposeUpdate: 'Подготовил изменения свойств',
      labels_proposeSet: 'Подготовил подписи',
      missingTexts_translate: 'Перевёл тексты, отсутствующие на языке {{name}}',
      missingTexts_translateRunning: 'Перевожу тексты, отсутствующие на языке {{name}}',
      categoryItemLabels_translate: 'Перевёл метки категорий, отсутствующие на языке {{name}}',
      categoryItemLabels_translateRunning: 'Перевожу метки категорий, отсутствующие на языке {{name}}',
      descriptions_write: 'Написал недостающие описания ({{name}})',
      descriptions_writeRunning: 'Пишу недостающие описания ({{name}})',
      expressions_proposeSet: 'Подготовил выражения',
      survey_listMissingTexts: 'Составил список недостающих текстов',
      categories_list: 'Составил список категорий',
      taxonomies_list: 'Составил список таксономий',
      docs_search: 'Искал «{{query}}» в руководстве',
      query_listEntities: 'Перечислил сущности',
      category_findItems: 'Искал элементы категории',
      query_propose: 'Подготовил запрос',
      map_proposeLayer: 'Подготовил слой карты',
      query_count: 'Подсчитал строки запроса',
      query_run: 'Выполнил запрос',
      records_countByStep: 'Подсчитал записи по этапам',
      records_countOverTime: 'Подсчитал записи по времени',
      validation_summarize: 'Обобщил ошибки проверки',
      validation_list: 'Вывел список ошибок проверки',
      record_getValues: 'Прочитал значения записи',
      records_proposeEdits: 'Подготовил правки записей',
      categoryItems_listMissingLabels: 'Составил список меток категорий для перевода',
      categoryItemLabels_proposeSet: 'Подготовил метки категорий',
      default: 'Использовал инструмент',
      failed: 'Ошибка',
      interrupted: 'Прервано',
    },
    card: {
      title: 'Предлагаемые изменения',
      stale: 'Опрос изменился после этого предложения.',
      reason: {
        nodeDefMissing: 'Этого атрибута или сущности больше нет.',
        valueChanged: 'Текущее значение отличается от значения, с которого началось это предложение.',
        parentMissing: 'Родительской сущности больше нет.',
        nameTaken: 'Это имя уже используется другим атрибутом или сущностью.',
        alreadyExists: 'Этот атрибут или сущность уже существует.',
        refMissing: 'Назначаемой категории или таксономии больше нет.',
        itemMissing: 'Этого элемента категории больше нет.',
        surveyDirty: 'В опросе есть несохранённое изменение.',
        surveyChanged: 'Тем временем был открыт другой опрос.',
        dependencyNotApplied: 'Зависит от изменения, которое не было применено.',
        notSupported: 'Этот вид изменений нельзя применить здесь.',
        missingResult: 'Сервер не ответил по этому изменению.',
      },
      applySelected: 'Применить выбранное',
      applying: 'Применение… {{done}} из {{total}}',
      discard: 'Отклонить',
      discarded: 'Отклонено.',
      applyFailed: 'Не удалось применить изменения: {{message}}',
      discardFailed: 'Не удалось отклонить предложение: {{message}}',
      saveCurrentEditFirst: 'Сначала сохраните или отмените текущее редактирование.',
      empty: '(пусто)',
      yes: 'Да',
      no: 'Нет',
      newItem: 'Новый элемент: {{type}}',
      categoryItem: 'Элемент {{ref}} ({{level}})',
      replaces: 'Заменяет',
      kind: {
        label: 'Подпись',
        description: 'Описание',
      },
      changes_one: '{{count}} изменение',
      changes_few: '{{count}} изменения',
      changes_many: '{{count}} изменений',
      changes_other: '{{count}} изменения',
      more: '+ ещё {{count}}',
      reviewAll: 'Просмотреть все ({{count}})',
      applyAll: 'Применить все',
      applySelectedCount: 'Применить выбранные ({{count}})',
      confirm: {
        title: 'Подтвердите «Применить все»',
        text: 'Вы не открывали просмотр. Изменений к применению: {{count}}',
        review: 'Сначала просмотреть',
        apply: 'Применить ({{count}})',
        cancel: 'Отмена',
      },
      behaviourUnselected: 'Изменения выражений и свойств не выбраны, пока вы их не просмотрите: {{count}}',
      review: {
        title: 'Просмотр предложенных изменений',
        search: 'Поиск изменений',
        groupBy: 'Группировать по',
        byEntity: 'Сущность',
        byField: 'Изменение',
        show: 'Показать',
        groups: 'Группы',
        all: 'Все ({{count}})',
        selected: 'Выбранные ({{count}})',
        conflicts: 'Конфликты ({{count}})',
        allChanges: 'Все изменения',
        item: 'Элемент',
        change: 'Изменение',
        original: 'Оригинал',
        current: 'Текущее',
        proposed: 'Предлагаемое',
        status: 'Статус',
        selectShown: 'Выбрать показанные изменения',
        selectGroup: 'Выбрать {{name}}',
        selectedOf: 'Выбрано {{selected}} из {{total}}',
        noMatch: 'Нет подходящих изменений.',
        close: 'Закрыть',
        discardAll: 'Отклонить все',
        categoryGroup: 'Категория {{name}}',
      },
      label: 'Подпись ({{lang}})',
      description: 'Описание ({{lang}})',
      status: {
        applied: 'Применено',
        conflict: 'Конфликт',
        failed: 'Ошибка',
        skipped: 'Пропущено',
      },
      props: {
        name: 'Имя',
        key: 'Ключ',
        multiple: 'Множественный',
        readOnly: 'Только чтение',
        categoryUuid: 'Категория',
        taxonomyUuid: 'Таксономия',
      },
      expressionProps: {
        defaultValues: 'Значения по умолчанию',
        applicable: 'Актуально, если',
        validations: 'Проверки',
        visibleIf: 'Видимо, если',
        editableIf: 'Редактируемо, если',
      },
    },
    issues: {
      typeNotAllowed: 'Помощник не может создавать элементы типа {{type}}.',
      parentNotFound: 'Нет сущности с именем {{name}}.',
      parentNotEntity: '{{name}} не является сущностью.',
      entityUnderTable: 'Нельзя добавить сущность в {{name}}: она показана в виде таблицы.',
      nodeDefNotFound: 'Нет элемента с именем {{name}}.',
      languageNotInSurvey: 'В опросе нет языка {{lang}}.',
      entityMultipleChange: 'Измените «множественный» для сущности в конструкторе форм.',
      multipleWithDefaultValues: 'Атрибут со значениями по умолчанию не может быть множественным.',
      multipleNotAllowed: 'Параметр «множественный» для {{name}} нельзя использовать с этим типом элемента.',
      multipleEditDisabled:
        'Параметр «множественный» для {{name}} нельзя изменить (опубликован, ключ, только для чтения или в таблице).',
      keyNotAllowed: '{{name}} не может быть ключевым атрибутом.',
      keyEditDisabled:
        '{{name}} нельзя сделать ключом или убрать признак ключа (он множественный или достигнут лимит ключей).',
      duplicateOperation: 'Одно и то же свойство {{name}} изменяется дважды.',
      singleExpressionOnly: 'Это свойство допускает только одно выражение.',
      expressionEmpty: 'Выражение пустое.',
      rootEntity: 'Помощник не может изменять корневую сущность.',
      categoryNotFound: 'Категории {{name}} не существует.',
      refEditDisabled:
        'Для {{name}} нельзя сменить категорию или таксономию (он опубликован, или от него зависит другой атрибут-код).',
      refHasParentCode:
        '{{name}} зависит от родительского атрибута-кода, поэтому его категорию нельзя сменить здесь. Измените её в конструкторе.',
      nodeDefInvalid:
        '{{name}} станет недопустимым после этих изменений, поэтому ни одно из его изменений не применяется.',
      expressionInvalid: 'Недопустимое выражение: {{text}}',
    },
  },

  aiPolicy: {
    dataClass: {
      schema: 'структуру опроса',
      data: 'данные записей',
    },
    hostingClass: {
      onDevice: 'на это устройство',
      orgHosted: 'на сервер организации',
      cloud: 'в облако',
      unknown: 'в неизвестный сервис ИИ',
    },
    level: {
      off: 'Выкл.',
      onDevice: 'На этом устройстве',
      orgHosted: 'Сервер организации',
      cloud: 'Облако',
    },
    blocked: {
      schema: {
        off: 'Политика ИИ этого опроса запрещает использовать ИИ для структуры опроса.',
        onDevice: 'Политика ИИ этого опроса оставляет структуру опроса на этом устройстве.',
        orgHosted: 'Политика ИИ этого опроса оставляет структуру опроса на сервере организации.',
      },
      data: {
        off: 'Политика ИИ этого опроса запрещает использовать ИИ для данных записей.',
        onDevice: 'Политика ИИ этого опроса оставляет данные записей на этом устройстве.',
        orgHosted: 'Политика ИИ этого опроса оставляет данные записей на сервере организации.',
      },
    },
    blockedByInstance: {
      schema: 'Этот экземпляр Arena не разрешает отправлять структуру опроса в этот сервис ИИ.',
      data: 'Этот экземпляр Arena не разрешает отправлять данные записей в этот сервис ИИ.',
    },
    openPolicyTab: 'Открыть политику ИИ',
  },

  aiDataLocation: {
    cloud: 'Облако',
    cloudWithProvider: 'Облако · {{provider}}',
    orgHosted: 'Сервер организации',
    onDevice: 'На этом устройстве',
    onDeviceWithEngine: 'На этом устройстве · {{engine}}',
    orgHostedWithEngine: 'Сервер организации · {{engine}}',
    ariaLabel: 'Где обрабатываются данные: {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
