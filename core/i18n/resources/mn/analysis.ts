export default {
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
      info: '$t(analysis:chainView.phase1Category) хүснэгтийн баганыг (нэмэлт шинж чанар эсвэл "code") 2-р үе шатны холболтын объекттой холбоход ашиглана.',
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
      noRecords: '$t(analysis:chainView.cannotStartRStudio.common): илгээх бичлэг байхгүй',
      surveyNotPublished: '$t(analysis:chainView.cannotStartRStudio.common): эхлээд судалгааг нийтлэх',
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
    entityWithoutData: 'Объект {{name}} өгөгдөлгүй байна; $t(analysis:chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      'Объект {{name}} нь сонгогдсон мөчлөгт байхгүй; $t(analysis:chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Хүчингүй эсвэл хугацаа нь дууссан токен',
    },
  },
}
