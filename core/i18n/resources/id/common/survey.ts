export default {
  surveyDefsLoader: {
    requireSurveyPublish: 'Bagian ini hanya tersedia jika survei sudah diterbitkan',
  },
  surveyDependencyTreeView: {
    dependencyTypesLabel: 'Tipe dependensi',
    dependencyTypes: {
      applicable: 'Penerapan',
      defaultValues: 'Nilai bawaan',
      editable: 'Dapat disunting',
      fileName: 'Nama file',
      itemsFilter: 'Filter item',
      maxCount: 'Jumlah maks.',
      minCount: 'Jumlah min.',
      parentCode: 'Kode induk',
      validations: 'Validasi',
      visible: 'Terlihat',
    },
    selectAtLeastOneDependencyType: 'Pilih setidaknya satu tipe dependensi',
    noDependenciesToDisplay: 'Tidak ada dependensi untuk ditampilkan',
  },
  designerView: {
    formPreview: 'Pratinjau formulir',
  },
  recordView: {
    justDeleted: 'Catatan ini baru saja dihapus',
    sessionExpired: 'Sesi catatan telah kedaluwarsa',
    errorLoadingRecord: 'Kesalahan saat memuat catatan: {{details}}',
    recordEditModalTitle: 'Catatan: {{keyValues}}',
    recordNotFound: 'Catatan tidak ditemukan',
    keyAttributeEditing: {
      lock: 'Kunci penyuntingan atribut kunci',
      unlock: 'Izinkan penyuntingan atribut kunci',
    },
    qualifierAttributeEditing: {
      lock: 'Kunci penyuntingan atribut kualifikasi',
      unlock: 'Izinkan penyuntingan atribut kualifikasi',
    },
  },
  dataExplorerView: {
    customAggregateFunction: {
      confirmDelete: 'Hapus fungsi agregat kustom ini?',
      sqlExpression: 'Ekspresi SQL',
    },
    editRecord: 'Sunting catatan',
  },
  surveysView: {
    chains: 'Rantai',
    confirmUpdateSurveyOwner: `Ubah pemilik survei "{{surveyName}}" menjadi "{{ownerName}}"?`,
    cycles: 'Siklus',
    datePublished: 'Tanggal diterbitkan',
    editUserExtraProps: 'Sunting properti tambahan pengguna',
    editUserExtraPropsForSurvey: 'Sunting properti tambahan pengguna untuk survei "{{surveyName}}"',
    filter: 'Filter',
    filterPlaceholder: 'Filter menurut nama, label, atau pemilik',
    languages: 'Bahasa',
    nodes: 'Node',
    noSurveysMatchingFilter: 'Tidak ada survei yang cocok dengan filter yang ditentukan',
    onlyOwn: 'Hanya survei sendiri',
    records: 'Catatan',
    recordsCreatedWithMoreApps: 'Catatan yang dibuat dengan aplikasi lain:',
    status: {
      published: 'Diterbitkan',
      draft: 'Draf',
      'published-draft': 'Diterbitkan/Draf',
    },
  },
  expression: {
    areaOfInterestNotFound: 'Area minat "{{name}}" tidak ditemukan: tentukan di Info Survei → Peta',
    functionHasTooFewArguments: 'Fungsi {{fnName}} memerlukan setidaknya {{minArity}} argumen (diberikan {{numArgs}})',
    functionHasTooManyArguments:
      'Fungsi {{fnName}} hanya menerima paling banyak {{maxArity}} argumen (diberikan {{numArgs}})',
    identifierNotFound: 'Atribut atau entitas "{{name}}" tidak ditemukan',
    invalid: 'Ekspresi tidak valid: {{details}}',
    invalidAttributeValuePropertyName: 'Nama properti nilai atribut tidak valid: {{attributeName}}.{{propName}}',
    invalidCategoryExtraProp: 'Nama properti tambahan tidak valid: {{propName}}',
    invalidCategotyName: 'Nama kategori tidak valid: {{name}}',
    invalidTaxonomyExtraProp: 'Nama properti tambahan taksonomi tidak valid: {{propName}}',
    invalidTaxonomyName: 'Nama taksonomi tidak valid: {{name}}',
    invalidTaxonVernacularNameLanguageCode: 'Kode bahasa nama lokal takson tidak valid: {{vernacularLangCode}}',
    missingFunctionParameters: 'Parameter fungsi tidak lengkap',
    notSupported: 'Ekspresi tidak didukung: periksa sintaksisnya (mis. operator yang hilang di antara dua nilai)',
    undefinedFunction: 'Fungsi tidak terdefinisi: {{name}}',
  },

  // ====== Help views
  extraProp: {
    label: 'Properti tambahan',
    label_other: 'Properti tambahan',
    addExtraProp: 'Tambah properti tambahan',
    dataTypes: {
      geometryPoint: 'Titik Geometri',
      number: 'Angka',
      text: 'Teks',
    },
    editor: {
      title: 'Sunting $t(extraProp.label_other)',
      confirmDelete: 'Hapus properti tambahan "{{name}}"?',
      confirmSave: `Simpan perubahan pada definisi properti tambahan?

  **Peringatan**:

  {{warnings}}`,
      warnings: {
        nameChanged: 'Nama diubah dari {{nameOld}} menjadi {{nameNew}}',
        dataTypeChanged: 'Tipe data diubah dari {{dataTypeOld}} menjadi {{dataTypeNew}}',
      },
    },
    name: 'Nama properti {{position}}',
    value: 'Nilai',
  },
  record: {
    ancestorNotFound: 'Node leluhur tidak ditemukan di catatan',
    keyDuplicate: 'Kunci catatan duplikat',
    oneOrMoreInvalidValues: 'Satu atau beberapa nilai tidak valid',
    uniqueAttributeDuplicate: 'Nilai duplikat',

    attribute: {
      customValidation: 'Nilai tidak valid',
      uniqueDuplicate: 'Nilai duplikat',
      valueInvalid: 'Nilai tidak valid',
      valueRequired: 'Nilai wajib diisi',
    },
    entity: {
      keyDuplicate: 'Kunci entitas duplikat',
    },
    nodes: {
      count: {
        invalid: 'Node {{nodeDefName}} harus tepat berjumlah {{count}}',
        maxExceeded: 'Node {{nodeDefName}} harus berjumlah kurang dari atau sama dengan {{maxCount}}',
        minNotReached: 'Node {{nodeDefName}} harus berjumlah lebih dari atau sama dengan {{minCount}}',
      },
    },
  },

  // ====== Common components
  expressionEditor: {
    and: 'DAN',
    or: 'ATAU',
    group: 'Grup ()',
    var: 'Variabel',
    ancestorEntities: 'Entitas leluhur',
    node: 'Node (atribut atau entitas)',
    const: 'Nilai konstan',
    call: 'Fungsi',
    operator: 'Operator',

    geoCoordinateAtDistanceEditor: {
      coordinateAttributeOrigin: 'Atribut koordinat asal',
      distanceAttribute: 'Atribut jarak',
      bearingAttribute: 'Atribut arah (bearing)',
    },
    areaOfInterestEditor: {
      areaOfInterest: 'Area minat',
      areasOfInterestNotDefined: 'Belum ada area minat yang didefinisikan: tentukan di Info Survei → Peta',
    },
    coordinateAttribute: 'Atribut koordinat',
    coordinateAttributeWithPosition: 'Atribut koordinat {{position}}',

    dateTimeDiffEditor: {
      firstDateAttribute: 'Atribut tanggal pertama',
      firstTimeAttribute: 'Atribut waktu pertama',
      secondDateAttribute: 'Atribut tanggal kedua',
      secondTimeAttribute: 'Atribut waktu kedua',
    },
    error: {
      selectOneVariable: 'Silakan pilih satu variabel',
    },

    header: {
      editingExpressionForNodeDefinition: 'Menyunting ekspresi {{qualifier}} untuk "{{nodeDef}}"',
      editingFunctionForNodeDefinition: 'Menyunting fungsi "{{functionName}}" untuk "{{nodeDef}}"',
    },

    qualifier: {
      'default-values': 'nilai bawaan',
      'default-values-apply-if': 'nilai bawaan berlaku jika',
      'editable-if': 'dapat disunting jika',
      'max-count': 'jumlah maks.',
      'min-count': 'jumlah min.',
      'relevant-if': 'relevan jika',
      validations: 'aturan validasi',
      'validations-apply-if': 'aturan validasi berlaku jika',
      'visible-if': 'visibilitas',
    },

    selectAFunction: 'Pilih fungsi',

    valueType: {
      constant: 'Konstanta',
      expression: 'Ekspresi',
    },
  },
}
