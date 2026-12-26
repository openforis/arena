export default {
  charts: {
    downloadToPng: 'Графикийг PNG руу татах',
    warning: {
      selectOneDimensionAndOneMeasure: 'График харуулахын тулд нэг хэмжээс болон нэг хэмжигдэхүүн сонгоно уу',
      selectAtLeast2NumericAttributes: 'График харуулахын тулд наад зах нь 2 тоон шинж чанар сонгоно уу',
      tooManyItemsToShowChart: `График харуулахад хэт олон элемент байна;
хамгийн ихдээ {{maxItems}} элемент хүлээж байна.
Элементүүдийн тоог багасгахын тулд хүсэлтээ сайжруулна уу (жишээ нь шүүлтүүр нэмэх).
`,
      sampleRandomOnly:
        '{{totalCount}} элементээс {{sampleSize}} санамсаргүй түүврийг харуулж байна (хэт хазайсан утга олдсонгүй).',
      sampleWithOutliers:
        '{{totalCount}} элементээс {{sampleSize}}-г харуулж байна: {{outliersCount}} хэт хазайсан утга, бусад элементээс {{randomCount}} санамсаргүй түүвэр.',
      sampleOutliersOnly: '{{totalCount}} элементээс хамгийн их хазайсан {{sampleSize}} утгыг харуулж байна.',
    },
    type: {
      area: 'Талбайн график',
      bar: 'Баар график',
      line: 'Шугам график',
      pie: 'Бялуу график',
      scatter: 'Тархалтын график',
    },
  },
  dataExplorerView: {
    customAggregateFunction: {
      confirmDelete: 'Энэ өөрчлөн нэгтгэсэн функцийг устгах уу?',
      sqlExpression: 'SQL илэрхийлэл',
    },
    editRecord: 'Бичлэгийг засах',
  },
  dataExport: {
    source: {
      label: 'Эх үүсвэр',
      allRecords: 'Бүх бичлэгүүд',
      filteredRecords: 'Зөвхөн шүүгдсэн бичлэгүүд',
      selectedRecord: 'Зөвхөн сонгогдсон бичлэг',
      selectedRecord_other: 'Зөвхөн сонгогдсон {{count}} бичлэг',
    },
    title: 'Өгөгдөл экспортлох',
  },
  dataMatrixExport: {
    intro: `**{{entity}}**-ийн өгөгдлийг дараах хүснэгт хэлбэрээр экспортлох:

- мөрийн шинж чанаруудын ялгаатай утга бүрд нэг **мөр** (жишээ нь зүйл ба давхарга бүрд);
- бичлэг бүрд нэг **багана**, түлхүүрээр ({{keys}}) нэрлэгдэнэ;
- нүднүүдэд утгын шинж чанарын утга (жишээ нь бүрхэц).

Энэ нь Turboveg, Juice, Synbiosys зэрэг ургамлын шинжилгээний хэрэгслүүдийн ашигладаг формат юм.`,
    layout: {
      dataMatrix: 'Өгөгдлийн матриц',
      info: 'Хүснэгт: Өгөгдлийн хайгчид харагдаж буй мөр, баганууд. Өгөгдлийн матриц: зүйл (эсвэл өөр шинж чанар) тус бүрд нэг мөр, бичлэг тус бүрд нэг багана — Turboveg зэрэг ургамлын шинжилгээний хэрэгслүүдэд шаардлагатай.',
      label: 'Экспортлох хэлбэр',
      table: 'Хүснэгт',
    },
    preview: 'Урьдчилан харах',
    previewRecord: '{{number}}-р бичлэгийн {{keys}}',
    recordKeys: 'Бичлэгийн баганыг нэрлэхэд ашиглах түлхүүр шинж чанарууд',
    recordKeysInfo:
      'Бичлэг бүр нэг багана болж, сонгосон түлхүүр шинж чанаруудын утгаар нэрлэгдэнэ (жишээ нь зөвхөн талбайн дугаар). Анхдагчаар Өгөгдлийн хайгчид сонгосон түлхүүр шинж чанаруудыг ашиглана, хэрэв аль нь ч сонгогдоогүй бол бүгдийг нь ашиглана. Дор хаяж нэгийг сонгох шаардлагатай.',
    recordsAll:
      'Бүх бичлэгийн өгөгдөл экспортлогдоно: заримыг нь экспортлохын тулд Өгөгдлийн хайгчид шүүлтүүр тохируулна уу.',
    recordsFiltered: 'Зөвхөн Өгөгдлийн хайгчийн одоогийн шүүлтүүрт тохирох өгөгдөл экспортлогдоно.',
    rowAttribute: 'Мөр (таксон шинж чанарын нэр, жишээ нь зүйл)',
    rowAttributeInfo:
      'Энэ шинж чанарын ялгаатай утга бүр хүснэгтийн нэг мөр болно. Жагсаалтад ороогүй таксонууд бүгд ижил кодтой тул таксон шинж чанарыг шинжлэх ухааны нэрээр нь экспортолно.',
    secondRowAttribute: 'Хоёр дахь мөрийн шинж чанар, заавал биш (жишээ нь давхарга)',
    secondRowAttributeInfo:
      'Нэг зүйл нэг бичлэгт хэд хэдэн удаа гарч болох үед ашиглана (жишээ нь өөр давхаргад): хослол бүр тусдаа мөр болно.',
    valueAttribute: 'Утга (жишээ нь бүрхэц)',
    valueAttributeInfo:
      'Нүдэнд харагдах утга. Код шинж чанарыг шошгоор бус кодоор нь экспортолно. Нэг мөр нэг бичлэгт өөр утгатайгаар хэд хэдэн удаа гарвал нүдэнд бүх утга багтана.',
  },
  dataQuery: {
    aggregateFunctionsOf: '{{name}}-ийн нэгтгэх функцүүд',
    ai: {
      button: 'AI-аас асуух',
      buttonTitle: 'AI ашиглан тайлбараас хүсэлт үүсгэх',
      title: 'AI-аар хүсэлт үүсгэх',
      hint: 'Үзэхийг хүссэн өгөгдлөө тайлбарлана уу; AI объект, шинж чанарууд (эсвэл хэмжээс, хэмжигдэхүүнүүд), шүүлтүүр болон эрэмбийг сонгоно. Дараа нь үүсгэсэн хүсэлтийг шалгаж, хүсэлтүүдийн удирдлагаас хадгалах боломжтой.',
      placeholder: 'жишээ нь: зүйлээр бүлэглэсэн модны тоо',
      generate: 'Үүсгэх',
      generating: 'Үүсгэж байна…',
      replaceQueryConfirmMessage: 'Одоогийн хүсэлтийг үүсгэсэн хүсэлтээр солих уу?',
      suggestSummary: 'Нэр, тайлбар санал болгох',
      suggestSummaryFailed: 'Хүсэлтийн нэр, тайлбарыг санал болгож чадсангүй: {{message}}',
      suggestSummaryTitle: 'Одоогийн сонголтууд дээр үндэслэн хүсэлтийн нэр, шошго, тайлбарыг AI ашиглан санал болгох',
      generatedSuccessfully: 'Хүсэлт үүслээ: {{explanation}} Үр дүнг шалгаад, хадгалах бол хүсэлтийг хадгална уу.',
    },
    codeView: {
      codes: 'Кодууд',
      codesAndLabels: 'Кодууд ба шошгууд',
      default: 'Өгөгдмөл',
      labels: 'Шошгууд',
      showAs: '{{name}} харуулах хэлбэр',
    },
    customAggregateFunctions: 'Өөрийн нэгтгэх функцүүд…',
    deleteConfirmMessage: 'Хүсэлт "{{name}}"-г устгах уу?',
    displayType: {
      chart: 'График',
      table: 'Хүснэгт',
    },
    manageQueries: 'Хүсэлтүүдийг удирдах',
    mode: {
      aggregate: 'Нэгтгэх',
      raw: 'Түүхий',
      rawEdit: 'Түүхийг засах',
    },
    replaceQueryConfirmMessage: 'Одоогийн хүсэлтийг сонгосон хүсэлтээр солих уу?',
    showCodeLabels: 'Кодын шошгыг харуулах',
    showCodes: 'Кодуудыг харуулах',
    showTotalAndPercentage: 'Нийт дүн ба хувийг харуулах',
    total: 'Нийт',
    viewOptions: 'Харагдац',
  },
  dataVis: {
    errorLoadingData: 'Өгөгдөл ачаалахад алдаа гарлаа',
    noData: 'Энэ хүсэлт өгөгдөл буцаасангүй',
    noSelection:
      'Зүүн талын самбараас сонголт хийнэ үү эсвэл "Хүсэлтүүдийг удирдах"-аас одоо байгаа хүсэлтийг сонгоно уу',
  },
  editSelectedRecord: 'Сонгогдсон бичлэгийг засах',
  filterAttributes: 'Шинж чанаруудыг шүүх',
  filterAttributeTypes: 'Шинж чанарын төрлүүдийг шүүх',
  filterMessages: 'Мессежүүдийг шүүх',
  filterRecords: {
    buttonTitle: 'Бичлэгүүдийг шүүх',
    expressionEditorHeader: 'Бичлэгүүдийг шүүх илэрхийлэл',
  },
  invalidRecord: 'Хүчингүй бичлэг',
  mapView: {
    layersControl: {
      areasOfInterest: 'Сонирхсон бүсүүд',
      baseLayers: 'Үндсэн давхаргууд',
      inputData: 'Оруулах өгөгдөл',
      preloadedLayers: 'Урьдчилан ачаалсан давхаргууд',
      samplingPointData: 'Дээж цэгийн өгөгдөл',
    },
    layersPanel: {
      markers: '{{count}} маркер',
      markers_one: '{{count}} маркер',
      markers_other: '{{count}} маркер',
    },
  },
  messageTypeFilter: {
    valueRequired: 'Шаардлагатай утга',
    valueInvalid: 'Хүчингүй утга',
    uniqueDuplicate: 'Давхцсан утга',
    customValidation: 'Тусгай баталгаажуулалт',
    entityKeyDuplicate: 'Объектын түлхүүр давхцсан',
    recordKeyDuplicate: 'Бичлэгийн түлхүүр давхцсан',
    nodesCount: 'Зангилааны тоо',
  },
  nodeDefsSelector: {
    hide: 'Зангилааны тодорхойлолтын сонгогчийг нуух',
    show: 'Зангилааны тодорхойлолтын сонгогчийг харуулах',
    nodeDefFrequency: `{{nodeDefLabel}} (давтамж)`,
    searchPlaceholder: 'Хувьсагчийг нэрээр нь хайх',
  },
  recordDeleted_one: `Бичлэг амжилттай устгагдлаа!`,
  recordDeleted_other: `{{count}} бичлэг амжилттай устгагдлаа!`,
  records: {
    clone: 'Хувилах',
    confirmDeleteRecord: `Бичлэг "{{keyValues}}"-г устгах уу?`,
    confirmDeleteSelectedRecord_one: `Сонгогдсон бичлэгийг устгах уу?`,
    confirmDeleteSelectedRecord_other: `Сонгогдсон {{count}} бичлэгийг устгах уу?`,
    confirmMergeSelectedRecords: `### Сонгогдсон бичлэгүүдийг нэгтгэх үү?

- "эх үүсвэр" бичлэг "зорилтот" бичлэгт нэгтгэгдэнэ:
  - эх үүсвэр: [{{sourceRecordKeys}}], өөрчилсөн {{sourceRecordModifiedDate}};
  - зорилтот: [{{targetRecordKeys}}], өөрчилсөн {{targetRecordModifiedDate}};

- нэгтгэхээс өмнө үр дүнгийн урьдчилан харахыг харуулна;

- нэгтгэхийг баталгаажуулсны дараа, **эх үүсвэр бичлэг УСТГАГДАНА**`,
    confirmUpdateRecordsStep: `Сонгогдсон {{count}} бичлэг(үүд)-ийг {{stepFrom}}-аас {{stepTo}} руу шилжүүлэх үү?`,
    confirmUpdateRecordOwner: `Сонгогдсон бичлэгийн эзэмшигчийг {{ownerName}} болгож өөрчлөх үү?`,
    confirmValidateAllRecords: `Бүх бичлэгийг дахин баталгаажуулах уу?\n\nҮүнд хэдэн минут шаардагдаж магадгүй.`,
    deleteRecord: 'Бичлэг устгах',
    demoteAllRecordsFromAnalysis: 'Шинжилгээ -> Цэвэрлэгээ',
    demoteAllRecordsFromCleansing: 'Цэвэрлэгээ -> Оролт',
    editRecord: 'Бичлэгийг засах',
    exportList: 'Жагсаалт экспортлох',
    exportData: 'Өгөгдөл экспортлох',
    exportDataSummary: 'Өгөгдлийн хураангуй экспортлох',
    exportSelectedRecordsArenaFormat: 'Сонгосон бичлэгүүдийг экспортлох (Arena формат)',
    exportRecordDocx: 'Бичлэгийг экспортлох (Word)',
    filterPlaceholder: 'Түлхүүр эсвэл эзэмшигчээр шүүх',
    merge: {
      label: 'Нэгтгэх',
      confirmLabel: 'Нэгтгэх баталгаажуулах',
      confirmTooManyDifferencesMessage: `**Хэт олон ялгаа**.
Бичлэгүүд хоорондоо их ялгаатай байна.
Олон шинж чанарууд (~{{nodesUpdated}}) нэгтгэх үед шинэчлэгдэх болно.
Нэгтгэх урьдчилан харахыг үргэлжлүүлэх үү?`,
      noChangesWillBeApplied: `Зорилтот бичлэгт өөрчлөлт орохгүй.
Нэгтгэх боломжгүй.`,
      performedSuccessfullyMessage: 'Бичлэгүүдийг нэгтгэх үйлдэл амжилттай боллоо!',
      previewTitle: 'Нэгтгэх урьдчилан харах (бичлэг {{keyValues}})',
    },
    noRecordsAdded: 'Бичлэг нэмэгдээгүй',
    noRecordsAddedForThisSearch: 'Энэ хайлтанд бичлэг олдсонгүй',
    noSelectedRecordsInStep: 'Алхам {{step}}-д сонгогдсон бичлэг байхгүй',
    owner: 'Эзэмшигч',
    promoteAllRecordsToAnalysis: 'Цэвэрлэгээ -> Шинжилгээ',
    promoteAllRecordsToCleansing: 'Оролт -> Цэвэрлэгээ',
    step: 'Алхам',
    updateRecordsStep: 'Бичлэгийн алхамыг шинэчлэх',
    validateAll: 'Бүгдийг баталгаажуулах',
    formPreview: 'Маягтыг урьдчилан харах',
    formPreviewInfo: 'Ноорог (нийтлээгүй) маягтыг урьдчилан харах: оруулсан өгөгдөл хадгалагдахгүй',
    viewRecord: 'Бичлэгийг харах',
  },
  recordsClone: {
    title: 'Бичлэг хувилах',
    fromCycle: 'Мөчлөгөөс',
    toCycle: 'Мөчлөгт',
    confirmClone: `Бичлэгүүдийг {{cycleFrom}} мөчлөгөөс {{cycleTo}} мөчлөгт хувилах уу?\n
({{cycleTo}} мөчлөгт аль хэдийн байхгүй бичлэгүүд л хувилах болно)`,
    startCloning: 'Хувилахыг эхлүүлэх',
    cloneComplete: 'Хувилах ажил дууссан. {{recordsCloned}} бичлэг {{cycleFrom}}-ээс {{cycleTo}} руу хувилах болно',
    error: {
      cycleToMissing: '"Хүртэлх мөчлөг"-ийг сонгоно уу',
      cycleToMustBeDifferentFromCycleFrom: '"Хүртэлх мөчлөг" нь "Эхлэх мөчлөг"-өөс өөр байх ёстой',
    },
    source: {
      label: 'Эх үүсвэр',
      allRecords: '{{cycleFrom}} мөчлөгт байгаа бүх бичлэгүүд, {{cycleTo}} мөчлөгт аль хэдийн байхгүй',
      selectedRecords: 'Зөвхөн сонгогдсон {{selectedRecordsCount}} бичлэг',
    },
  },
  recordsSource: {
    label: 'Эх үүсвэр',
  },
  recordsUpdated: '{{count}} бичлэг амжилттай шинэчлэгдлээ!',
  rowNum: 'Мөр #',
  selectedAttributes: 'Сонгогдсон шинж чанарууд:',
  selectedDimensions: 'Сонгогдсон хэмжээсүүд',
  selectedMeasures: 'Сонгогдсон хэмжигдэхүүнүүд',
  showValidationReport: 'Баталгаажуулалтын тайланг харуулах',
  sort: 'Эрэмбэлэх',
  sortableItemsInfo: 'Эрэмбэлэхийн тулд чирж оруулах',
  viewSelectedRecord: 'Сонгогдсон бичлэгийг харах',
}
