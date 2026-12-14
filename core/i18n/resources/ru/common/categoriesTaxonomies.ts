import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
}
