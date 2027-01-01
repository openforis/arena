// mn.js
export default {
  addChildTo: '{{nodeDefLabel}}-д нэмэх',
  addChildToTitle: '{{nodeDefLabel}}-д шинэ зангилаа нэмэх',
  addChildToTypes: {
    boolean: 'Логик',
    code: 'Код',
    coordinate: 'Координат',
    date: 'Огноо',
    decimal: 'Бутархай',
    geo: 'Байршил',
    entity: 'Объект',
    file: 'Файл',
    integer: 'Бүхэл',
    taxon: 'Ангилал',
    text: 'Текст',
    time: 'Цаг',
    // layout elements
    formHeader: 'Толгой',
  },
  aiTranslateLabels: 'AI: Шошгыг орчуулах',
  clone: `'{{nodeDefLabel}}' хуулах`,
  cloneFromAnotherSurvey: {
    title: 'Өөр судалгаанаас зангилааг хуулбарлах',
    expandToLoadNodes: 'Зангилааг ачаалахын тулд дэлгэнэ үү',
    loadingSurveyNodes: 'Судалгааны зангилааг ачаалж байна...',
    errorLoadingSurveyNodes: 'Судалгааны зангилааг ачаалахад алдаа гарлаа',
    noNodesAvailable: 'Зангилаа байхгүй байна',
    loadingSurveys: 'Судалгаануудыг ачаалж байна...',
    noSurveysAvailable: 'Судалгаа байхгүй байна',
    sourceNode: 'Эх зангилаа',
    targetEntityCurrentSurvey: 'Зорилтот нэгж (одоогийн судалгаа)',
  },
  completion: '{{percent}}% бөглөсөн',
  compressFormItems: `'{{nodeDefLabel}}'-н маягтын зүйлсийг шахах`,
  confirmClearNonApplicableValues: `Дараах талбарууд хамааралгүй болж, тэдгээрийн утгыг устгана:

{{nodeDefLabels}}

Үргэлжлүүлэх үү?`,
  confirmNodeDelete: 'Та энэ {{nodeDefType}} ({{nodeDefLabel}})-г устгахыг хүсч байгаадаа итгэлтэй байна уу?',
  confirmUpdateDependentEnumeratedEntities: `Хэрэв та үргэлжлүүлбэл, зарим тоологдсон объектууд ({{entityDefs}}) дахин тоологдох болно, 
тэдгээрт оруулсан одоо байгаа утгуудыг (хэрэв байгаа бол) устгана. 
Үргэлжлүүлэх үү?`,
  convert: `'{{nodeDefLabel}}' хөрвүүлэх`,
  copyPath: 'Замыг хуулах',
  delete: `'{{nodeDefLabel}}' устгах`,
  downloadPrintableDocument: 'Хэвлэх баримт бичиг татах (Word)',
  downloadPrintableDocumentPdf: 'Хэвлэх баримт бичиг татах (PDF)',
  edit: `'{{nodeDefLabel}}' засах`,
  exportLabels_csv: 'Шошгыг экспортлох (CSV)',
  exportLabels_xlsx: 'Шошгыг экспортлох (Excel)',
  formEditActions: {
    preview: 'Урьдчилан харах',
    previewDesktop: 'Урьдчилан харах (компьютер)',
    previewMobile: 'Урьдчилан харах (гар утас)',
    previewOptions: 'Урьдчилан харах сонголтууд',
  },
  formEntryActions: {
    confirmDemote: 'Та энэ бичлэгийг {{name}}-д буулгахыг хүсч байгаадаа итгэлтэй байна уу?',
    confirmPromote: `Та энэ бичлэгийг **{{name}}-д дэвшүүлэхийг** хүсч байгаадаа итгэлтэй байна уу? 
Та үүнийг дахин засах боломжгүй болно`,
    confirmPromoteWithErrors: `**Энэ бичлэг алдаатай байна**.  
$t(surveyForm:formEntryActions.confirmPromote)`,
    confirmDelete: 'Та энэ бичлэгийг устгахдаа итгэлтэй байна уу?\n\n$t(common.cantUndoWarning)',
    closePreview: 'Урьдчилан харахыг хаах',
    demoteTo: '{{stepPrev}}-д буулгах',
    promoteTo: '{{stepNext}}-д дэвшүүлэх',
    step: 'Алхам {{id}} ({{name}})',
  },
  hidePages: 'Хуудсыг нуух',
  importLabels: 'Шошгыг Excel эсвэл CSV-ээс импортлох',
  mobilePreview: {
    device: {
      phone: 'Утас',
      tablet: 'Таблет',
    },
    error: 'Гар утасны урьдчилсан харагдацыг ачаалахад алдаа гарлаа: {{error}}',
    differences: `**Бодит төхөөрөмж дээрх Arena Mobile-оос ялгаатай зүйлс**
- **Огноо ба цаг**: төхөөрөмжийн огноо/цаг сонгогчийн оронд текст талбарт бичнэ (DD/MM/YYYY, HH:mm)
- **Газрын зураг**: боломжгүй (газрын зургийн товч орлуулагч харуулна; офлайн болон PDF газрын зураг байхгүй)
- **Байршил**: хөтчөөс авна (ихэвчлэн төхөөрөмжийн GPS-ээс нарийвчлал багатай); гадаад GPS хүлээн авагч байхгүй
- **Зураг ба файл**: компьютерээс сонгоно; камераар авах болон зургийн байршил (EXIF) боломжгүй
- **Гар ба хөдөлгөөн**: дэлгэцийн гар болон шударга хөдөлгөөний оронд физик гар болон хулгана
- **Өгөгдөл**: зөвхөн санах ойд хадгалагдаж, дахин ачаалахад устна; бичлэгийн жагсаалт, синхрончлол, экспорт байхгүй`,
    note: 'Ноорог судалгаатай хөтөч дээр ажиллаж буй Arena Mobile-ийн ойролцоо харагдац.',
    orientation: {
      landscape: 'Хэвтээ',
      portrait: 'Босоо',
    },
    reload: 'Дахин ачаалах',
    title: 'Гар утасны урьдчилсан харагдац',
  },
  move: `'{{nodeDefLabel}}' зөөх`,
  movePageDown: 'Хуудсыг доош зөөх',
  movePageUp: 'Хуудсыг дээш зөөх',
  nodeDefBoolean: {
    labelValue: {
      trueFalse: {
        true: 'Үнэн',
        false: 'Худал',
      },
      yesNo: {
        true: 'Тийм',
        false: 'Үгүй',
      },
    },
  },
  nodeDefCode: {
    code: 'Код',
    label: 'Шошго',
    typeCodeOrLabel: 'Код эсвэл шошго бичих',
    option: 'Сонголт {{value}}',
  },
  nodeDefCoordinate: {
    coordinate: 'Координат',
    latLong: 'Өргөрөг, Уртраг',
    srs: 'SRS',
    x: 'X',
    y: 'Y',
    showOnMap: 'Газрын зураг дээр харуулах',
    accuracy: 'Нарийвчлал',
    altitude: 'Өндөр',
    altitudeAccuracy: 'Өндрийн нарийвчлал',
  },
  nodeDefEditFormActions: {
    columns: 'Баганууд',
    confirmConvert: 'Атрибут "{{name}}"-г "{{toType}}"-д хөрвүүлэх үү?',
    confirmDelete:
      'Та энэ зангилааны тодорхойлолтыг: {{ name }} бүрмөсөн устгахыг хүсч байгаадаа итгэлтэй байна уу?\n\nБуцаах боломжгүй анхааруулга',
  },
  nodeDefEntityForm: {
    addNewEntity: 'Шинэ {{name}} нэмэх',
    confirmDelete: 'Та энэ объектыг устгахыг хүсч байгаадаа итгэлтэй байна уу?',
    select: '{{name}} сонгох:',
    selectedEntity: 'Сонгосон {{name}}:',
  },
  nodeDefFile: {
    enlargeImage: 'Томруулахын тулд дарна уу',
    errorLoadingPreview: 'Урьдчилан харахыг ачаалахад алдаа гарлаа',
    fileUuid: 'Файлын uuid',
    fileName: 'Файлын нэр',
    imagePreview: 'Зургийн урьдчилсан харагдац',
    locationInformationNotFound: 'Байршлын мэдээлэл файл дотор олдсонгүй',
  },
  nodeDefGeo: {
    confirmDelete: 'Энэ Газарзүйн орон зайн утгыг устгах уу?',
    geoJSON: 'GeoJSON',
    invalidGeoJsonFileUploaded: 'Буруу GeoJSON файл байршуулсан',
  },
  nodeDefsTranslation: {
    apply: 'Орчуулга хэрэгжүүлэх',
    applySuccess: 'Орчуулга амжилттай хэрэгжлээ',
    aiSuggestion: 'AI',
    current: 'Одоогийн',
    custom: 'Захиалгат',
    defaultDescription: 'Үндсэн тайлбар',
    defaultLabel: 'Үндсэн шошго',
    failed_one: 'AI {{count}} орчуулга гаргаж чадсангүй; тэдгээрт AI-ийн санал байхгүй.',
    failed_other: 'AI {{count}} орчуулга гаргаж чадсангүй; тэдгээрт AI-ийн санал байхгүй.',
    notDone_one: 'Ажиллагааг зогсоосон тул {{count}} орчуулгыг хүсээгүй; түүнд AI-ийн санал байхгүй.',
    notDone_other: 'Ажиллагааг зогсоосон тул {{count}} орчуулгыг хүсээгүй; тэдгээрт AI-ийн санал байхгүй.',
    path: 'Зам',
    showDescriptions: 'Тайлбар харуулах',
    title: 'Зангилааны тодорхойлолтын шошгыг орчуулах',
  },
  nodeDefsTreeSelectMode: {
    allNodeDefs: 'Бүх зангилаа',
    onlyPages: 'Зөвхөн хуудсууд',
  },
  nodeDefTaxon: {
    code: 'Код',
    scientificName: 'Шинжлэх ухааны нэр',
    vernacularName: 'Нутаг усны нэр',
    vernacularNameAlwaysIncludedIfSingle: 'Хэрэв ганц байвал нутаг усны нэрийг үргэлж оруулах',
    vernacularNameAlwaysIncludedIfSingleInfo: `- **Идэвхтэй**: энэ сонголтыг идэвхжүүлсэн бөгөөд таксонд зөвхөн нэг нутаг усны нэр тодорхойлогдсон бол тухайн нутаг усны нэр нь таксоныг сонгох үед өгөгдөлтэй хамт автоматаар хадгалагдана.  
- **Идэвхгүй**: таксонд ганц нутаг усны нэр байсан ч зөвхөн таксоны код болон шинжлэх ухааны нэр хадгалагдана.`,
    vernacularNameSelectionKept: 'Нутаг усны нэр сонголтыг хэвээр хадгалсан',
    vernacularNameSelectionKeptInfo: `- **Идэвхтэй**: таксоныг нутаг усны (нийтлэг) нэрээр сонгох үед хайлтад ашигласан тухайн нутаг усны нэр мөн өгөгдөлд хадгалагдана.  
- **Идэвхгүй**: хайлтын үед ямар нутаг усны нэр ашигласнаас үл хамааран зөвхөн таксоны код болон шинжлэх ухааны нэр хадгалагдана.  
Arena Mobile дээр:  
- **Идэвхтэй**: нутаг усны нэр бүр хайлтын үр дүнгийн жагсаалтад тусдаа элементээр харагдана.
- **Идэвхгүй**: таксоны бүх нутаг усны нэрийг бүлэглэн таксонтой хамт (нэг мөрөнд нэгтгэн) харуулна. Үүний үр дүнд автоматаар гүйцээх жагсаалтын элементүүдийн тоо цөөрнө.`,
    visibleFields: 'Харагдах талбарууд',
  },
  pageComplete: 'Бөглөсөн',
  pagesValidationProgress: '{{valid}}/{{total}} хуудас хүчинтэй ({{percent}}%)',
  pathCopiedToClipboard: 'Замыг түр санах ойд хууллаа',
  printableExport: {
    title: 'Хэвлэх боломжтой баримт бичиг экспортлох',
    exportDocument: 'Баримт бичиг экспортлох',
    format: 'Формат',
    formats: {
      pdf: 'PDF',
      docx: 'Word',
    },
    scope: 'Агуулга',
    scopes: {
      full: 'Судалгааг бүтнээр',
      currentPage: 'Зөвхөн одоогийн хуудас ({{entityLabel}})',
    },
    currentPageUnavailable:
      'Одоогийн хуудсыг тодорхойлох боломжгүй байна. Тодорхой хуудас руу шилжих эсвэл судалгааг бүтнээр нь экспортолно уу.',
    includeQrCode: 'QR код оруулах',
    includeQrCodeInfo: 'Энэ нэгжийн зөвхөн унших PDF руу холбосон QR кодыг эхний хуудсанд нэмнэ (1 жилийн хугацаатай).',
    orientation: 'Хуудасны чиглэл',
    orientations: {
      portrait: 'Босоо',
      landscape: 'Хэвтээ',
    },
    download: 'Татах',
  },
  schemaSummary_csv: 'Схемийн хураангуй (CSV)',
  schemaSummary_xlsx: 'Схемийн хураангуй (Excel)',
  schemaSummaryAiDescriptions_csv: 'Схемийн хураангуй + ХОС тайлбар (CSV)',
  schemaSummaryAiDescriptions_xlsx: 'Схемийн хураангуй + ХОС тайлбар (Excel)',
  schemaSummaryAiDescriptionsFailed_one: '{{count}} талбарт AI тайлбар үүсгэж чадсангүй; хоосон үлдээлээ.',
  schemaSummaryAiDescriptionsFailed_other: '{{count}} талбарт AI тайлбар үүсгэж чадсангүй; хоосон үлдээлээ.',
  schemaSummaryAiDescriptionsNotDone_one:
    'Ажиллагаа зогссон тул {{count}} талбарт AI тайлбар үүсгээгүй; хоосон үлдээлээ.',
  schemaSummaryAiDescriptionsNotDone_other:
    'Ажиллагаа зогссон тул {{count}} талбарт AI тайлбар үүсгээгүй; хоосон үлдээлээ.',
  showPages: 'Хуудсыг харуулах',
  step: {
    entry: 'Оролт',
    cleansing: 'Цэвэрлэгээ',
    analysis: 'Шинжилгээ',
  },
  subPage: 'Дэд хуудас',
  tableDeleteSelectedConfirm: 'Delete {{count}} selected rows?',
  tableDeleteSelectedDialogTitle: 'Delete selected rows',
  tableDeleteSelectedMinCount: 'Minimum number of rows in this table: {{minCount}}',
  tableDeleteSelectedRows: 'Delete selected rows',
  tableImportConfirm: 'Import',
  tableImportData: 'Import data',
  tableImportDestination: 'Import into {{recordPath}} / {{tableLabel}}',
  tableImportDialogTitle: 'Import data',
  tableImportTemplateHint: 'The downloaded template contains one example row. Replace it with your data before validating the file.',
  tableImportDryRunAdd: '{{count}} to add',
  tableImportDryRunErrors: '{{count}} errors',
  tableImportDryRunSkip: '{{count}} to skip',
  tableImportDryRunUpdate: '{{count}} to update',
  tableImportValidate: 'Validate file',
  tableSelectionClear: 'Clear selection',
  tableSelectionCount: '{{count}} selected',
}
