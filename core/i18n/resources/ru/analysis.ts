export default {
  chain: {
    quantitative: 'Количественный',
    categorical: 'Категориальный',
    addQuantitative: 'Добавить количественный атрибут',
    addCategorical: 'Добавить категориальный атрибут',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts:
      'сущность и все связанные результирующие переменные будут исключены из скриптов RStudio',
    entityWithoutData: 'Сущность {{name}} не содержит данных; $t(analysis:chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      'Сущность {{name}} недоступна в текущем цикле; $t(analysis:chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Недействительный или просроченный токен',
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
      info: 'Выберите столбец таблицы $t(analysis:chainView.phase1Category) (дополнительное свойство или "code"), используемый для соединения с объектом соединения 2-й фазы.',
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
      noRecords: '$t(analysis:chainView.cannotStartRStudio.common): нет записей для отправки',
      surveyNotPublished: '$t(analysis:chainView.cannotStartRStudio.common): сначала опубликуйте опрос',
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
}
