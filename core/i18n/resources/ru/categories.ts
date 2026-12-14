import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
      columnTypeSummary: 'Уровень {{level}} $t(categories:categoryEdit.importSummary.columnType.{{type}})',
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
