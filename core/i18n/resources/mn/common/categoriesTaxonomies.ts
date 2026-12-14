import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  taxonomy: {
    header: 'Таксоном',
    createTaxonomy: {
      dialogTitle: 'Шинэ таксоном',
    },
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'таксономи'})`,
    confirmDelete: 'Таксоном {{taxonomyName}}-г устгах уу?\n$t(common.cantUndoWarning)',
    cloneFromAnotherSurvey: {
      title: 'Өөр судалгаанаас таксоном хуулах',
      sourceSurvey: 'Эх сурвалж судалгаа',
      sourceTaxonomy: 'Эх сурвалж таксоном',
      loadingSurveys: 'Судалгаанууд ачаалж байна...',
      noSurveysAvailable: 'Судалгаа алга байна',
      selectSurveyFirst: 'Эхлээд судалгаа сонгоно уу',
      loadingTaxonomies: 'Таксоном ачаалж байна...',
      noTaxonomiesAvailable: 'Сонгосон судалгаанд таксоном алга байна',
    },
    edit: {
      nameDuplicateNotSaved:
        '"{{name}}" нэрийг өөр таксоном аль хэдийн ашиглаж байгаа тул хадгалагдаагүй: засварлагчаас гарахаасаа өмнө өөрчилнө үү.',
      taxonomyListName: 'Таксономын жагсаалтын нэр',
      taxaNotImported: 'Таксонуудыг импортлоогүй',
      family: 'Овог',
      genus: 'Төрөл',
      scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
      synonym: 'Ижил нэр / Латин',
      importMissingPublishedTaxa:
        '{{count}} нийтлэгдсэн таксон импортлосон файлд олдоогүй: өөрчлөгдөлгүй, импортлосон таксонуудын дараа үлдлээ. Кодууд: {{codes}}',
      importMissingPublishedTaxaTruncated: '$t(taxonomy.edit.importMissingPublishedTaxa) (+{{extra}} дахин)',
      addTaxon: 'Таксон нэмэх',
      deleteTaxonConfirm: '{{code}} - {{scientificName}} таксоныг устгах уу?\n$t(common.cantUndoWarning)',
      filterTaxa: 'Шүүлтүүр',
      filterTaxaInfo:
        'Код, овог, төрөл, шинжлэх ухааны нэр эсвэл нутгийн нэр нь бичсэн текстийг агуулсан таксонуудыг л харуулна (том жижиг үсэг ялгахгүй). Шүүсэн үед таксоныг дээш доош зөөх боломжгүй: таксоны маягтын Байрлалыг ашиглана уу.',
      noTaxaMatchingFilter: 'Шүүлтүүрт тохирох таксон алга',
      importTemplate: {
        templateTypeInfo:
          'Тусгай: энэ ангилал зүйн баганууд (нутгийн нэрийн хэлүүд болон нэмэлт шинж чанарууд). Ерөнхий: аливаа ангилал зүйд тохируулах жишээ баганууд (синоним, зарим нутгийн нэрийн хэл болон нэмэлт шинж чанарууд).',
        templateTypes: {
          generic: 'Ерөнхий',
          specific: 'Энэ ангилал зүйд зориулсан',
        },
      },
      sortTaxa: 'Эрэмбэлэх',
      sortTaxaBy: {
        code: 'Кодоор',
        scientificName: 'Шинжлэх ухааны нэрээр',
      },
      sortTaxaConfirm: {
        code: 'Бүх таксоныг кодоор эрэмбэлэх үү? Урьдчилан тодорхойлсон таксонууд (Тодорхойгүй, Жагсаалтад ороогүй) төгсгөлд үлдэнэ.',
        scientificName:
          'Бүх таксоныг шинжлэх ухааны нэрээр эрэмбэлэх үү? Урьдчилан тодорхойлсон таксонууд (Тодорхойгүй, Жагсаалтад ороогүй) төгсгөлд үлдэнэ.',
      },
      vernacularLanguages: {
        confirmDeleteWithNames:
          '{{language}} хэлийг хасах уу? Энэ хэл дээрх {{count}} нутгийн нэр устгагдана.\n$t(common.cantUndoWarning)',
        confirmDelete: '{{language}} хэлийг хасах уу?',
        empty: 'Хэл байхгүй',
        info: 'Таксонуудын нутгийн нэрсийн хэлнүүд. Нийтлэгдсэн нутгийн нэрсэд ашиглагдаж буй хэлийг хасах боломжгүй; нийтлэгдээгүй нэрс хэлтэй хамт устгагдана.',
        title: 'Нутгийн нэрсийн хэлнүүд',
      },
      taxonEditor: {
        addVernacularName: 'Нэр нэмэх',
        deleteVernacularName: 'Нэр устгах',
        vernacularNamePublished: 'Нийтлэгдсэн нэр: нэрийг өөрчилж болох ч устгах боломжгүй',
        codePublished: 'Нийтлэгдсэн таксоны кодыг өөрчлөх боломжгүй',
        position: 'Байрлал',
        title: 'Таксон',
        titleNew: 'Шинэ таксон',
        vernacularNames: 'Нутгийн нэрс',
      },
    },
    taxaCount: 'Таксоны тоо',
    vernacularNameLabel: 'Нутгийн нэрийн шошго',
  },
  categoryList: {
    batchImport: 'Ангилалуудыг багцаар импортлох (ZIP-ээс)',
    batchImportCompleteSuccessfully: `{{importedCategories}} ангилал амжилттай импортлогдлоо!
{{insertedCategories}} шинэ
{{updatedCategories}} шинэчлэгдсэн`,
    cloneFromAnotherSurvey: {
      title: 'Өөр судалгаанаас ангилал хуулах',
      sourceSurvey: 'Эх сурвалж судалгаа',
      sourceCategory: 'Эх сурвалж ангилал',
      loadingSurveys: 'Судалгаанууд ачаалж байна...',
      noSurveysAvailable: 'Судалгаа алга байна',
      selectSurveyFirst: 'Эхлээд судалгаа сонгоно уу',
      loadingCategories: 'Ангилал ачаалж байна...',
      noCategoriesAvailable: 'Сонгосон судалгаанд ангилал алга байна',
    },
    itemsCount: 'Элементүүдийн тоо',
    structure: 'Бүтэц',
    types: {
      flat: 'Хавтгай',
      hierarchical: 'Иерархи',
      reportingData: 'Тайлагнах өгөгдөл',
      geoPackage: 'GeoPackage',
      samplingPointData: 'Дээж цэгийн өгөгдөл',
    },
  },
  itemImages: {
    title: 'Зургууд',
    add: 'Зураг нэмэх',
    addHint: 'Зураг дарж, чирж оруулах эсвэл буулгана уу (JPEG, PNG эсвэл WebP). Илгээхээс өмнө автоматаар багасгана.',
    caption: 'Тайлбар',
    credit: 'Зохиогч',
    creditPlaceholder: 'Гэрэл зурагчин, лиценз...',
    delete: 'Зураг устгах',
    deleteConfirm: 'Энэ зургийг устгах уу?',
    download: 'Зураг татах',
    enlarge: 'Томруулахын тулд дарна уу',
    errors: {
      formatNotSupported: 'Формат дэмжигдэхгүй: JPEG, PNG эсвэл WebP ашиглана уу (HEIC зургийг эхлээд хөрвүүлнэ үү)',
      maxCountReached: 'Зургийн дээд тоонд хүрсэн ({{maxCount}})',
      originalTooBig: 'Файл хэт том байна ({{size}}): дээд хэмжээ {{maxSize}}',
      readError: 'Зургийг уншиж чадсангүй',
    },
    maxCount: 'Нэг зүйлд ногдох дээд зураг',
    pictureType: 'Зургийн төрөл',
    pictureTypes: {
      wholePlant: 'Мод / ургамал бүтнээр',
      leaf: 'Навч',
      bark: 'Холтос',
      flower: 'Цэцэг',
      fruit: 'Жимс',
      seed: 'Үр',
      general: 'Ерөнхий',
      detail: 'Дэлгэрэнгүй',
      other: 'Бусад',
    },
    quality: 'Зургийн чанар',
    qualities: {
      standard: 'Стандарт (1280 px, ~200 KB)',
      compact: 'Авсаархан (800 px, ~80 KB)',
    },
    settingsTitle: 'Зүйлсийн зураг',
    uploading: 'Зураг илгээж байна...',
    viewerTitle: '{{item}}-ийн зургууд',
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        'Тусгай: энэ ангиллын баганууд (түвшнүүд, судалгааны хэлүүд болон нэмэлт шинж чанарууд). Ерөнхий: аливаа ангилалд тохируулах жишээ баганууд (гурван түвшин болон зарим нэмэлт шинж чанар). Түүврийн цэгийн өгөгдөл: түүврийн цэгийн өгөгдлийн жишээ баганууд (гурван түвшин болон байршлын координат), зураггүй.',
      templateTypes: {
        generic: 'Ерөнхий',
        samplingPointData: 'Түүврийн цэгийн өгөгдөл',
        specific: 'Энэ ангилалд зориулсан',
      },
    },
    header: 'Ангилал',
    nameDuplicateNotSaved:
      '"{{name}}" нэрийг өөр ангилал аль хэдийн ашиглаж байгаа тул хадгалагдаагүй: засварлагчаас гарахаасаа өмнө өөрчилнө үү.',
    addLevel: 'Түвшин нэмэх',
    categoryName: 'Ангиллын нэр',
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'ангилал'})`,
    cantBeDeletedLevel: `$t(common.cantBeDeletedUsedItem, {'item': 'ангиллын түвшин'})`,
    confirmDelete: 'Ангилал {{categoryName}}-г устгах уу?\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'Ангилал **хоосон** тул устгагдах болно. Үргэлжлүүлэх үү?',
    confirmDeleteLevel: `Түвшин '{{levelName}}'-г бүх элементүүдтэй хамт устгах уу?\n$t(common.cantUndoWarning)`,
    confirmDeleteItem: `Элементийг устгах уу?

$t(common.cantUndoWarning)`,
    confirmDeleteItemWithChildren: `Элементийг бүх хүүхдүүдтэй нь хамт устгах уу?

$t(common.cantUndoWarning)`,
    convertToReportingDataCategory: {
      buttonLabel: 'Тайлагнах өгөгдөл болгох',
      confirmMessage: `Энэ ангиллыг Тайлагнах өгөгдлийн ангилал болгон хөрвүүлэх үү?

Түвшингүүдийг level_1, level_2... level_N болгон нэрлэх бөгөөд элементүүдэд нэмэлт 'area' шинж чанар нэмэгдэнэ.`,
    },
    convertToSimpleCategory: {
      confirmMessage: `Энэ Тайлагнах өгөгдлийн ангиллыг энгийн ангилал болгон хөрвүүлэх үү?`,
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: 'Дээж цэгийн өгөгдөл рүү хөрвүүлэх',
      confirmMessage: `Энэ ангиллыг Дээж цэгийн өгөгдлийн ангилал болгон хөрвүүлэх үү?

Ангиллын нэр '${samplingPointDataCategoryName}' болж өөрчлөгдөж, элементүүдэд '${locationItemExtraDefName}' нэмэлт талбар нэмэгдэнэ.`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'GeoPackage ангилал руу хөрвүүлэх',
      confirmMessage: `Энэ ангиллыг GeoPackage ангилал болгон хөрвүүлэх үү?

Элементүүдэд '${locationItemExtraDefName}' нэмэлт талбар нэмэгдэнэ.`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: 'Энгийн ангилал болгон хөрвүүлэх',
      confirmMessage: `Энэ GeoPackage ангиллыг энгийн ангилал болгон хөрвүүлэх үү?

'${locationItemExtraDefName}' нэмэлт талбарын цоожийг тайлах бөгөөд түүнийг бусад нэмэлт талбар шиг нэрийг нь өөрчлөх, төрлийг нь солих эсвэл устгах боломжтой болно. Өгөгдөлд нөлөөлөхгүй.`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: 'Энгийн ангилал болгон хөрвүүлэх',
      confirmMessage: `Энэ Дээж цэгийн өгөгдлийн ангиллыг энгийн ангилал болгон хөрвүүлэх үү?

Ангиллын нэрийг цэвэрлэх бөгөөд (шинэ нэр өгөх шаардлагатай болно), '${locationItemExtraDefName}' нэмэлт талбарын цоожийг мөн тайлах бөгөөд түүнийг бусад нэмэлт талбар шиг нэрийг нь өөрчлөх, төрлийг нь солих эсвэл устгах боломжтой болно. Өгөгдөлд нөлөөлөхгүй.`,
    },
    geoPackageCategory: 'Энэ ангилал нь гео чадвартай',
    geoPackageCategoryInfo: `Энэ ангилалд GeoPackage файл болгон экспортлох боломжийг олгодог '${locationItemExtraDefName}' нэртэй нэмэлт талбар байдаг.`,
    samplingPointDataCategoryType: 'Энэ бол Дээж цэгийн өгөгдлийн ангилал юм',
    samplingPointDataCategoryTypeInfo: `Энэ бол дээж цэгийн өгөгдлийн урьдчилан тодорхойлсон ангилал юм. Үүнд GeoPackage файл болгон экспортлох боломжийг олгодог '${locationItemExtraDefName}' нэртэй нэмэлт талбар байдаг.`,
    samplingPointDataCategoryLocationMissing: `'${locationItemExtraDefName}' нэртэй нэмэлт талбар алга байна`,
    createCategory: {
      dialogTitle: 'Шинэ ангилал',
      menuLabel: 'Ангилал нэмэх',
      simple: 'Энгийн ангилал',
      otherTypes: 'Ангиллын бусад төрлүүд',
    },
    createSamplingPointDataCategory: {
      buttonLabel: 'Дээж цэгийн өгөгдлийн ангилал',
      description:
        'Дээж цэгийн өгөгдлийн урьдчилан тодорхойлсон ангилал бөгөөд элемент бүрт байршлын талбарыг агуулна.',
      message: `Шинэ Дээж цэгийн өгөгдлийн ангилал үүсгэх үү?

Элементүүдэд '${locationItemExtraDefName}' нэмэлт талбар нэмэгдэнэ.`,
    },
    createGeoPackageCategory: {
      buttonLabel: 'Гео чадвартай ангилал',
      description: 'Элементүүдэд байршлын талбар нэмж, ангиллыг GeoPackage файл болгон экспортлох боломжтой болгоно.',
      message: `Шинэ гео чадвартай ангилал үүсгэх үү?

Элементүүдэд '${locationItemExtraDefName}' нэмэлт талбар нэмэгдэнэ.`,
    },
    deleteItem: 'Элемент устгах',
    level: {
      title: 'Түвшин {{levelPosition}}',
      noItemsDefined: 'Элемент тодорхойлогдоогүй',
      selectItemFromPreviousLevel: 'Өмнөх түвшнээс элемент сонгох',
    },

    importSummary: {
      columnTypeImage: 'Зураг {{index}}',
      imagesInfo:
        'ZIP файлд {{count}} зургийн файл олдлоо: зүйлсийн зургийг файлын зургаар солино (зургийн багана хоосон зүйлд зураг байхгүй болно).',
      imagesInfoNoColumns: 'ZIP файлд зургийн багана байхгүй: зүйлсийн зургийг хадгална.',
      columns: 'Багана',
      columnTypeSummary: 'Түвшин {{level}} $t(categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: 'Тайлбар ({{language}})',
      columnTypeLabel: 'Шошго ({{language}})',
      columnType: {
        code: 'код',
        description: 'тайлбар',
        label: 'шошго',
        extra: '$t(extraProp.label)',
      },
      dataType: 'Өгөгдлийн төрөл',
      title: 'Ангиллын импортын хураангуй',
    },
    reportingData: 'Тайлагнах өгөгдөл',
    exportToGeoPackage: 'GeoPackage рүү экспортлох',
    exportToGeoPackageSkippedItems: 'Хүчинтэй байршилгүй {{count}} элементийг алгаслаа.',
    generateSamplingPointDataWhisp: {
      buttonLabel: 'Whisp шинжилгээ үүсгэх',
      confirmMessage: `Бүх түүвэрлэлтийн цэгт Whisp шинжилгээ үүсгэх үү?

- байршилтай түүвэрлэлтийн цэг бүрийг шинжилгээнд зориулж Open Foris Whisp руу илгээнэ
- үр дүнг түүвэрлэлтийн цэгийн өгөгдөлтэй нэгтгэж '${samplingPointDataWhispCategoryName}' ангилалд хадгална
- хэрэв '${samplingPointDataWhispCategoryName}' ангилал аль хэдийн байгаа бол түүний агуулгыг солино
- шинжилгээ арын горимд ажиллах бөгөөд түүвэрлэлтийн цэгийн тооноос хамааран хэдэн минут үргэлжилж болно`,
    },
  },
}
