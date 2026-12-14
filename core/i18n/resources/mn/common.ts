import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
  common: {
    active: 'Идэвхтэй',
    add: 'Нэмэх',
    advancedFunctions: 'Нарийвчилсан функцууд',
    and: 'ба',
    appName: 'Арена',
    appNameFull: '$t(common.openForis) Арена',
    apply: 'Хэрэгжүүлэх',
    aggregateFunction: 'Нэгдсэн функц',
    aggregateFunction_other: 'Нэгдсэн функцууд',
    attribute: 'Шинж чанар',
    attribute_other: 'Шинж чанарууд',
    avg: 'Дундаж',
    ascending: 'Өсөх',
    areaBased: 'талбай дээр суурилсан',
    back: 'Буцах',
    baseUnit: 'Суурь нэгж',
    cancel: 'Цуцлах',
    cancelConfirm: `**Хадгалгдаагүй өөрчлөлтүүд байна**.

Хадгалахгүй орхих уу?`,
    cantUndoWarning: 'Энэ үйлдлийг буцаах боломжгүй',
    cantBeDeletedUsedItem: 'Энэ {{item}} нь зарим зангилааны тодорхойлолтуудад ашиглагдсан тул устгах боломжгүй',
    chain: 'Гинж',
    chain_other: 'Гинжүүд',
    childrenEmpty: 'Наад зах нь нэг хүүхэд элементийг тодорхойлно уу',
    clear: 'Арилгах',
    clone: 'Хувилах',
    close: 'Хаах',
    cloneFrom: 'Үүнээс хувилах',
    cnt: 'Тоо',
    code: 'Код',
    collapse: 'Хумих',
    confirm: 'Батлах',
    convert: 'Хөрвүүлэх',
    copy: 'Хуулах',
    createdWith: 'Үүсгэсэн',
    createdWithApp: `$t(common.createdWith) {{app}}`,
    cycle: 'Мөчлөг',
    cycle_other: 'Мөчлөгүүд',
    dateCreated: 'Үүсгэсэн огноо',
    dateLastModified: 'Сүүлд өөрчилсөн огноо',
    delete: 'Устгах',
    deleted: 'Устгагдсан!',
    descending: 'Буурах',
    description: 'Тайлбар',
    description_other: 'Тайлбарууд',
    designerNotes: 'Дизайнерын тэмдэглэл',
    designerNotesInfo: `Дизайнерын тэмдэглэл зөвхөн судалгааны маягт дизайнерт харагдах бөгөөд өгөгдөл оруулах маягтанд харагдахгүй.`,
    details: 'Дэлгэрэнгүй',
    dimension: 'Хэмжээс',
    dimension_other: 'Хэмжээсүүд',
    done: 'Болсон',
    download: 'Татах',
    draft: 'Ноорог',
    edit: 'Засах',
    elapsed: 'Өнгөрсөн хугацаа',
    email: 'Имэйл',
    email_other: 'Имэйлүүд',
    emailSentConfirmation: `{{email}} руу имэйл илгээсэн.

    Хүлээн авагчид Спам/Хог шуудангийн хавтсыг шалгахыг анхааруулна уу.`,
    logoutServerNotReached:
      'Серверт холбогдож чадсангүй тул серверийн сесс идэвхтэй хэвээр байж магадгүй. Хуваалцсан компьютер бол хөтчөө хаана уу.',
    emailSentToSelfConfirmation: `Та {{email}} руу имэйл хүлээн авсан байх ёстой.

Спам/Хог шуудангийн хавтсыг шалгана уу.`,
    empty: 'Хоосон',
    entity: 'Объект',
    error: 'Алдаа',
    error_other: 'Алдаанууд',
    errorFound: '1 алдаа олдов',
    errorFound_other: '{{count}} алдаа олдов',
    errorMessage: 'Алдааны мессеж',
    errorMessage_other: 'Алдааны мессежүүд',
    expand: 'Дэлгэх',
    expandCollapse: '$t(common.expand) / $t(common.collapse)',
    export: 'Экспортлох',
    exportAll: 'Бүгдийг экспортлох',
    exportToCSV: 'CSV руу экспортлох',
    exportToExcel: 'Excel руу экспортлох',
    exportToExcelTooManyItems: 'Excel руу экспортлоход хэт олон элемент байна; CSV экспортлолтыг ашиглана уу.',
    expression: 'Илэрхийлэл',
    false: 'Худал',
    fetchError: 'Өгөгдлийг ачаалж чадсангүй: {{message}}',
    file: 'Файл',
    file_other: 'Файлууд',
    formContainsErrors: 'Маягт алдаатай байна',
    formContainsErrorsCannotContinue: 'Маягт алдаатай байна. Үргэлжлүүлэхийн өмнө засарна уу.',
    formContainsErrorsCannotSave: 'Маягт алдаатай байна. Хадгалахын өмнө засарна уу.',
    from: 'Эхлэл',
    function: 'Функц',
    goToHomePage: 'Нүүр хуудас руу очих',
    goToSurveys: 'Судалгааны жагсаалт руу очих',
    group: 'Бүлэг',
    help: 'Тусламж',
    hide: 'Нуух',
    hideValue: 'Утгыг нуух',
    id: 'id',
    import: 'Импортлох',
    importFromExcelOrCSVFile: 'Excel (.xlsx) эсвэл CSV файлаас импортлох',
    info: 'Мэдээлэл',
    invalid: 'ХҮЧИНГҮЙ',
    item: 'Элемент',
    item_other: 'Элементүүд',
    itemAlreadyAdded: 'Элемент нэмэгдсэн байна',
    label: 'Шошго',
    label_other: 'Шошгууд',
    language: 'Хэл',
    language_other: 'Хэлнүүд',
    leavePageConfirmMessage: `Маягтанд хадгалгдаагүй өөрчлөлтүүд байна.

Батлахдаа, бүх өөрчлөлтүүд алдагдана.
Үргэлжлүүлэх үү?`,
    local: 'Орон нутгийн',
    loading: 'Ачаалж байна...',
    lock: 'Түгжих',
    showValue: 'Утгыг харуулах',
    unlock: 'Түгжээг тайлах',
    max: 'Хамгийн их',
    med: 'Дундаж',
    manage: 'Удирдах',
    messages: 'Мессежүүд',
    measure: 'Хэмжилт',
    measure_other: 'Хэмжилтүүд',
    measurePrevSteps: 'Өмнөх алхмуудыг хэмжих',
    measurePrevSteps_other: 'Өмнөх алхмуудыг хэмжих',
    min: 'Хамгийн бага',
    moveUp: 'Дээш зөөх',
    moveDown: 'Доош зөөх',
    name: 'Нэр',
    new: 'Шинэ',
    next: 'Дараах',
    no: 'Үгүй',
    noItems: `$t(common.no) $t(common.item_other)`,
    notification: 'Мэдэгдэл',
    notification_other: 'Мэдэгдлүүд',
    notSpecified: '---Заагаагүй---',
    orderBy: 'Эрэмбэлэх',
    of: '-ийн',
    ok: 'Тийм',
    openForis: 'Нээлттэй Форис',
    openForisShort: 'OF',
    openInNewWindow: 'Шинэ цонхонд нээх',
    options: 'Сонголтууд',
    owner: 'Эзэмшигч',
    path: 'Зам',
    pause: 'Түр зогсоох',
    preview: 'Урьдчилан харах горим',
    previous: 'Өмнөх',
    publish: 'Нийтлэх',
    publishConfirm: `#### Та {{survey}} судалгааг нийтлэх гэж байна ####

###### Нийтлэх үйл явц дараах мэдээллийг *буцаах боломжгүйгээр устгах* болно ######
- Устгагдсан хэлнүүдтэй холбоотой шошгууд.
- Устгагдсан мөчлөгүүдтэй холбоотой бичлэгүүд.
- Устгагдсан маягтын талбаруудтай холбоотой өгөгдөл.

###### Нийтэлсний дараа: ######
- Маягтын талбаруудыг нэгээс олон болгох боломжгүй.
- Ангиллын элементүүдийн кодыг өөрчлөх боломжгүй.
- Ангиллын элементүүдийг устгах боломжгүй.
- Таксономын кодыг өөрчлөх боломжгүй.
- Таксонуудыг устгах боломжгүй.

**Үргэлжлүүлэхдээ итгэлтэй байна уу?**`,
    publishRecordValuesUpdateConfirm: `#### {{survey}}-г нийтлэх нь бүртгэгдсэн өгөгдлийг шинэчлэх болно ####

{{reasons}}

Энэ үйлдэл нь оруулсан өгөгдлийг бүрмөсөн өөрчлөх эсвэл устгах магадлалтай.

Одоо байгаа өгөгдлийг шинэчлэхгүйгээр нийтлэхийн тулд доорх "Өгөгдлийн шинэчлэлтийг алгасах" гэснийг сонгоно уу (зөвлөдөггүй).`,
    publishRecordValuesUpdateConfirmHeader: 'Одоо байгаа бичлэгийн өгөгдөл шинэчлэгдэнэ',
    publishRecordValuesUpdateConfirmOk: 'Нийтлэх ба өгөгдлийг шинэчлэх',
    publishRecordValuesUpdateConfirmInputLabel:
      'Баталгаажуулахын тулд судалгааны нэр "{{strongConfirmRequiredText}}"-г бичнэ үү',
    publishRecordValuesUpdateReasonAttributeChanged:
      'Дараах атрибутууд өөрчлөгдөх бөгөөд одоо байгаа бичлэгүүдэд тэдгээрийн утга автоматаар дахин тооцоологдоно: **{{attributeNames}}**.',
    publishRecordValuesUpdateReasonCategoryOrTaxonomyExtraPropChanged:
      'Дараах атрибутууд нь өөрчлөгдсөн ангилал эсвэл таксономийн нэмэлт шинж чанарыг ашигладаг тул одоо байгаа бичлэгүүдэд утга нь дахин тооцоологдоно: **{{attributeNames}}**.',
    publishSkipDataUpdate: 'Өгөгдлийн шинэчлэлтийг алгасах',
    publishSkipDataUpdateConfirmOk: 'Өгөгдлийн шинэчлэлтийг алгасаад нийтлэх',
    publishSkipDataUpdateImplications: 'Өгөгдлийн шинэчлэлтийг алгасах нь дараахыг илэрхийлнэ:\n\n{{implications}}',
    publishSkipDataUpdateImplicationInconsistentData:
      'Одоо байгаа бичлэгүүд шинэ судалгааны тодорхойлолттой нийцэхгүй болж болно',
    publishSkipDataUpdateImplicationStaleValues:
      'Нөлөөлөлд өртсөн утгууд гараар дахин оруулах хүртэл дахин тооцоологдохгүй',
    publishSkipDataUpdateImplicationChains:
      'Эдгээр атрибутыг ашигладаг боловсруулалтын дараалал (chain) хуучирсан үр дүн гаргаж болзошгүй',
    raiseTicketInSupportForum: `Асуудал гарвал манай <b>Дэмжлэгийн Форум</b>: $t(links.supportForum) руу 'arena' шошготой тасалбар үүсгэнэ үү.`,
    record: 'Бичлэг',
    record_other: 'Бичлэгүүд',
    remaining: 'Үлдсэн хугацаа',
    remote: 'Алсын',
    required: 'Шаардлагатай',
    requiredField: 'шаардлагатай талбар',
    reset: 'Дахин тохируулах',
    refresh: 'Шинэчлэх',
    pressRefreshToReloadPage: 'Хуудсыг дахин ачаалахын тулд Шинэчлэх товчийг дарна уу.',
    resume: 'Үргэлжлүүлэх',
    retry: 'Дахин оролдох',
    role: 'Үүрэг',
    save: 'Хадгалах',
    saveAndBack: 'Хадгалах ба буцах',
    saved: 'Хадгалсан!',
    samplingPolygon: 'Түүвэрлэх олон өнцөгт',
    show: 'Харуулах',
    select: 'Сонгох',
    selectOne: 'Нэгийг сонгоно уу...',
    selectAll: 'Бүгдийг сонгох',
    selected: 'Сонгогдсон',
    showLabels: 'Шошго харуулах',
    showLabelsAndNames: 'Шошго ба нэр харуулах',
    showNames: 'Нэр харуулах',
    sort: 'Эрэмбэлэх',
    sortAsc: 'Өсөх эрэмбэ',
    sortDesc: 'Буурах эрэмбэ',
    sortNone: 'Эрэмбэ арилгах',
    srs: 'SRS',
    status: 'Төлөв',
    sum: 'Нийлбэр',
    test: 'Турших',
    to: 'Хүртэл',
    totalItems: 'Нийт элемент',
    true: 'Үнэн',
    trySplittingFileIntoSmallerChunks: 'Файлыг жижиг хэсгүүдэд хуваахыг оролдоно уу.',
    type: 'Төрөл',
    undefinedName: 'Тодорхойгүй нэр',
    unique: 'Өвөрмөц',
    upload: 'Байршуулах',
    uploadErrorConfirm: {
      message: `Файл хуулах явцад алдаа гарлаа: {{error}}.\n
Дахин оролдох уу?`,
    },
    uploadFileChangedError: 'Сонгосон файл сонгосноос хойш өөрчлөгдсөн бололтой байна. Түүнийг дахин сонгоно уу.',
    uploadingFile: 'Файл байршуулж байна ({{progressPercent}}%)',
    value: 'Утга',
    view: 'Харах',
    warning: 'Анхааруулга',
    warning_other: 'Анхааруулгууд',
    yes: 'Тийм',
    date: {
      aMomentAgo: 'Саяхан',
      hour: 'цаг',
      hour_other: 'цаг',
      day: 'өдөр',
      day_other: 'өдөр',
      minute: 'минут',
      minute_other: 'минут',
      week: 'долоо хоног',
      week_other: 'долоо хоног',
      timeDiff: `{{count}} $t(common.date.{{unit}}, { 'count': {{count}} }) өмнө`,
    },
    paginator: {
      firstPage: 'Эхний хуудас',
      goToPage: 'Хуудас руу очих',
      itemsPerPage: 'Нэг хуудсанд ногдох элемент',
      lastPage: 'Сүүлийн хуудас',
      nextPage: 'Дараагийн хуудас',
      page: 'Хуудас',
      previousPage: 'Өмнөх хуудас',
    },
    table: {
      visibleColumns: 'Харагдах баганууд',
    },
  },
  confirm: {
    strongConfirmInputLabel: 'Батлахын тулд дараах текстийг бичнэ үү: **{{strongConfirmRequiredText}}**',
  },
  dropzone: {
    acceptedFilesMessage:
      '(Зөвхөн {{acceptedExtensions}} өргөтгөлтэй, хамгийн ихдээ {{maxSize}} хэмжээтэй файлуудыг хүлээн авна)',
    error: {
      fileNotValid: 'Сонгосон файл хүчингүй байна',
      fileTooBig: 'Сонгосон файл хэт том байна',
      invalidFileExtension: 'Хүчингүй файлын өргөтгөл: {{extension}}',
    },
    message: 'Файлыг энд чирж оруулах, эсвэл сонгохын тулд дарна уу',
    selectedFile: 'Сонгогдсон файл',
    selectedFile_other: 'Сонгогдсон файлууд',
  },
  error: {
    pageNotFound: 'Хуудас олдсонгүй',
  },
  geo: {
    area: 'Талбай',
    vertices: 'Оройнууд',
    perimeter: 'Периметр',
  },
  files: {
    header: 'Файлууд',
    missing: ' Дутуу файлууд: {{count}}',
    totalSize: 'Нийт хэмжээ: {{size}}',
    fileName: 'Файлын нэр',
    fileSize: 'Файлын хэмжээ',
  },
  sidebar: {
    collapse: 'Цэсийг хураах',
    expand: 'Цэсийг дэлгэх',
    logout: 'Гарах',
    navigation: 'Үндсэн навигаци',
  },
  header: {
    theme: {
      label: 'Загвар',
      light: 'Цайвар',
      dark: 'Бараан',
      system: 'Системийн тохиргоо',
    },
    myProfile: 'Миний профайл',
    qrCodeLoginDialog: {
      title: 'Arena Mobile-д QR код ашиглан нэвтрэх',
      instructions: `1. Гар утсан дээрээ **Arena Mobile** аппыг нээнэ үү
2. **Тохиргоо** цэс рүү орно уу
3. **Серверт холбогдох**-ыг сонгоно уу
4. **QR кодоор нэвтрэх**-ийг дарна уу
5. Энэ дэлгэц дээр харагдаж буй QR кодыг уншуулна уу`,
      success: 'Амжилттай нэвтэрлээ!',
      error: 'QR код үүсгэхэд алдаа гарлаа: {{error}}',
    },
  },
  nodeDefsTypes: {
    integer: 'Бүхэл тоо',
    decimal: 'Бутархай тоо',
    text: 'Текст',
    date: 'Огноо',
    time: 'Цаг',
    boolean: 'Боол',
    code: 'Код',
    coordinate: 'Координат',
    geo: 'Газарзүйн',
    taxon: 'Таксон',
    file: 'Файл',
    entity: 'Объект',
  },
  // ====== App modules and views
  appModules: {
    home: 'Нүүр хуудас',
    landing: 'Тавтай морил',
    dashboard: 'Хяналтын самбар',
    surveyNew: 'Шинэ судалгаа',
    surveys: 'Судалгаанууд',
    templateNew: 'Шинэ загвар',
    templates: 'Загварууд',
    usersAccessRequest: 'Хэрэглэгчийн хандалтын хүсэлтүүд',
    collectImportReport: 'Цуглуулгын импортын тайлан',

    surveyInfo: 'Судалгааны мэдээлэл',
    designer: 'Судалгаа',
    formDesigner: 'Маягтын дизайнер',
    surveyHierarchy: 'Иерархи',
    surveyDependencyTree: 'Хамаарлын мод',
    surveyCompare: 'Харьцуулах / файлаас шинэчлэх',
    category: 'Ангилал',
    categories: 'Ангилалууд',
    nodeDef: 'Зангилааны тодорхойлолт',
    taxonomy: 'Таксоном',
    taxonomies: 'Таксономууд',

    data: 'Өгөгдөл',
    record: '$t(common.record)',
    records: '$t(common.record_other)',
    recordValidationReport: 'Бичлэгийн баталгаажуулалтын тайлан',
    explorer: 'Хайгч',
    map: 'Газрын зураг',
    charts: 'Графикууд',
    export: 'Өгөгдөл экспортлох',
    import: 'Өгөгдөл импортлох',
    validationReport: 'Баталгаажуулалтын тайлан',
    formPreview: 'Маягтын урьдчилсан харагдац',

    users: 'Хэрэглэгчид',
    user: 'Хэрэглэгчийн профайл',
    userPasswordChange: 'Нууц үг солих',
    userInvite: 'Хэрэглэгч урих',
    userNew: 'Шинэ хэрэглэгч',
    usersSurvey: 'Хэрэглэгчдийн жагсаалт',
    userGroup: 'Хэрэглэгчийн бүлэг',
    userGroup_other: 'Хэрэглэгчийн бүлгүүд',
    userGroupNew: 'Шинэ хэрэглэгчийн бүлэг',
    usersList: 'Хэрэглэгчдийн жагсаалт (бүгд)',
    user2FADevice: '2FA төхөөрөмж',
    user2FADevice_other: '2FA төхөөрөмжүүд',
    user2FADeviceDetails: '$t(appModules.user2FADevice)',
    user2FADeviceList: '$t(appModules.user2FADevice_other)',

    analysis: 'Шинжилгээ',
    chain: 'Гинж',
    chain_other: 'Гинжүүд',
    virtualEntity: 'Виртуал объект',
    entities: 'Виртуал объектууд',
    virtualEntity_other: '$t(appModules.entities)',
    instances: 'RStudio сешнүүд',
    message: 'Мессеж',
    message_other: '$t(common.messages)',

    systemAdmin: 'Системийн удирдлага',
    systemDashboard: 'Хяналтын самбар',
    systemStatistics: 'Статистик',
    appUsage: 'Аппын хэрэглээ',
    jobMonitor: 'Ажлын хяналт',
    systemLogs: 'Системийн бүртгэл',
    authProviders: 'Нэвтрэх үйлчилгээ үзүүлэгчид',
    authProvider: 'Нэвтрэх үйлчилгээ үзүүлэгч',

    help: 'Тусламж',
    about: 'Тухай',
    changelog: 'Өөрчлөлтийн түүх',
    whatsNew: 'Шинэ боломжууд',
    messageNotifications: 'Мэдэгдлүүд',
    termsOfService: 'Үйлчилгээний нөхцөл',
    privacyPolicy: 'Нууцлалын бодлого',
    userManual: 'Хэрэглэгчийн гарын авлага',
  },
  itemsTable: {
    unused: 'Ашиглагдаагүй',
    noItemsAdded: 'Элемент нэмэгдээгүй',
    selectedItemsCount: '{{count}} элемент сонгогдсон',
    selectedItemsCount_other: '{{count}} элемент сонгогдсон',
  },
  helpView: {
    about: {
      text: `
Тухай
========

$t(common.appNameFull)
--------
 
 * Хөгжүүлсэн: $t(links.openforis)
 * Хувилбар: {{version}}
 * Вэбсайт: $t(links.openforisArenaWebsite)
 * Arena видео хичээлүүд FAO elearning Академид: $t(links.arenaVideoTutorialsInFaoElearningAcademy)
 * Arena видео хичээлүүд YouTube-д: $t(links.arenaVideoTutorialsInYouTube)
 * Дэмжлэгийн форум: $t(links.supportForum)
 * Arena GitHub-д: $t(links.arenaInGitHub)
 * Arena R Скриптүүд GitHub-д: $t(links.arenaRScriptsInGitHub)
`,
    },
    changelog: {
      title: '$t(appModules.changelog)',
    },
  },
  // ====== Survey views
  languagesEditor: {
    languages: 'Хэл(нүүд)',
  },
  importTemplate: {
    download: 'Татах',
    fileFormat: 'Файлын формат',
    fileFormatInfo: 'Загварын хүснэгтийн формат: CSV (таслалаар тусгаарласан текст файл) эсвэл Excel (.xlsx).',
    fileFormats: {
      csv: 'CSV',
      xlsx: 'Excel',
    },
    templateType: 'Загвар',
    withImages: 'Зураг оруулах',
    withImagesInfo:
      'Хүснэгт болон зургийн хавтас бүхий ZIP файл татна: хүснэгтэд зургийн баганууд (файлын нэр, зургийн төрөл, тайлбар, зохиогч) болон жишээ зургууд орно.',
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
  surveyDefsLoader: {
    requireSurveyPublish: 'Энэ хэсэг нь зөвхөн судалгаа нийтлэгдсэн үед л боломжтой.',
  },
  designerView: {
    formPreview: 'Маягтын урьдчилан харах',
  },
  expression: {
    areaOfInterestNotFound:
      'Сонирхсон бүс "{{name}}" олдсонгүй: Судалгааны мэдээлэл → Газрын зураг хэсэгт тодорхойлно уу',
    functionHasTooFewArguments: 'Функц {{fnName}}-д наад зах нь {{minArity}} аргумент шаардлагатай ({{numArgs}} авсан)',
    functionHasTooManyArguments:
      'Функц {{fnName}} нь хамгийн ихдээ {{maxArity}} аргумент хүлээн авдаг ({{numArgs}} авсан)',
    identifierNotFound: 'Шинж чанар эсвэл объект "{{name}}" олдсонгүй',
    invalid: 'Хүчингүй илэрхийлэл: {{details}}',
    invalidAttributeValuePropertyName: 'Хүчингүй шинж чанарын утгын шинж чанарын нэр: {{attributeName}}.{{propName}}',
    invalidCategoryExtraProp: 'Хүчингүй нэмэлт шинж чанарын нэр: {{propName}}',
    invalidCategotyName: 'Хүчингүй ангиллын нэр: {{name}}',
    invalidTaxonomyExtraProp: 'Хүчингүй таксономын нэмэлт шинж чанарын нэр: {{propName}}',
    invalidTaxonomyName: 'Хүчингүй таксономын нэр: {{name}}',
    invalidTaxonVernacularNameLanguageCode: 'Хүчингүй таксоны нутгийн нэрийн хэлний код: {{vernacularLangCode}}',
    missingFunctionParameters: 'Функцын дутуу параметрүүд',
    notSupported:
      'Илэрхийллийг дэмжихгүй: бичиглэлийг шалгана уу (жишээ нь, хоёр утгын хооронд оператор дутуу байж болно)',
    undefinedFunction: 'Тодорхойгүй функц: {{name}}',
  },
  // ====== Help views
  extraProp: {
    label: 'Нэмэлт талбар',
    label_other: 'Нэмэлт',
    addExtraProp: 'Талбар нэмэх',
    dataTypes: {
      geometryPoint: 'Геометрийн цэг',
      number: 'Тоо',
      text: 'Текст',
    },
    editor: {
      title: '$t(extraProp.label_other)-г засах',
      confirmDelete: 'Нэмэлт шинж чанар "{{name}}"-г устгах уу?',
      confirmSave: `Нэмэлт шинж чанарын тодорхойлолтуудад өөрчлөлт хадгалах уу?

  **Анхааруулгууд**:

  {{warnings}}`,
      warnings: {
        nameChanged: 'Нэр {{nameOld}}-ээс {{nameNew}} болж өөрчлөгдсөн',
        dataTypeChanged: 'Өгөгдлийн төрөл {{dataTypeOld}}-ээс {{dataTypeNew}} болж өөрчлөгдсөн',
      },
    },
    name: 'Шинж чанар {{position}} нэр',
    value: 'Утга',
  },
  record: {
    ancestorNotFound: 'Бичлэгт дээд зангилаа олдсонгүй',
    keyDuplicate: 'Бичлэгийн түлхүүр давхцсан',
    oneOrMoreInvalidValues: 'Нэг буюу хэд хэдэн утга хүчингүй байна',
    uniqueAttributeDuplicate: 'Давхцсан утга',

    attribute: {
      customValidation: 'Хүчингүй утга',
      uniqueDuplicate: 'Давхцсан утга',
      valueInvalid: 'Хүчингүй утга',
      valueRequired: 'Шаардлагатай утга',
    },
    entity: {
      keyDuplicate: 'Объектын түлхүүр давхцсан',
    },
    nodes: {
      count: {
        invalid: '{{nodeDefName}} зангилаа нь яг {{count}} байх ёстой',
        maxExceeded: '{{nodeDefName}} зангилаа нь {{maxCount}}-ээс бага эсвэл тэнцүү байх ёстой',
        minNotReached: '{{nodeDefName}} зангилаа нь {{minCount}}-ээс их эсвэл тэнцүү байх ёстой',
      },
    },
  },
}
