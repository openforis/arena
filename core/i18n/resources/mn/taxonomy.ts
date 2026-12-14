export default {
  cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'таксономи'})`,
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
  confirmDelete: 'Таксоном {{taxonomyName}}-г устгах уу?\n$t(common.cantUndoWarning)',
  createTaxonomy: {
    dialogTitle: 'Шинэ таксоном',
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
    importMissingPublishedTaxaTruncated: '$t(taxonomy:edit.importMissingPublishedTaxa) (+{{extra}} дахин)',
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
  header: 'Таксоном',
  taxaCount: 'Таксоны тоо',
  vernacularNameLabel: 'Нутгийн нэрийн шошго',
}
