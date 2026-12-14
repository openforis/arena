export default {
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
}
