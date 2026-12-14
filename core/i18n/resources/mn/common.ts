import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
  surveyDefsLoader: {
    requireSurveyPublish: 'Энэ хэсэг нь зөвхөн судалгаа нийтлэгдсэн үед л боломжтой.',
  },
  surveyDependencyTreeView: {
    dependencyTypesLabel: 'Хамаарлын төрлүүд',
    dependencyTypes: {
      applicable: 'Хэрэглэх боломжтой',
      defaultValues: 'Үндсэн утгууд',
      editable: 'Засах боломжтой',
      fileName: 'Файлын нэр',
      itemsFilter: 'Элементүүдийн шүүлтүүр',
      maxCount: 'Хамгийн их тоо',
      minCount: 'Хамгийн бага тоо',
      parentCode: 'Эх кодекс',
      validations: 'Баталгаажуулалтууд',
      visible: 'Харагдах',
    },
    selectAtLeastOneDependencyType: 'Наад зах нь нэг хамаарлын төрлийг сонгоно уу',
    noDependenciesToDisplay: 'Харуулах хамаарал байхгүй',
  },
  designerView: {
    formPreview: 'Маягтын урьдчилан харах',
  },
  recordView: {
    justDeleted: 'Энэ бичлэг саяхан устгагдсан',
    sessionExpired: 'Бичлэгийн сесс дууссан',
    errorLoadingRecord: 'Бичлэг ачааллахад алдаа гарлаа: {{details}}',
    recordEditModalTitle: 'Бичлэг: {{keyValues}}',
    recordNotFound: 'Бичлэг олдсонгүй',
    keyAttributeEditing: {
      lock: 'Түлхүүр атрибутын засварыг түгжих',
      unlock: 'Түлхүүр атрибутыг засахыг зөвшөөрөх',
    },
    qualifierAttributeEditing: {
      lock: 'Квалификатор атрибутын засварыг түгжих',
      unlock: 'Квалификатор атрибутыг засахыг зөвшөөрөх',
    },
  },
  dataExplorerView: {
    customAggregateFunction: {
      confirmDelete: 'Энэ өөрчлөн нэгтгэсэн функцийг устгах уу?',
      sqlExpression: 'SQL илэрхийлэл',
    },
    editRecord: 'Бичлэгийг засах',
  },
  mapView: {
    changeMarkerColor: 'Тэмдэглэгээний өнгө өөрчлөх',
    createRecord: 'Шинэ бичлэг үүсгэх',
    editRecord: 'Бичлэгийг засах',
    elevation: 'Өндөр (м)',
    location: 'Байршил',
    locationEditInfo: 'Байршлыг шинэчлэхийн тулд газрын зураг дээр давхар товших эсвэл тэмдэглэгээг чирэх',
    locationNotValidOrOutOfRange: 'Байршил хүчингүй эсвэл UTM бүсийн хязгаараас хэтэрсэн',
    locationUpdated: 'Байршил шинэчлэгдсэн',
    samplingPointDataLayerName: 'Түүвэрлэх цэгийн өгөгдөл - түвшин {{level}}',
    samplingPointDataLayerNameLoading: '$t(mapView.samplingPointDataLayerName) (ачаалж байна...)',
    samplingPointItemPopup: {
      title: 'Түүвэрлэх цэгийн элемент',
      levelCode: 'Түвшин {{level}} код',
    },
    selectedPeriod: 'Сонгогдсон хугацаа',
  },

  mapWorkspace: {
    scenes: {
      tab: 'Sentinel-2',
      title: 'Sentinel-2 зургууд',
      menuSearch: 'Sentinel-2-ийн сүүлийн үеийн зургийг хайх…',
      intro:
        'Sentinel-2 L2A, 10 м. Хөтөч дотор статик STAC GeoParquet индексээс хайж, зураг бүрийн үүлэнд оновчилсон GeoTIFF-ээс шууд зурна. Хавтангийн сервер ашиглахгүй.',
      area: {
        label: 'Муж',
        view: 'Газрын зургийн харагдац',
        plot: 'Сонгосон дээжийн талбай',
        draw: 'Муж зурах',
        drawAgain: 'Дахин зурах',
      },
      period: {
        label: 'Хугацаа',
        hint: '6 сар хүртэл өмнөх',
        months_one: '{{count}} сар',
        months_other: '{{count}} сар',
      },
      maxCloud: 'Дээд үүлшил',
      minCoverage: 'Доод хамралт',
      percent: '{{value}} %',
      chart: {
        title: 'Сар бүрийн цэлмэг зургууд',
        allMonths: 'Бүх сар',
        bar_one: '{{month}}: {{count}} зураг',
        bar_other: '{{month}}: {{count}} зураг',
      },
      count_one: '{{count}} зураг',
      count_other: '{{count}} зураг',
      countInMonth_one: '{{month}}: {{count}} зураг',
      countInMonth_other: '{{month}}: {{count}} зураг',
      sort: {
        label: 'Эрэмбэлэх',
        newest: 'Хамгийн шинэ',
        leastCloud: 'Хамгийн бага үүлтэй',
        mostCoverage: 'Хамгийн их хамралттай',
      },
      rowDetails: 'Хавтан {{tile}} · үүл {{cloud}} · хамралт {{coverage}}',
      unknownValue: '–',
      thumbnailAlt: '{{date}}-ны зургийн урьдчилсан харагдац',
      addAsLayer: 'Давхарга болгон нэмэх',
      alreadyOnMap: 'Газрын зураг дээр байна',
      useAsBaseMap: 'Үндсэн газрын зураг болгох',
      loadingScene: 'Зургийг ачаалж байна…',
      bands: {
        label: 'Сувгууд',
        trueColour: 'Жинхэнэ өнгө (хурдан, нэг файл)',
        falseColourVegetation: 'Хуурамч өнгө, ургамал (B8, B4, B3)',
        swir: 'Богино долгионы хэт улаан туяа (B12, B8A, B4)',
        note: 'Бусад сувгийн хослолууд зураг бүрд гурван файл уншдаг тул удаан ачаалагдана.',
      },
      bandsShort: {
        trueColour: 'жинхэнэ өнгө',
        falseColourVegetation: 'хуурамч өнгө',
        swir: 'SWIR',
      },
      layerName: 'Sentinel-2 {{date}} · {{tile}} · {{bands}}',
      baseLayerName: '{{name}} (үндсэн газрын зураг)',
      messages: {
        drawing: 'Мужийг зурахын тулд газрын зураг дээр эсрэг талын хоёр булангаар дарна уу.',
        noPlot: 'Эргэн тойронд нь хайхын тулд газрын зураг дээрх дээжийн талбайн тэмдэгтийг нээнэ үү.',
        noDrawnArea: 'Дотор нь хайхын тулд газрын зураг дээр тэгш өнцөгт зурна уу.',
        tooLarge: 'Муж хэт том байна: {{max}}-аас ихгүй Sentinel-2 хавтан хамрах хүртэл томруулна уу.',
        outside: 'Sentinel-2 хавтангууд зөвхөн өмнөд өргөргийн 80°-аас хойд өргөргийн 84° хүртэл хамардаг.',
        error: 'Зургийн индексийг уншиж чадсангүй.',
        retry: 'Дахин оролдох',
        searching_one: '{{count}} хавтанд хайж байна…',
        searching_other: '{{count}} хавтанд хайж байна…',
        empty: 'Тохирох зураг алга. Илүү их үүлшил эсвэл урт хугацааг зөвшөөрнө үү.',
        layerError: 'Зургийг харуулж чадсангүй.',
      },
    },
    wms: {
      menuItem: 'WMS / WMTS үйлчилгээ нэмэх…',
      title: 'WMS / WMTS үйлчилгээ нэмэх',
      serviceUrl: 'Үйлчилгээний URL',
      serviceUrlPlaceholder: 'https://example.org/geoserver/wms',
      loadLayers: 'Давхаргуудыг ачаалах',
      loading: 'Ачаалж байна…',
      urlHint: 'WMS эсвэл WMTS-ийн GetCapabilities URL, эсвэл {z}/{x}/{y} агуулсан XYZ хавтангийн загвар',
      insecureUrlHint: 'Энэ үйлчилгээ http ашиглаж байна: энэ https хуудсан дээр хөтөч хавтангуудыг хаах магадлалтай',
      layersCount: '{{count}} давхарга',
      layersCount_one: '{{count}} давхарга',
      layersCount_other: '{{count}} давхарга',
      webMercatorSupported: 'Web Mercator дэмжигдсэн',
      webMercatorMissing: 'Web Mercator-т давхарга алга',
      truncated: 'зөвхөн эхний {{max}} давхаргыг харуулав',
      xyzSummary: 'XYZ хавтангийн загвар · capabilities шаардлагагүй',
      layersToAdd: 'Нэмэх давхаргууд',
      layerNotWebMercator: 'Web Mercator-т боломжгүй',
      addAs: 'Дараах байдлаар нэмэх',
      addAsOverlay: 'Давхцуулах давхарга',
      addAsOverlayDescription: 'Суурь газрын зургийн дээр харагдана, «Давхаргууд» табд',
      addAsBaseMap: 'Суурь газрын зураг',
      addAsBaseMapDescription: 'Суурь газрын зургийг орлоно, «Суурь газрын зураг» цэсэнд',
      displayName: 'Харагдах нэр',
      displayNameMultiple: 'Давхарга бүр өөрийн гарчгийг хадгална',
      imageFormat: 'Зургийн формат',
      formatPng: 'PNG (тунгалаг)',
      formatJpeg: 'JPEG (жижиг хэмжээтэй)',
      opacity: 'Тунгалаг бус байдал',
      attribution: 'Эх сурвалж',
      whoSeesIt: 'Хэн харах вэ',
      scopeSurvey: 'Энэ судалгааны бүх хүн',
      scopeUser: 'Зөвхөн би',
      submitOverlays: 'Давхцуулах давхарга нэмэх ({{count}})',
      submitOverlays_one: 'Давхцуулах давхарга нэмэх ({{count}})',
      submitOverlays_other: 'Давхцуулах давхарга нэмэх ({{count}})',
      submitBaseMaps: 'Суурь газрын зураг нэмэх ({{count}})',
      submitBaseMaps_one: 'Суурь газрын зураг нэмэх ({{count}})',
      submitBaseMaps_other: 'Суурь газрын зураг нэмэх ({{count}})',
      removeSelectedBaseMap: 'Сонгосон хувийн суурь газрын зургийг хасах',
      hiddenForSession:
        'Газрын зургийг дахин нээх хүртэл давхаргыг нуув: бүгдэд хуваалцсан давхаргыг зөвхөн судалгааг засварлах эрхтэй хүмүүс хасах боломжтой',
      errors: {
        fetchLayersFailed: 'Хувийн газрын зургийн давхаргуудыг ачаалж чадсангүй',
        loadFailed: 'Энэ үйлчилгээний давхаргуудыг ачаалж чадсангүй',
        saveFailed: 'Давхаргуудыг хадгалж чадсангүй',
        removeFailed: 'Давхаргыг хасаж чадсангүй',
      },
    },
    toolbarLabel: 'Газрын зургийн хэрэгслүүд',
    menus: {
      baseMap: 'Суурь зураг',
      addData: 'Өгөгдөл нэмэх',
      display: 'Харагдац',
      imagery: 'Хиймэл дагуулын зураг',
      tools: 'Хэрэгслүүд',
    },
    addData: {
      uploadFile: 'KML, KMZ эсвэл Shapefile байршуулах…',
    },
    display: {
      showLocationMarkers: 'Байршлын тэмдэглэгээ',
      showMarkersLabels: 'Тэмдэглэгээний шошго',
      showUtmGrid: 'UTM тор',
      imageInterpretation: 'Зургийн тайлал',
      showSamplingPolygon: 'Түүвэрлэх олон өнцөгт',
      showControlPoints: 'Хяналтын цэгүүд',
      showPlotReferencePoint: 'Талбайн лавлах цэг',
    },
    tools: {
      measureDistance: 'Зай хэмжих',
    },
    quick: {
      zoomToData: 'Өгөгдөл рүү томруулах',
      fullScreen: 'Бүтэн дэлгэц',
      exitFullScreen: 'Бүтэн дэлгэцээс гарах',
      noDataToZoom: 'Газрын зураг дээр томруулах өгөгдөл алга',
    },
    search: {
      label: 'Газрын зургаас хайх',
      placeholderFull: 'Бичлэгийн түлхүүр эсвэл координат',
      placeholderCompact: 'Координат',
      goTo: '{{coordinates}} руу очих',
      invalidCoordinates: 'Координат хүрээнээс гадуур байна',
      noMatch: 'Тохирох бичлэг эсвэл координат алга',
      coordinatesHint: 'Координат оруулна уу, жишээ нь 41.9, 12.5',
    },
    rail: {
      label: 'Газрын зургийн самбарууд',
      close: 'Самбарыг хураах',
      resize: 'Самбарын хэмжээг өөрчлөх',
      tabs: {
        layers: 'Давхаргууд',
        records: 'Бичлэгүүд',
        legend: 'Тайлбар',
      },
      titles: {
        records: 'Газрын зураг дээрх бичлэгүүд',
      },
      recordsEmpty: 'Бичлэгүүдийг жагсаахын тулд судалгааны өгөгдлийн давхаргыг харуулна уу',
    },
    layers: {
      noSurveyData: 'Энэ судалгаанд газрын зураг дээр харуулах өгөгдөл алга',
      groups: {
        custom: 'Өөрийн (WMS / WMTS)',
        scenes: 'Sentinel-2 зургууд',
        uploaded: 'Байршуулсан файлууд',
      },
      opacity: '{{name}}: тунгалаг байдал',
      remove: '{{name}}: устгах',
    },
    legend: {
      marker: 'Бичлэгийн байршил',
      cluster: 'Ойролцоох бичлэгүүдийн бүлэг',
      samplingPolygon: 'Түүвэрлэх олон өнцөгт',
      utmGrid: 'UTM тор',
      addedLayers: 'Нэмсэн давхаргууд',
    },
    status: {
      changeNotation: 'Тэмдэглэгээг өөрчлөхийн тулд товшино уу',
      notations: {
        latLon: 'Өргөрөг, Уртраг',
        dms: 'ГМС',
        utm: 'UTM',
      },
      zoom: 'Томруулалт',
      scale: 'Масштаб',
      recordsInView_one: '{{count}} бичлэг харагдаж байна',
      recordsInView_other: '{{count}} бичлэг харагдаж байна',
    },
    upload: {
      unsupported: 'Дэмжигдээгүй файл: KML, KMZ, zip-ээр шахсан Shapefile эсвэл GeoJSON файл сонгоно уу',
      tooLarge: 'Файл хэт том байна: хамгийн ихдээ {{maxSize}} МБ',
      error: 'Файлыг уншиж чадсангүй: {{details}}',
    },
    measure: {
      measureArea: 'Талбай хэмжих',
      barLabel: 'Хэмжилт',
      modes: {
        distance: 'Зай',
        area: 'Талбай',
      },
      hint: 'Цэг нэмэхийн тулд товшиж, дуусгахын тулд давхар товшино уу',
      units: 'Нэгж',
      unitOptions: {
        auto: 'Автомат',
        m: 'Метр (м)',
        km: 'Километр (км)',
        m2: 'Квадрат метр (м²)',
        ha: 'Гектар (га)',
        km2: 'Квадрат километр (км²)',
      },
      unitSymbols: {
        m: 'м',
        km: 'км',
        m2: 'м²',
        ha: 'га',
        km2: 'км²',
      },
      perimeter: 'Периметр {{value}}',
      done: 'Болсон',
    },
    screenshot: {
      quickButton: 'Дэлгэцийн зураг',
      title: 'Газрын зургийн дэлгэцийн зураг',
      capture: 'Авах хэсэг',
      captureView: 'Одоогийн харагдац',
      capturePlot: 'Талбайд тааруулах',
      include: 'Оруулах',
      includeData: 'Тэмдэглэгээ ба хэмжилт',
      includeScale: 'Масштабын шугам ба хойд зүгийн сум',
      includeStamp: 'Талбай, огноо, координат, суурь газрын зураг',
      saveTo: 'Хадгалах газар',
      targetRecord: 'Талбайн бичлэгт хавсаргах',
      targetRecordHint: 'Зургийн шинж чанарт хадгална',
      targetFile: 'Зөвхөн татах',
      targetFileHint: 'Энэ компьютер дээрх PNG файл',
      plot: 'Талбайн бичлэг',
      attribute: 'Зургийн шинж чанар',
      fileName: 'Файлын нэр',
      mobileNote:
        'Зөвхөн талбайн зургийн шинж чанарууд жагсаагдана. Хээрийн багууд бичлэгийг төхөөрөмждөө татсаны дараа энэ зургийг Arena Mobile-д харна.',
      noPlots:
        'Газрын зургийн харагдац дээр талбай алга. Зургийг талбайн бичлэгт хавсаргахын тулд «Давхаргууд» табаас байршлын давхарга харуулж, газрын зургийг талбай руу шилжүүлнэ үү.',
      noImageAttributes:
        'Энэ талбайд дэлгэцийн зураг хадгалахыг зөвшөөрсөн засварлах боломжтой зургийн шинж чанар алга (маягт зохиогч хэсэгт «Газрын зургийн харагдац дахь дэлгэцийн зургийг хадгалахыг зөвшөөрөх»-ийг идэвхжүүлнэ үү).',
      previewLoading: 'Урьдчилан харагдацыг бэлтгэж байна…',
      previewAlt: 'Газрын зургийн дэлгэцийн зургийн урьдчилан харагдац',
      alsoDownload: 'Мөн татах',
      downloadPng: 'PNG татах',
      saving: 'Хадгалж байна…',
      replace: 'Солих',
      keep: 'Одоогийн зургийг үлдээх',
      confirmReplace: 'Энэ шинж чанарт «{{fileName}}» зураг аль хэдийн байна. Дэлгэцийн зургаар солих уу?',
      saved:
        'Дэлгэцийн зургийг {{plot}} › {{attribute}}-д хадгаллаа. Хээрийн багууд дараагийн бичлэг татахдаа үүнийг авна.',
      savedPending:
        'Дэлгэцийн зургийг {{plot}}-д илгээлээ. Бичлэг шинэчлэгдэж байна: хэсэг хугацааны дараа шалгана уу.',
      notices: {
        mapHidden:
          'Энэ дэлгэц дээр газрын зураг харагдахгүй байна. Хажуугийн самбарыг хааж эсвэл цонхыг томруулаад дахин оролдоно уу.',
        tilesMissing: 'Орхигдсон газрын зургийн хавтан (тэдгээрийн сервер зөвшөөрөөгүй эсвэл ачаалагдаагүй): {{count}}',
        equalEarth:
          'Equal Earth суурь газрын зургийг авах боломжгүй. «Суурь газрын зураг» цэснээс өөр суурь газрын зураг сонгоно уу.',
      },
      errors: {
        captureFailed: 'Газрын зургийг авч чадсангүй: {{details}}',
        cannotEditRecord: 'Та энэ бичлэгийг засах эрхгүй (эсвэл судалгаа нийтлэгдээгүй).',
        fileTooLarge: 'Зургийн хэмжээ {{size}} МБ байна, энэ шинж чанарт зөвшөөрөгдөх {{limit}} МБ-аас их байна.',
        quotaExceeded: 'Энэ судалгаанд файл хадгалах хангалттай сул зай алга.',
        plotNotFound: 'Бичлэгээс талбай олдсонгүй. Устгагдсан байж магадгүй.',
        saveFailed: 'Дэлгэцийн зураг хадгалагдсангүй: {{details}}',
        fileNameRequired: 'Файлын нэр оруулна уу.',
        rowNotConfirmed:
          'Зурагт зориулсан шинэ мөр цагтаа баталгаажаагүй тул дэлгэцийн зураг хадгалагдсангүй. Дахин оролдохоосоо өмнө бичлэгийг шалгана уу.',
        notApplicable: 'Зургийг нэмэх боломжгүй: энэ талбайд шинж чанар хамаарахгүй.',
        clearsOtherValues:
          'Дэлгэцийн зураг хадгалагдсангүй: нэмбэл бичлэгийн бусад талбарын утга устах болно. Оронд нь бичлэгийн редактороос нэмнэ үү.',
      },
    },
  },

  samplingPolygonOptions: {
    circle: 'Дугуй',
    controlPointOffsetEast: 'Лавлах цэгийн зүүн зүгт шилжилт (м)',
    controlPointOffsetNorth: 'Лавлах цэгийн хойд зүгт шилжилт (м)',
    lengthLatitude: 'Өргөргийн урт (м)',
    lengthLongitude: 'Уртрагийн урт (м)',
    numberOfControlPoints: 'Хяналтын цэгийн тоо',
    numberOfPointsEast: 'Зүүн зүгт хяналтын цэгийн тоо',
    numberOfPointsNorth: 'Хойд зүгт хяналтын цэгийн тоо',
    offsetEast: 'Зүүн зүгт шилжилт (м)',
    offsetNorth: 'Хойд зүгт шилжилт (м)',
    radius: 'Радиус (м)',
    rectangle: 'Тэгш өнцөгт',
    samplingPolygon: 'Түүвэрлэх олон өнцөгт',
    shape: 'Хэлбэр',
  },

  surveysView: {
    chains: 'Гинжүүд',
    confirmUpdateSurveyOwner: `Судалгаа "{{surveyName}}"-ийн эзэмшигчийг "{{ownerName}}" болгож өөрчлөх үү?`,
    cycles: 'Мөчлөгүүд',
    datePublished: 'Нийтэлсэн огноо',
    editUserExtraProps: 'Хэрэглэгчийн нэмэлт шинж чанаруудыг засах',
    editUserExtraPropsForSurvey: 'Судалгаа "{{surveyName}}"-ийн хэрэглэгчийн нэмэлт шинж чанаруудыг засах',
    filter: 'Шүүх',
    filterPlaceholder: 'Нэр, шошго эсвэл эзэмшигчээр шүүх',
    languages: 'Хэлнүүд',
    nodes: 'Зангилаанууд',
    noSurveysMatchingFilter: 'Заасан шүүлтүүрт тохирох судалгаа байхгүй',
    onlyOwn: 'Зөвхөн өөрийн судалгаанууд',
    records: 'Бичлэгүүд',
    recordsCreatedWithMoreApps: 'Илүү олон програмаар үүсгэсэн бичлэгүүд:',
    status: {
      published: 'Нийтэлсэн',
      draft: 'Ноорог',
      'published-draft': 'Нийтэлсэн/Ноорог',
    },
  },
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Хүлээн авсан',
      CREATED: 'Хүлээгдэж байна',
      SELF_REGISTERED: 'Өөрөө бүртгүүлсэн',
    },
    acceptedBy: 'Зөвшөөрсөн',
    dateAccepted: 'Зөвшөөрсөн огноо',
    createdSurvey: 'Үүсгэсэн судалгаа',
    registrationComplete: 'Бүртгэл дууссан',
    acceptRequest: {
      accept: 'Хүлээн авах',
      acceptRequestAndCreateSurvey: 'Хүсэлтийг хүлээн авч судалгаа үүсгэх',
      confirmAcceptRequestAndCreateSurvey:
        '**{{email}}**-ийн хандалтын хүсэлтийг **{{role}}**-ын хувиар хүлээн авч, **{{surveyName}}** гэсэн шинэ судалгаа үүсгэх үү?',
      error: 'Хандалтын хүсэлтийг хүлээн авахад алдаа гарлаа: {{error}}',
      requestAcceptedSuccessfully: 'Хандалтын хүсэлтийг амжилттай хүлээн авлаа. $t(common.emailSentConfirmation)',
      surveyLabelInitial: '(Судалгааны нэр, шошгыг шаардлагатай бол өөрчлөх)',
      surveyName: 'Судалгааны нэр',
      newSurvey: 'Шинэ судалгаа',
      requestDetails: 'Хүсэлтийн дэлгэрэнгүй',
      template: 'Загвар',
    },
  },
  userView: {
    scale: 'Хэмжээс',
    rotate: 'Эргүүлэх',
    dragAndDrop: 'Зургийг дээр нь чирж оруулах эсвэл',
    upload: 'байршуулахын тулд энд дарна уу',
    remove: 'Профайл зургийг устгах уу?',
    sendNewInvitation: 'Шинэ урилга илгээх',
    removeFromSurvey: 'Судалгаанаас хасах',
    confirmRemove: 'Та {{user}}-г {{survey}} судалгаанаас хасахдаа итгэлтэй байна уу?',
    removeUserConfirmation: 'Хэрэглэгч {{user}} нь {{survey}} судалгаанаас хасагдсан',
    maxSurveysUserCanCreate: 'Хэрэглэгчийн үүсгэх боломжтой хамгийн их судалгааны тоо',
    preferredUILanguage: {
      label: 'Хэрэглэгчийн интерфэйсийн хүссэн хэл',
      auto: 'Автоматаар илрүүлсэн ({{detectedLanguage}})',
    },
    newPassword: 'Нууц үг',
    confirmPassword: 'Нууц үгээ баталгаажуулах',
    manageTwoFactorDevices: {
      label: '2FA удирдах',
      title: 'Хоёр хүчин зүйлийн баталгаажуулалтын төхөөрөмжүүдийг удирдах',
    },
  },
  userPasswordChangeView: {
    changingPasswordForUser: 'Хэрэглэгчийн нууц үг солих: {{user}}',
    oldPassword: 'Хуучин нууц үг',
    newPassword: 'Шинэ нууц үг',
    confirmPassword: 'Шинэ нууц үгээ баталгаажуулах',
    changePassword: 'Нууц үг солих',
    passwordChangedSuccessfully: 'Нууц үг амжилттай солигдлоо!',
    notAuthorizedToChangePasswordOfAnotherUser: 'Та өөр хэрэглэгчийн нууц үгийг солих эрхгүй байна',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Хэрэглэгч {{email}}-г Систем Администратороор урих уу?',
    confirmInviteSystemAdmin_other: 'Хэрэглэгч {{email}}-г Систем Администратороор урих уу?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `{{skppedEmailsCount}} хаяг алгассан (тэдгээр нь энэ судалгаанд өмнө нь уригдсан байсан): {{skippedEmails}}`,
    invalidEmailsWarning:
      '{{emails}} имэйл хаягт хүрч чадсангүй, энэ хаяг байхгүй байж магадгүй. Үүнийг доорх жагсаалтад үлдээсэн: засах эсвэл устгаад дахин урьж үзнэ үү.',
    invalidEmailsWarning_other:
      '{{emails}} имэйл хаягуудад хүрч чадсангүй, эдгээр хаяг байхгүй байж магадгүй. Тэдгээрийг доорх жагсаалтад үлдээсэн: засах эсвэл устгаад дахин урьж үзнэ үү.',
    groupPermissions: {
      label: 'Эрхүүд',
      systemAdmin: `
        <li>Системийн бүрэн хандалтын эрх</li>`,
      surveyManager: `
        <li>Судалгаанууд:
          <ul>
            <li>үүсгэх</li>
            <li>хувилах</li>
            <li>өөрийн судалгааг засах</li>
            <li>өөрийн судалгааг устгах</li>
          </ul>
        </li>
        <li>Хэрэглэгчид:
          <ul>
            <li>өөрийн судалгаанд хэрэглэгч урих</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Судалгаанууд:
          <ul>
            <li>хувилах</li>
            <li>өөрийн судалгааг засах</li>
            <li>өөрийн судалгааг устгах</li>
          </ul>
        </li>
        <li>Хэрэглэгчид:
          <ul>
            <li>өөрийн судалгаанд хэрэглэгч урих</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Судалгаанууд:
          <ul>
            <li>өөрийн судалгааг засах</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Өгөгдөл:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
            <li>Газрын зургийн хэрэгсэлд хандах</li>
          </ul>
        </li>
        <li>Шинжилгээ:
          <ul>
            <li>бүх хэрэгсэлд бүрэн хандалтын эрх</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Өгөгдөл:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(userInviteView.groupPermissions.dataEditorData)
        <li>өгөгдлийн баталгаажуулалтын хэрэгсэлд хандах</li>
        <li>бичлэгүүдийг "Шинжилгээ" үе шат руу илгээх</li>`,
      dataEditor: `
        <li>Өгөгдөл:
          <ul>$t(userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>шинэ бичлэг нэмэх (өөрийн судалгаанууд)</li>
        <li>одоо байгаа бичлэгүүдийг засах (өөрийн судалгаанууд)</li>
        <li>бичлэгүүдийг "Цэвэрлэгээ" үе шат руу илгээх</li>`,
      surveyGuest: `
        <li>Өгөгдөл:
          <ul>
            <li>бичлэгүүдийг харах (өөрийн судалгаанууд), засах эрхгүй</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Мессеж (заавал биш)',
    messageInfo: `Мессеж нь хэрэглэгч рүү илгээгдсэн имэйлд харагдана.
Энэ нь энгийн текст эсвэл Markdown хэл байж болно (https://www.markdownguide.org).`,
    sendInvitation: 'Урилга илгээх',
    surveyNotPublishedWarning: `**Анхааруулга**: судалгаа нийтлэгдээгүй байна.
      Хэрэглэгчдийг зөвхөн ***$t(auth:authGroups.systemAdmin.label)*** болон ***$t(auth:authGroups.surveyAdmin.label)*** үүргээр урих боломжтой.
      Хэрэв та өөр үүрэгтэй хэрэглэгчдийг урихыг хүсвэл эхлээд судалгаагаа нийтлэх хэрэгтэй.`,
    typeEmail: 'Имэйл хаягийг бичээд, Нэмэх товчийг дарна уу',
  },
  user: {
    mapApiKeys: {
      title: 'Газрын зураг API түлхүүрүүд',
      mapProviders: {
        planet: 'Планет',
      },
      keyIsCorrect: 'Энэ API түлхүүр хүчинтэй',
      keyIsNotCorrect: 'Энэ API түлхүүр ХҮЧИНГҮЙ',
    },
    title: 'Цол',
    titleValues: {
      mr: 'Ноён',
      ms: 'Хатагтай',
      preferNotToSay: 'Хэлэхгүй байхыг хүсэж байна',
    },
  },
  chainView: {
    baseUnit: {
      confirmDelete:
        'Суурь нэгжийг устгаснаар та бүх "талбай дээр суурилсан хувьсагч" сонголтуудыг болино. Үргэлжлүүлэх үү?',
    },
    downloadSummaryJSON: 'Хураангуй татах (JSON)',
    mauFile: {
      upload: 'MAU.zip байршуулах',
      download: 'MAU.zip татах',
      delete: 'MAU.zip устгах',
      confirmCycleAssociation: 'MAU.zip файл нь одоогийн мөчлөгтэй ({{cycle}}) холбогдоно. Үргэлжлүүлэх үү?',
      confirmReplace: 'Энэ хэлхээнд MAU.zip файл аль хэдийн байршуулагдсан байна. Үүнийг солих уу?',
      confirmDelete: 'Энэ хэлхээнд байршуулсан MAU.zip файлыг устгах уу?',
      uploadComplete: 'MAU.zip файл амжилттай байршуулагдлаа',
      deleteComplete: 'MAU.zip файл устгагдлаа',
      invalidFileExtension: '.zip файл сонгоно уу',
    },
    phase1Category: '1-р үе шатны ангилал',
    phase1CategoryInfo: '1-р үе шатны түүврийг агуулсан ангиллыг сонгоно уу.',
    phase2JoinEntity: {
      label: 'Холболтын объект (2-р үе шат)',
      info: 'Суурь нэгжийг 1-р үе шатны ангилалтай холбоход ашиглах объект: суурь нэгж өөрөө, эсвэл түүний эцэг объектуудын аль нэг.',
    },
    phase2AsSamplingPointData: {
      label: 'Sampling Point Data холбоосыг ашиглан холбох',
      info: '2-р үе шатны объектын түлхүүр(үүд) нь 1-р үе шатанд ашигласантай ижил Sampling Point Data хүснэгтээс уншигдана.',
    },
    phase1JoinAttribute: {
      label: 'Холболтын шинж чанар (1-р үе шат)',
      info: '$t(chainView.phase1Category) хүснэгтийн баганыг (нэмэлт шинж чанар эсвэл "code") 2-р үе шатны холболтын объекттой холбоход ашиглана.',
    },
    phase2JoinAttribute: {
      label: 'Холболтын шинж чанар (2-р үе шат)',
      info: '1-р үе шатны хүснэгттэй холбохын тулд 2-р үе шатны объектын шинж чанарыг сонгоно уу; түүний утгыг өмнөх 1-р үе шатны холболтын шинж чанартай харьцуулна.',
    },
    formLabel: 'Боловсруулах гинжийн шошго',
    formName: 'Боловсруулах гинжийн нэр',
    nameDuplicateNotSaved:
      '"{{name}}" нэрийг өөр боловсруулах гинж ашиглаж байгаа тул хадгалагдаагүй: засварлагчаас гарахаас өмнө өөрчилнө үү.',
    createChain: {
      dialogTitle: 'Шинэ боловсруулах гинж',
    },
    basic: 'Үндсэн',
    records: 'Бичлэгүүд',
    recordsInStepCount: '{{step}}: {{recordsCount}}',
    submitOnlyAnalysisStepDataIntoR: 'Зөвхөн шинжилгээний алхамын өгөгдлийг RStudio руу илгээх',
    submitOnlySelectedRecordsIntoR: 'Зөвхөн сонгогдсон бичлэгүүдийг RStudio руу илгээх',
    includeEntitiesWithoutData: 'Өгөгдөлгүй объектуудыг оруулах',
    cannotStartRStudio: {
      common: 'RStudio-г эхлүүлэх боломжгүй',
      noRecords: '$t(chainView.cannotStartRStudio.common): илгээх бичлэг байхгүй',
      surveyNotPublished: '$t(chainView.cannotStartRStudio.common): эхлээд судалгааг нийтлэх',
    },
    nonResponseBiasCorrection: 'Хариу өгөхгүй байх хазайлт засварлах',
    nonResponseBiasCorrectionInfo: `Жинлэлтийн ангиллын тохируулгын аргыг хэрэгжүүлэхийн тулд 'design_psu' болон 'design_ssu'-г давхаргын ангиллын хүснэгтэд нэмэлт тоон шинж чанар болгон нэмнэ үү.`,
    pValue: 'P-утга',
    resultsBackFromRStudio: 'RStudio-оос үр дүнг буцааж уншсан',
    resultsBackFromRStudioInfo: `RStudio-д тооцоолсон үр дүнгийн шинж чанаруудыг Arena сервер рүү буцааж импортлох шаардлагатай бол энэ сонголтыг идэвхжүүлнэ үү.
Энэ үйл явц удаан байж болзошгүй.`,
    samplingDesign: 'Түүвэрлэлтийн загвар',
    samplingDesignDetails: 'Түүвэрлэлтийн загварын дэлгэрэнгүй мэдээлэл',
    samplingStrategyLabel: 'Түүвэрлэлтийн стратеги',
    samplingStrategy: {
      simpleRandom: 'Энгийн санамсаргүй түүвэрлэлт',
      systematic: 'Системчилсэн түүвэрлэлт',
      stratifiedRandom: 'Үечилсэн санамсаргүй түүвэрлэлт',
      stratifiedSystematic: 'Үечилсэн системчилсэн түүвэрлэлт',
      twoPhase: 'Хоёр үе шаттай түүвэрлэлт',
    },
    statisticalAnalysis: {
      header: 'Статистик шинжилгээ',
      entityToReport: 'Тайлагнах объект',
      entityWithoutData: 'Объект {{name}} өгөгдөлгүй байна',
      filter: 'Шүүлтүүр (R скрипт)',
      reportingMethod: 'Тайлагнах арга',
      reportingMethods: {
        dimensionsCombined: 'Хэмжээсүүдийг нэгтгэсэн',
        dimensionsSeparate: 'Хэмжээсүүдийг тусад нь',
      },
      reportingArea: 'Нийт тайлагнах талбай (га) (Заавал биш)',
      reportingAreaInfo: `Үечилсэн түүвэрлэлтийн хувьд үечилсэн шинж чанарын ангиллын хүснэгтэд давхаргуудын талбайг оруулна уу (баганын нэр 'area')`,
    },
    stratumAttribute: 'Үеийн шинж чанар',
    stratumAttributeInfo: 'Түүврийг давхаргад хуваахад ашиглах хувьсагчийг сонгоно уу.',
    stratumAttribute2ndPhaseInfo: `Эцсийн, дэлгэрэнгүй дэд түүврийг гаргаж авахаас өмнө 1-р үе шатны түүврийг дэд давхаргад хуваахад ашиглах хувьсагчийг сонгоно уу. Зөвхөн 1-р үе шатны ангиллын багана болж мөн орсон нэртэй атрибутууд харагдана.`,
    postStratificationAttribute: 'Дараах үечилсэн шинж чанар',
    areaWeightingMethod: 'Талбайн жинлэх арга',
    clusteringEntity: 'Бүлэглэх объект',
    clusteringEntityInfo: `Анхдагч түүврийн нэгжийг тодорхойлох объект. Тэмдэглэл: Энэ нь зөвхөн R survey багцын хүрээнд кластерийн шинжилгээнд ашиглагдана.`,
    clusteringOnlyVariances: 'Зөвхөн хэлбэлзэлд зориулсан бүлэглэлт',
    errorNoLabel: 'Гинж нь хүчинтэй шошготой байх ёстой',
    dateExecuted: 'Гүйцэтгэсэн огноо',
    deleteChain: 'Гинжийг устгах',
    deleteConfirm: `Энэ боловсруулах гинжийг устгах уу?
    
$t(common.cantUndoWarning)`,
    deleteComplete: 'Боловсруулах гинж устгагдсан',
    cloneFromAnotherSurvey: 'Өөр судалгаанаас хуулах',
    cloneFromAnotherSurveyDialog: {
      title: 'Өөр судалгаанаас гинжийг хуулах',
      sourceSurvey: 'Эх судалгаа',
      sourceChain: 'Эх гинж',
      entityCheck: 'Объектын нийцтэй байдал',
      entityMissing: 'зорилтот судалгаанд байхгүй',
      skipMissingEntities: 'Зорилтот судалгаанд байхгүй объектуудын шинжилгээний шинж чанаруудыг алгасах',
      noAnalysisAttributes: 'Энэ гинж шинжилгээний шинж чанаргүй байна',
      cloneComplete: 'Гинж амжилттай хуулагдсан',
      missingEntities: 'Хуулах боломжгүй: дараах объектууд зорилтот судалгаанд байхгүй байна: {{entities}}',
    },
    cannotSelectNodeDefNotBelongingToCycles: `Зангилааны тодорхойлолт "{{label}}" нь боловсруулах гинжийн бүх мөчлөгт хамаарахгүй тул сонгох боломжгүй.`,
    cannotSelectCycle:
      'Энэ мөчлөгийг сонгох боломжгүй, учир нь зарим зангилааны тодорхойлолтууд энэ мөчлөгт хамаарахгүй.',
    copyRStudioCode: `#### Та RStudio Сервер нээх гэж байна ####
##### ОК товчийг дарна уу, энэ командуудыг таны санах ойд хуулах болно. #####
###### RStudio Сервер нээгдэх болно; RStudio консол идэвхжсэн үед дараах мөрүүдийг хуулж гүйлгэж гинжийн кодыг импортлоно уу: ######
{{rStudioCode}}
`,
    copyRStudioCodeLocal: `#### RStudio руу боловсруулах гинж ####
###### ОК товчийг дарна уу, энэ командуудыг таны санах ойд хуулах болно. ######
###### Өөрийн машин дээр RStudio-г эхлүүлнэ үү (та 'rstudioapi' багц суулгасан байх ёстой). ######
###### RStudio консол идэвхжсэн үед дараах мөрүүдийг хуулж гүйлгэж гинжийн кодыг импортлоно уу: ######
{{rStudioCode}}
`,
    entities: {
      new: 'Виртуал объект',
    },
    reportingDataCategory: 'Тайлагнах өгөгдлийн ангиллын хүснэгтийн нэр',
    reportingDataAttribute: '{{level}}-д зориулсан шинж чанар',
    reportingDataTableAndJoinsWithAttributes: 'Тайлагнах өгөгдлийн хүснэгт болон шинж чанаруудтай нэгдэл',
    showSamplingAttributes: 'Түүвэрлэх шинж чанаруудыг харуулах',
  },
  instancesView: {
    title: '$t(appModules.instances)',
    terminate: 'Дуусгах',
    noSessionRunning: 'Ажиллаж буй RStudio сешн алга.',
    noSessionRunningHint: 'Боловсруулалтын гинжээс RStudio товчийг ашиглан эхлүүлнэ үү.',
  },
  chain: {
    quantitative: 'Тоон',
    categorical: 'Ангиллын',
    addQuantitative: 'Тоон шинж чанар нэмэх',
    addCategorical: 'Ангиллын шинж чанар нэмэх',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts:
      'объект болон түүнтэй холбоотой бүх үр дүнгийн хувьсагчид RStudio скриптүүдэд хасагдана',
    entityWithoutData: 'Объект {{name}} өгөгдөлгүй байна; $t(chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle: 'Объект {{name}} нь сонгогдсон мөчлөгт байхгүй; $t(chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Хүчингүй эсвэл хугацаа нь дууссан токен',
    },
  },
  itemsTable: {
    unused: 'Ашиглагдаагүй',
    noItemsAdded: 'Элемент нэмэгдээгүй',
    selectedItemsCount: '{{count}} элемент сонгогдсон',
    selectedItemsCount_other: '{{count}} элемент сонгогдсон',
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

  // ====== Common components
  expressionEditor: {
    and: 'БА',
    or: 'ЭСВЭЛ',
    group: 'Бүлэг ()',
    var: 'Хувьсагч',
    ancestorEntities: 'Өвөг объектууд',
    node: 'Зангилаа (шинж чанар эсвэл объект)',
    const: 'Тогтмол утга',
    call: 'Функц',
    operator: 'Оператор',

    geoCoordinateAtDistanceEditor: {
      coordinateAttributeOrigin: 'Эх координатын шинж чанар',
      distanceAttribute: 'Зайны шинж чанар',
      bearingAttribute: 'Азимутын шинж чанар',
    },

    areaOfInterestEditor: {
      areaOfInterest: 'Сонирхсон бүс',
      areasOfInterestNotDefined:
        'Сонирхсон бүс хараахан тодорхойлогдоогүй байна: Судалгааны мэдээлэл → Газрын зураг хэсэгт тодорхойлно уу',
    },
    coordinateAttribute: 'Координатын атрибут',
    coordinateAttributeWithPosition: 'Координат шинж чанар {{position}}',

    dateTimeDiffEditor: {
      firstDateAttribute: 'Эхний огнооны шинж чанар',
      firstTimeAttribute: 'Эхний цагийн шинж чанар',
      secondDateAttribute: 'Хоёр дахь огнооны шинж чанар',
      secondTimeAttribute: 'Хоёр дахь цагийн шинж чанар',
    },
    error: {
      selectOneVariable: 'Нэг хувьсагч сонгоно уу',
    },

    header: {
      editingExpressionForNodeDefinition: '"{{nodeDef}}"-ийн {{qualifier}} илэрхийллийг засах',
      editingFunctionForNodeDefinition: '"{{nodeDef}}"-ийн "{{functionName}}" функцийг засах',
    },

    qualifier: {
      'default-values': 'үндсэн утга',
      'default-values-apply-if': 'үндсэн утга хэрэглэх бол',
      'editable-if': 'хэрэв засварлах боломжтой бол',
      'max-count': 'хамгийн их тоо',
      'min-count': 'хамгийн бага тоо',
      'relevant-if': 'хэрэв хамааралтай бол',
      validations: 'баталгаажуулалтын дүрэм',
      'validations-apply-if': 'баталгаажуулалтын дүрэм хэрэглэх бол',
      'visible-if': 'хэрэв харагдах бол',
    },

    selectAFunction: 'Функц сонгох',

    valueType: {
      constant: 'Тогтмол',
      expression: 'Илэрхийлэл',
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
    title: 'Тайлбараас илэрхийлэл үүсгэх',
    hint: 'Илэрхийлэл юу хийх ёстойг энгийн үгээр тайлбарлана уу. AI үүнийг Arena-ийн синтакс руу хөрвүүлнэ. Үүсгэхийн тулд Ctrl+Enter дарна уу.',
    placeholder: 'жишээ нь: модны өндөр 0-ээс их, 200-аас бага байх ёстой',
    generate: 'Үүсгэх',
    generating: 'Үүсгэж байна…',
    use: 'Энэ илэрхийллийг ашиглах',
    useAnyway: 'Ямар ч байсан ашиглах',
    tryAgain: 'Өөр тайлбар оруулж үзэх',
    parseError:
      'Үүсгэсэн илэрхийллийг зөв задлан шинжилж чадсангүй: {{message}}. Та үүнийг хэрэглээд гараар засах эсвэл тайлбараа өөрөөр бичиж үзэх боломжтой.',
    explain: {
      title: 'Энэ илэрхийллийг тайлбарлах',
      thinking: 'AI-аас энэ илэрхийллийг тайлбарлахыг хүсэж байна…',
      error: 'Тайлбарыг авч чадсангүй: {{message}}',
      timeout: 'AI хариу өгөхөд хэт удлаа. Дахин оролдоно уу.',
    },
  },

  aiBatch: {
    translateTitle: 'AI: Шошгыг орчуулах',
    dataDictionaryTitle: 'AI: Талбарын тайлбар',
    preparing: 'Бэлтгэж байна…',
    progress: '{{total}} AI хүсэлтээс {{done}} нь дууссан',
    stop: 'Зогсоох',
    stopping: 'Зогсоож байна…',
    confirmStop: 'AI ажиллагааг зогсоох уу? Одоогоор гарсан үр дүн хадгалагдана.',
    keepRunning: 'Үргэлжлүүлэх',
    stoppedCancelled: '{{total}} AI хүсэлтээс {{done}}-ийн дараа зогслоо. Одоогоор гарсан үр дүн хадгалагдсан.',
    stoppedError:
      '{{total}} AI хүсэлтээс {{done}}-ийн дараа зогслоо ({{message}}). Одоогоор гарсан үр дүн хадгалагдсан.',
  },

  aiTranslation: {
    translateButton_one: 'Өөр {{count}} хэл рүү орчуулах',
    translateButton_other: 'Өөр {{count}} хэл рүү орчуулах',
    translateButton: 'Бусад хэл рүү орчуулах',
    success_one: '{{count}} хэл рүү орчууллаа. Хянаад хадгална уу.',
    success_other: '{{count}} хэл рүү орчууллаа. Хянаад хадгална уу.',
    success: 'Орчууллаа. Хянаад хадгална уу.',
    failed: 'Орчуулга амжилтгүй боллоо: {{message}}',
    sourceChanged: 'Орчуулж байх үед текст өөрчлөгдсөн тул орчуулгыг хэрэглээгүй.',
  },
  aiActivityLog: {
    title: 'Үйл ажиллагааны бүртгэлийн хураангуй',
    summarizeButton: 'Хураангуйлах',
    thinking: 'Үйл явдлуудыг нэгтгэж, AI-аас хураангуй хүсэж байна…',
    error: 'Хураангуйг авч чадсангүй: {{message}}',
  },

  aiEngine: {
    unavailableTitle: 'Боломжгүй',
    unavailable: {
      policyForbids: 'Судалгааны AI бодлого энэ өгөгдөлд энэ үйлчилгээ үзүүлэгчийг ашиглахыг зөвшөөрөхгүй.',
      notAvailable: 'Сонгосон AI үйлчилгээ үзүүлэгч одоогоор боломжгүй байна.',
      missingOnThisBrowser: 'Таны үндсэн үйлчилгээ үзүүлэгч өөр компьютер дээр байна.',
      notSetUp: 'AI үйлчилгээ үзүүлэгч тохируулаагүй байна. AI тохиргоонд нэмнэ үү.',
      invalidAddress:
        'Таны дотоод AI серверийн хаяг буруу байна (хэрэглэгчийн нэр, нууц үг, ? эсвэл # байж болохгүй). AI тохиргоондоо засна уу.',
    },
    localAddressInvalid: 'Хаягт хэрэглэгчийн нэр, нууц үг, ? эсвэл # байж болохгүй.',
    action: {
      retry: 'Дахин оролдох',
      changePolicy: 'Судалгааны AI бодлогыг өөрчлөх',
      openSettings: 'AI тохиргоог нээх',
    },
    consent: {
      title: 'Дотоод AI серверээ ашиглах уу?',
      destination: 'Энэ судалгааны хүсэлтүүд {{baseUrl}} ({{location}}) руу илгээгдэнэ.',
      destinationNoSurvey: 'Хүсэлтүүд {{baseUrl}} ({{location}}) руу илгээгдэнэ.',
      model: 'Загвар: {{modelId}}',
      continue: 'Үргэлжлүүлэх',
      chooseOther: 'Өөр үйлчилгээ үзүүлэгч сонгох',
      sends: 'Хүсэлт {{what}} илгээнэ.',
      revokeHint: 'Та Arena-д энэ сервер рүү хүсэлт илгээхийг зөвшөөрсөн.',
      revoke: 'Зөвшөөрлийг цуцлах',
      revoked: 'Зөвшөөрөл цуцлагдсан. Дараагийн хүсэлтээс өмнө Arena дахин асуух болно.',
    },
  },

  aiAnalysis: {
    area: 'Шинжилгээ',
    empty:
      'Судалгааны өгөгдлийн талаар асуугаарай: жишээлбэл, "Талбай тус бүрийн модны дундаж өндөр". Би Хайгч дээр нээх боломжтой асуулга санал болгоно.',
    mapLayerCard: {
      title: 'Газрын зургийн давхарга {{label}}',
      titleLocation: 'Газрын зураг дээрх байршил',
      search: 'Хайх: {{text}}',
      showOnMap: 'Газрын зураг дээр харуулах',
      missing: 'Энэ давхарга байхгүй болсон.',
      noPermission: 'Та энэ судалгааны газрын зургийг нээж чадахгүй.',
    },
    queryCard: {
      title: 'Асуулга {{queryId}}',
      columns: 'Баганууд',
      filter: 'Шүүлтүүр',
      openInExplorer: 'Хайгч дээр нээх',
      showAsChart: 'Графикаар харуулах',
      missing: 'Энэ асуулга байхгүй болсон.',
    },
    recordDataNotice: {
      message:
        'Энэ харилцан яриа бүртгэлийн өгөгдөл агуулж байна. Хиймэл оюуны дотоод сервертэй үргэлжлүүлэх эсвэл шинэ харилцан яриа эхлүүлнэ үү.',
      newConversation: 'Шинэ харилцан яриа',
    },
  },

  aiCleaning: {
    area: 'Цэвэрлэгээ',
    empty:
      'Баталгаажуулалтын алдаа эсвэл сэжигтэй утгын талаар асуугаарай. Би бүртгэлийн засварыг санал болгоно; та шалгаад хэрэгжүүлнэ.',
    rowAction: {
      askAssistant: 'Туслахаас асуух',
      question: 'Энэ утга яагаад буруу байна, үүнийг хэрхэн засах вэ?',
      busy: 'Туслах хараахан хариулж байна. Дуустал хүлээх эсвэл эхлээд зогсооно уу.',
    },
    card: {
      empty: '(хоосон)',
      newErrors: 'Энэ бүртгэлийн шинэ алдаа: {{count}}',
      applySelected: 'Сонгосныг хэрэгжүүлэх ({{count}})',
      retryFailed: 'Амжилтгүйг дахин оролдох ({{count}})',
      applying: 'Хэрэгжүүлж байна… {{done}} / {{total}}',
      counts: 'Хэрэгжсэн: {{applied}} · Зөрчил: {{conflict}} · Амжилтгүй: {{failed}}',
    },
    badge: {
      fixes: 'Алдааг засна',
      stillInvalid: 'Буруу хэвээр',
      noErrors: 'Алдаагүй',
    },
    result: {
      applied: 'Хэрэгжсэн',
      conflict: 'Хэрэгжээгүй: санал гаргаснаас хойш утга өөрчлөгдсөн',
      failed: 'Амжилтгүй: {{message}}',
      skipped: 'Алгассан',
    },
  },
  aiAssistant: {
    open: 'Хиймэл оюуны туслах',
    title: 'Хиймэл оюуны туслах',
    close: 'Хаах',
    resize: 'Самбарын хэмжээг өөрчлөх',
    providerChip: {
      answerWith: 'Хариулах үйлчилгээ үзүүлэгч',
      makeDefault: 'Үндсэн болгох',
      manage: 'Үйлчилгээ үзүүлэгчдийг удирдах…',
      none: 'Үйлчилгээ үзүүлэгч алга · Нэмэх',
      missing: 'Үндсэн үйлчилгээ үзүүлэгч энэ компьютер дээр байхгүй',
      removedNotice: 'Энэ ярианы үйлчилгээ үзүүлэгчийг устгасан. Үндсэн үйлчилгээ үзүүлэгчийг ашиглаж байна.',
      chooseAnother: 'Өөр үйлчилгээ үзүүлэгч сонгох',
      defaultFailed: 'Үндсэн үйлчилгээ үзүүлэгчийг өөрчилж чадсангүй: {{message}}',
      title: 'Энэ ярианы AI үйлчилгээ үзүүлэгч: {{name}}',
      isDefault: 'үндсэн',
    },
    tabs: {
      design: 'Загвар',
      help: 'Тусламж',
    },
    unavailable: {
      noSurvey: 'Энэ хэсгийг ашиглахын тулд судалгаа нээнэ үү.',
      policy: 'Судалгааны хиймэл оюуны бодлого тохируулсан үйлчилгээ үзүүлэгчийг зөвшөөрөхгүй байна.',
    },
    off: {
      message: 'Туслахын бүх боломж таны AI тохиргоонд унтраалттай байна.',
      hint: 'Профайлынхаа AI боломжууд хэсэгт ашиглах боломжуудаа асаана уу.',
      openSettings: 'AI тохиргоог нээх',
      loadFailed: 'Таны AI тохиргоог ачаалж чадсангүй. Дараа дахин оролдоно уу.',
    },
    menu: {
      label: 'Туслахын цэс',
      newConversation: 'Шинэ харилцан яриа',
      aiSettings: 'AI тохиргоо…',
      deleteAll: 'Бүх харилцан яриаг устгах…',
    },
    historyTitle: 'Харилцан ярианууд',
    newConversationTitle: 'Шинэ харилцан яриа',
    noSuggestions: 'Санал алга.',
    historyEmpty: 'Хадгалсан харилцан яриа алга.',
    historyKept: 'Судалгаа бүрийн сүүлийн {{count}} харилцан яриа таныг устгах хүртэл энэ хөтөчид хадгалагдана.',
    back: 'Буцах',
    deleteAllConfirm:
      'AI туслахтай хийсэн бүх харилцан яриагаа бүх судалгаа, бүх хэсэгт устгах уу? Үүнийг буцаах боломжгүй.',
    start: {
      suggestions: 'Санал',
      recent: 'Сүүлийн харилцан ярианууд',
      seeAll_one: '{{count}} харилцан яриаг харах',
      seeAll_other: 'Бүх {{count}} харилцан яриаг харах',
      seeAllSuggestions_one: '{{count}} саналыг харах',
      seeAllSuggestions_other: 'Бүх {{count}} саналыг харах',
    },
    searchConversations: 'Харилцан яриа хайх',
    historyNoMatch: 'Тохирох харилцан яриа алга.',
    deleteConversation: 'Харилцан яриаг устгах',
    deleteConversationConfirm: 'Энэ харилцан яриаг устгах уу? Үүнийг буцаах боломжгүй.',
    discardConfirm: 'Санал болгосон өөрчлөлтөөс татгалзах уу? Тэдгээр хэрэгжихгүй.',
    deleteConversationFailed: 'Харилцан яриаг устгаж чадсангүй.',
    deleteAllFailed: 'Харилцан яриануудыг устгаж чадсангүй.',
    day: {
      today: 'Өнөөдөр',
      yesterday: 'Өчигдөр',
      earlier: 'Өмнө',
    },
    sentData: {
      ariaLabel: 'Илгээх өгөгдөл: {{label}}',
      questions: {
        label: 'Зөвхөн асуулт',
        tooltip:
          'Зөвхөн таны асуултууд Arena-ийн гарын авлагын хэсгүүдийн хамт илгээгдэнэ. Судалгааны агуулга илгээгдэхгүй.',
      },
      schema: {
        label: 'Судалгааны бүтэц',
        tooltip: 'Судалгааны бүтэц илгээгдэнэ: нэгжүүд, шинж чанарууд, ангилал, шошго. Бичлэгийн өгөгдөл илгээгдэхгүй.',
      },
      data: {
        label: 'Бичлэгийн өгөгдөл',
        tooltip: 'Бичлэгийн өгөгдөл судалгааны бүтцийн хамт илгээгдэнэ.',
      },
    },
    emptyDesign:
      'Шинж чанар нэмэх, шошго эсвэл илэрхийлэл бичихийг надаас хүсээрэй. Би өөрчлөлтийг санал болгоно, та хэрэгжүүлнэ.',
    emptyHelp: 'Open Foris Arena-гийн талаар юу ч асуугаарай. Би хэрэглэгчийн гарын авлагаас хариулна.',
    placeholder: 'Мессежээ бичнэ үү…',
    send: 'Илгээх',
    stop: 'Зогсоох',
    retry: 'Дахин оролдох',
    stopped: 'Зогсоосон.',
    thinking: 'Бодол',
    thinkingActive: 'Бодож байна…',
    inMemoryOnly: 'Энэ хөтөч харилцан яриаг хадгалж чадахгүй: хуудсыг дахин ачаалахад алга болно.',
    context: {
      label: 'Энэ харилцан ярианы ашиглаж буй контекст',
      tokens: '{{used}} токен',
      tokensOfWindow: '{{used}} / {{window}} токен',
      assumed: '(таамагласан)',
      nearLimit: 'Хязгаарт ойртсон.',
      trimmed: 'Хуучин мессежүүдийг загварт илгээхээ больсон.',
    },
    missingTextsBatch: {
      start_one:
        '{{lang}} хэл дээр {{count}} текст дутуу байна. Би орчуулж байна: хадгалахаас өмнө та орчуулгыг хянана.',
      start_other:
        '{{lang}} хэл дээр {{count}} текст дутуу байна. Би тэдгээрийг {{size}}-аар багцалж орчуулж байна: энэ хэдэн минут үргэлжилж магадгүй. Хадгалахаас өмнө та орчуулгуудыг хянана.',
      summary: '{{lang}} хэл дээр дутуу текстүүдийн орчуулга',
      done_one: '{{count}} текст орчууллаа: картан дээр хянаад хэрэгжүүлнэ үү.',
      done_other: '{{count}} текст орчууллаа: картан дээр хянаад хэрэгжүүлнэ үү.',
      failed_one: '{{count}} текстийг орчуулж чадсангүй.',
      failed_other: '{{count}} текстийг орчуулж чадсангүй.',
      nothing: 'Орчуулах текст алга: дутуу текстүүд өөр ямар ч хэл дээр бөглөгдөөгүй байна.',
      categoryStart_one:
        '{{lang}} хэл дээр {{count}} ангиллын шошго дутуу байна. Би орчуулж байна: хадгалахаас өмнө та орчуулгыг хянана.',
      categoryStart_other:
        '{{lang}} хэл дээр {{count}} ангиллын шошго дутуу байна. Би тэдгээрийг {{size}}-аар багцалж орчуулж байна: энэ хэдэн минут үргэлжилж магадгүй. Хадгалахаас өмнө та орчуулгуудыг хянана.',
      categorySummary: '{{lang}} хэл дээр дутуу ангиллын шошгуудын орчуулга',
      progressTitle_one: '{{count}} текстийг {{lang}} хэл рүү орчуулж байна',
      progressTitle_other: '{{count}} текстийг {{lang}} хэл рүү орчуулж байна',
      categoryProgressTitle_one: '{{count}} ангиллын шошгыг {{lang}} хэл рүү орчуулж байна',
      categoryProgressTitle_other: '{{count}} ангиллын шошгыг {{lang}} хэл рүү орчуулж байна',
      minutesLeft: 'ойролцоогоор {{minutes}} мин үлдсэн',
      lessThanMinuteLeft: 'нэг минут хүрэхгүй үлдсэн',
      descriptionsStart_one:
        '{{count}} оруулгад тайлбар алга. Би {{lang}} хэл дээр бичиж байна: хадгалахаас өмнө та хянана.',
      descriptionsStart_other:
        '{{count}} оруулгад тайлбар алга. Би {{lang}} хэл дээр багцалж бичиж байна: энэ хэдэн минут үргэлжилж магадгүй. Хадгалахаас өмнө та тайлбаруудыг хянана.',
      descriptionsDone_one: '{{count}} тайлбар бичлээ: картан дээр хянаад хэрэгжүүлнэ үү.',
      descriptionsDone_other: '{{count}} тайлбар бичлээ: картан дээр хянаад хэрэгжүүлнэ үү.',
      descriptionsFailed_one: '{{count}} тайлбарыг бичиж чадсангүй.',
      descriptionsFailed_other: '{{count}} тайлбарыг бичиж чадсангүй.',
      descriptionsProgressTitle_one: '{{count}} оруулгын тайлбарыг бичиж байна',
      descriptionsProgressTitle_other: '{{count}} оруулгын тайлбарыг бичиж байна',
      descriptionsSummary: 'Тайлбаргүй оруулгуудын тайлбар',
      descriptionsNothing: 'Тайлбарлах оруулга алга: бүгд тайлбартай.',
    },
    tools: {
      survey_getOverview: 'Судалгааны бүтцийг уншлаа',
      nodeDef_get: '{{name}}-г харлаа',
      nodeDef_search: '"{{text}}"-г хайлаа',
      survey_getValidation: 'Дизайны алдааг шалгалаа',
      view_getCurrent: 'Одоогийн харагдацыг шалгалаа',
      conversation_setTitle: 'Харилцан ярианд гарчиг өглөө',
      expression_check: 'Илэрхийллийг шалгалаа',
      nodeDef_proposeCreate: 'Шинэ зүйлс бэлдлээ',
      nodeDef_proposeUpdate: 'Шинж чанарын өөрчлөлт бэлдлээ',
      labels_proposeSet: 'Шошго бэлдлээ',
      missingTexts_translate: '{{name}} хэл дээр дутуу текстүүдийг орчууллаа',
      missingTexts_translateRunning: '{{name}} хэл дээр дутуу текстүүдийг орчуулж байна',
      categoryItemLabels_translate: '{{name}} хэл дээр дутуу ангиллын шошгуудыг орчууллаа',
      categoryItemLabels_translateRunning: '{{name}} хэл дээр дутуу ангиллын шошгуудыг орчуулж байна',
      descriptions_write: 'Дутуу тайлбаруудыг бичлээ ({{name}})',
      descriptions_writeRunning: 'Дутуу тайлбаруудыг бичиж байна ({{name}})',
      expressions_proposeSet: 'Илэрхийлэл бэлдлээ',
      survey_listMissingTexts: 'Дутуу текстүүдийг жагсаалаа',
      categories_list: 'Ангиллуудыг жагсаалаа',
      taxonomies_list: 'Таксономуудыг жагсаалаа',
      docs_search: 'Гарын авлагаас "{{query}}"-г хайлаа',
      query_listEntities: 'Нэгжүүдийг жагсаалаа',
      category_findItems: 'Ангиллын зүйлсийг хайлаа',
      query_propose: 'Асуулга бэлдлээ',
      map_proposeLayer: 'Газрын зургийн давхарга бэлдлээ',
      query_count: 'Асуулгын мөрийг тоолов',
      query_run: 'Асуулга ажиллууллаа',
      records_countByStep: 'Бүртгэлийг алхмаар тоолов',
      records_countOverTime: 'Бүртгэлийг хугацаагаар тоолов',
      validation_summarize: 'Баталгаажуулалтын алдааг хураангуйлсан',
      validation_list: 'Баталгаажуулалтын алдааг жагсаасан',
      record_getValues: 'Бүртгэлийн утгыг уншсан',
      records_proposeEdits: 'Бүртгэлийн засвар бэлдсэн',
      categoryItems_listMissingLabels: 'Орчуулах ангиллын шошгыг жагсаасан',
      categoryItemLabels_proposeSet: 'Ангиллын шошго бэлдсэн',
      default: 'Хэрэгсэл ашиглалаа',
      failed: 'Амжилтгүй',
      interrupted: 'Тасалдсан',
    },
    card: {
      title: 'Санал болгож буй өөрчлөлт',
      stale: 'Энэ саналаас хойш судалгаа өөрчлөгдсөн.',
      reason: {
        nodeDefMissing: 'Энэ шинж чанар эсвэл нэгж байхгүй болсон.',
        valueChanged: 'Одоогийн утга энэ саналын эхэлсэн утгаас өөр байна.',
        parentMissing: 'Эцэг нэгж байхгүй болсон.',
        nameTaken: 'Энэ нэрийг өөр шинж чанар эсвэл нэгж ашиглаж байна.',
        alreadyExists: 'Энэ шинж чанар эсвэл нэгж аль хэдийн байна.',
        refMissing: 'Оноох ангилал эсвэл ангилал зүй байхгүй болсон.',
        itemMissing: 'Ангиллын энэ зүйл байхгүй болсон.',
        surveyDirty: 'Судалгаанд хадгалаагүй засвар байна.',
        surveyChanged: 'Энэ хооронд өөр судалгаа нээгдсэн.',
        dependencyNotApplied: 'Хэрэгжээгүй өөрчлөлтөөс хамаарна.',
        notSupported: 'Энэ төрлийн өөрчлөлтийг энд хэрэгжүүлэх боломжгүй.',
        missingResult: 'Сервер энэ өөрчлөлтөд хариу өгсөнгүй.',
      },
      applySelected: 'Сонгосныг хэрэгжүүлэх',
      applying: 'Хэрэгжүүлж байна… {{done}} / {{total}}',
      discard: 'Татгалзах',
      discarded: 'Татгалзсан.',
      applyFailed: 'Өөрчлөлтүүдийг хэрэгжүүлж чадсангүй: {{message}}',
      discardFailed: 'Саналыг татгалзаж чадсангүй: {{message}}',
      saveCurrentEditFirst: 'Эхлээд одоогийн засвараа хадгалах эсвэл цуцлана уу.',
      empty: '(хоосон)',
      yes: 'Тийм',
      no: 'Үгүй',
      newItem: 'Шинэ: {{type}}',
      categoryItem: 'Зүйл {{ref}} ({{level}})',
      replaces: 'Орлох',
      kind: {
        label: 'Шошго',
        description: 'Тайлбар',
      },
      changes_one: '{{count}} өөрчлөлт',
      changes_other: '{{count}} өөрчлөлт',
      more: '+ өөр {{count}}',
      reviewAll: 'Бүгдийг хянах ({{count}})',
      applyAll: 'Бүгдийг хэрэгжүүлэх',
      applySelectedCount: 'Сонгосныг хэрэгжүүлэх ({{count}})',
      confirm: {
        title: 'Бүгдийг хэрэгжүүлэхийг баталгаажуулах',
        text: 'Та хяналтыг нээгээгүй байна. Хэрэгжүүлэх өөрчлөлт: {{count}}',
        review: 'Эхлээд хянах',
        apply: 'Хэрэгжүүлэх ({{count}})',
        cancel: 'Цуцлах',
      },
      behaviourUnselected: 'Илэрхийлэл эсвэл шинж чанарын өөрчлөлтийг хянаж үзэх хүртэл сонгохгүй: {{count}}',
      review: {
        title: 'Санал болгосон өөрчлөлтийг хянах',
        search: 'Өөрчлөлт хайх',
        groupBy: 'Бүлэглэх',
        byEntity: 'Нэгж',
        byField: 'Өөрчлөлт',
        show: 'Харуулах',
        groups: 'Бүлгүүд',
        all: 'Бүгд ({{count}})',
        selected: 'Сонгосон ({{count}})',
        conflicts: 'Зөрчил ({{count}})',
        allChanges: 'Бүх өөрчлөлт',
        item: 'Зүйл',
        change: 'Өөрчлөлт',
        original: 'Эх бичвэр',
        current: 'Одоогийн',
        proposed: 'Санал болгосон',
        status: 'Төлөв',
        selectShown: 'Харагдаж буй өөрчлөлтийг сонгох',
        selectGroup: '{{name}}-г сонгох',
        selectedOf: '{{total}}-аас {{selected}} сонгосон',
        noMatch: 'Тохирох өөрчлөлт алга.',
        close: 'Хаах',
        discardAll: 'Бүгдийг цуцлах',
        categoryGroup: 'Ангилал {{name}}',
      },
      label: 'Шошго ({{lang}})',
      description: 'Тайлбар ({{lang}})',
      status: {
        applied: 'Хэрэгжсэн',
        conflict: 'Зөрчил',
        failed: 'Амжилтгүй',
        skipped: 'Алгассан',
      },
      props: {
        name: 'Нэр',
        key: 'Түлхүүр',
        multiple: 'Олон',
        readOnly: 'Зөвхөн унших',
        categoryUuid: 'Ангилал',
        taxonomyUuid: 'Таксоном',
      },
      expressionProps: {
        defaultValues: 'Анхдагч утга',
        applicable: 'Хамааралтай бол',
        validations: 'Шалгалт',
        visibleIf: 'Харагдах нөхцөл',
        editableIf: 'Засварлах нөхцөл',
      },
    },
    issues: {
      typeNotAllowed: 'Туслах {{type}} төрлийн зүйл үүсгэж чадахгүй.',
      parentNotFound: '{{name}} нэртэй нэгж байхгүй.',
      parentNotEntity: '{{name}} нь нэгж биш.',
      entityUnderTable: '{{name}} хүснэгтээр харагддаг тул нэгж нэмэх боломжгүй.',
      nodeDefNotFound: '{{name}} нэртэй зүйл байхгүй.',
      languageNotInSurvey: 'Судалгаанд {{lang}} хэл байхгүй.',
      entityMultipleChange: 'Нэгжийн "олон" тохиргоог маягтын дизайнераас өөрчилнө үү.',
      multipleWithDefaultValues: 'Анхдагч утгатай шинж чанар олон байж болохгүй.',
      multipleNotAllowed: '{{name}}-ийн «олон» тохиргоог энэ төрлийн элемент дээр ашиглах боломжгүй.',
      multipleEditDisabled:
        '{{name}}-ийн «олон» тохиргоог өөрчлөх боломжгүй (нийтлэгдсэн, түлхүүр, зөвхөн унших эсвэл хүснэгтэд байна).',
      keyNotAllowed: '{{name}} түлхүүр шинж чанар байж болохгүй.',
      keyEditDisabled:
        '{{name}}-ийн түлхүүр тохиргоог өөрчлөх боломжгүй (олон шинж чанартай эсвэл түлхүүрийн хязгаарт хүрсэн).',
      duplicateOperation: '{{name}}-ийн нэг шинж чанарыг хоёр удаа өөрчилж байна.',
      singleExpressionOnly: 'Энэ шинж чанар зөвхөн нэг илэрхийлэл хүлээн авна.',
      expressionEmpty: 'Илэрхийлэл хоосон байна.',
      rootEntity: 'Туслах үндсэн нэгжийг өөрчилж чадахгүй.',
      categoryNotFound: '{{name}} ангилал байхгүй байна.',
      refEditDisabled:
        '{{name}}-ийн ангилал эсвэл таксономыг өөрчлөх боломжгүй (нийтлэгдсэн, эсвэл өөр код шинж чанар үүнээс хамаардаг).',
      refHasParentCode:
        '{{name}} эцэг код шинж чанараас хамаардаг тул ангилалыг эндээс өөрчлөх боломжгүй. Дизайнераас өөрчилнө үү.',
      nodeDefInvalid: '{{name}} эдгээр өөрчлөлтөөр буруу болох тул түүний ямар ч өөрчлөлт хэрэгжихгүй.',
      expressionInvalid: 'Буруу илэрхийлэл: {{text}}',
    },
  },

  aiPolicy: {
    dataClass: {
      schema: 'судалгааны бүтцийг',
      data: 'бичлэгийн өгөгдлийг',
    },
    hostingClass: {
      onDevice: 'энэ төхөөрөмж рүү',
      orgHosted: 'байгууллагын сервер рүү',
      cloud: 'үүл рүү',
      unknown: 'үл мэдэгдэх AI үйлчилгээ рүү',
    },
    level: {
      off: 'Унтраалттай',
      onDevice: 'Энэ төхөөрөмж дээр',
      orgHosted: 'Байгууллагын сервер',
      cloud: 'Үүл',
    },
    blocked: {
      schema: {
        off: 'Энэ судалгааны AI бодлого судалгааны бүтцэд AI ашиглахыг зөвшөөрөхгүй.',
        onDevice: 'Энэ судалгааны AI бодлого судалгааны бүтцийг энэ төхөөрөмж дээр хадгална.',
        orgHosted: 'Энэ судалгааны AI бодлого судалгааны бүтцийг байгууллагын сервер дээр хадгална.',
      },
      data: {
        off: 'Энэ судалгааны AI бодлого бичлэгийн өгөгдөлд AI ашиглахыг зөвшөөрөхгүй.',
        onDevice: 'Энэ судалгааны AI бодлого бичлэгийн өгөгдлийг энэ төхөөрөмж дээр хадгална.',
        orgHosted: 'Энэ судалгааны AI бодлого бичлэгийн өгөгдлийг байгууллагын сервер дээр хадгална.',
      },
    },
    blockedByInstance: {
      schema: 'Энэ Arena суулгац судалгааны бүтцийг энэ AI үйлчилгээ рүү илгээхийг зөвшөөрөхгүй.',
      data: 'Энэ Arena суулгац бичлэгийн өгөгдлийг энэ AI үйлчилгээ рүү илгээхийг зөвшөөрөхгүй.',
    },
    openPolicyTab: 'AI бодлогыг нээх',
  },

  aiDataLocation: {
    cloud: 'Үүл',
    cloudWithProvider: 'Үүл · {{provider}}',
    orgHosted: 'Байгууллагын сервер',
    onDevice: 'Энэ төхөөрөмж дээр',
    onDeviceWithEngine: 'Энэ төхөөрөмж дээр · {{engine}}',
    orgHostedWithEngine: 'Байгууллагын сервер · {{engine}}',
    ariaLabel: 'Өгөгдөл боловсруулагдах газар: {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
