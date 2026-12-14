import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
      columnTypeSummary: 'Түвшин {{level}} $t(categories:categoryEdit.importSummary.columnType.{{type}})',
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
