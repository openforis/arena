export default {
  cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'таксономия'})`,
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
  confirmDelete: 'Удалить таксономию {{taxonomyName}}?\n$t(common.cantUndoWarning)',
  createTaxonomy: {
    dialogTitle: 'Новая таксономия',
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
    importMissingPublishedTaxaTruncated: '$t(taxonomy:edit.importMissingPublishedTaxa) (ещё {{extra}})',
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
  header: 'Таксономия',
  taxaCount: 'Количество таксонов',
  vernacularNameLabel: 'Метка местного названия',
}
