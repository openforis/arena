import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  taxonomy: {
    header: 'Taksonomi',
    createTaxonomy: {
      dialogTitle: 'Taksonomi baru',
    },
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'Taksonomi'})`,
    confirmDelete: 'Hapus taksonomi {{taxonomyName}}?\n$t(common.cantUndoWarning)',
    cloneFromAnotherSurvey: {
      title: 'Klon Taksonomi dari Survei Lain',
      sourceSurvey: 'Survei sumber',
      sourceTaxonomy: 'Taksonomi sumber',
      loadingSurveys: 'Memuat survei...',
      noSurveysAvailable: 'Tidak ada survei yang tersedia',
      selectSurveyFirst: 'Pilih survei terlebih dahulu',
      loadingTaxonomies: 'Memuat taksonomi...',
      noTaxonomiesAvailable: 'Tidak ada taksonomi yang tersedia di survei yang dipilih',
    },
    edit: {
      nameDuplicateNotSaved:
        'Nama "{{name}}" sudah digunakan oleh taksonomi lain, sehingga belum disimpan: ubah sebelum keluar dari editor.',
      taxonomyListName: 'Nama daftar taksonomi',
      taxaNotImported: 'Takson tidak diimpor',
      family: 'Famili',
      genus: 'Genus',
      scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
      synonym: 'Sinonim / Latin',
      importMissingPublishedTaxa:
        '{{count}} takson yang sudah diterbitkan tidak ditemukan di file yang diimpor: dibiarkan tidak berubah, setelah takson yang diimpor. Kode: {{codes}}',
      importMissingPublishedTaxaTruncated: '$t(taxonomy.edit.importMissingPublishedTaxa) (+{{extra}} lainnya)',
      addTaxon: 'Tambah takson',
      deleteTaxonConfirm: 'Hapus takson {{code}} - {{scientificName}}?\n$t(common.cantUndoWarning)',
      filterTaxa: 'Filter',
      filterTaxaInfo:
        'Hanya menampilkan takson yang kode, famili, genus, nama ilmiah atau nama lokalnya berisi teks yang diketik (tidak peka huruf besar/kecil). Selama takson difilter, takson tidak dapat dipindahkan ke atas atau ke bawah: gunakan Posisi di formulir takson.',
      noTaxaMatchingFilter: 'Tidak ada takson yang cocok dengan filter',
      importTemplate: {
        templateTypeInfo:
          'Spesifik: kolom taksonomi ini (bahasa lokal dan properti tambahannya). Generik: kolom contoh (sinonim, beberapa bahasa lokal dan properti tambahan) untuk disesuaikan dengan taksonomi apa pun.',
        templateTypes: {
          generic: 'Generik',
          specific: 'Spesifik untuk taksonomi ini',
        },
      },
      sortTaxa: 'Urutkan',
      sortTaxaBy: {
        code: 'Berdasarkan kode',
        scientificName: 'Berdasarkan nama ilmiah',
      },
      sortTaxaConfirm: {
        code: 'Urutkan semua takson berdasarkan kode? Takson bawaan (Tidak diketahui, Tidak terdaftar) tetap di akhir.',
        scientificName:
          'Urutkan semua takson berdasarkan nama ilmiah? Takson bawaan (Tidak diketahui, Tidak terdaftar) tetap di akhir.',
      },
      vernacularLanguages: {
        confirmDeleteWithNames:
          'Hapus bahasa {{language}}? {{count}} nama lokal dalam bahasa ini akan dihapus.\n$t(common.cantUndoWarning)',
        confirmDelete: 'Hapus bahasa {{language}}?',
        empty: 'Tidak ada bahasa',
        info: 'Bahasa nama lokal takson. Bahasa yang digunakan oleh nama lokal yang sudah dipublikasikan tidak dapat dihapus; nama yang belum dipublikasikan ikut dihapus.',
        title: 'Bahasa nama lokal',
      },
      taxonEditor: {
        addVernacularName: 'Tambah nama',
        deleteVernacularName: 'Hapus nama',
        vernacularNamePublished: 'Nama yang sudah dipublikasikan: dapat diganti tetapi tidak dapat dihapus',
        codePublished: 'Kode takson yang sudah dipublikasikan tidak dapat diubah',
        position: 'Posisi',
        title: 'Takson',
        titleNew: 'Takson baru',
        vernacularNames: 'Nama lokal',
      },
    },
    taxaCount: 'Jumlah takson',
    vernacularNameLabel: 'Label nama lokal',
  },
  categoryList: {
    batchImport: 'Impor kategori secara massal (dari ZIP)',
    batchImportCompleteSuccessfully: `{{importedCategories}} kategori berhasil diimpor!
{{insertedCategories}} baru
{{updatedCategories}} diperbarui`,
    cloneFromAnotherSurvey: {
      title: 'Klon Kategori dari Survei Lain',
      sourceSurvey: 'Survei sumber',
      sourceCategory: 'Kategori sumber',
      loadingSurveys: 'Memuat survei...',
      noSurveysAvailable: 'Tidak ada survei yang tersedia',
      selectSurveyFirst: 'Pilih survei terlebih dahulu',
      loadingCategories: 'Memuat kategori...',
      noCategoriesAvailable: 'Tidak ada kategori yang tersedia di survei yang dipilih',
    },
    itemsCount: 'Jumlah item',
    structure: 'Struktur',
    types: {
      flat: 'Datar',
      hierarchical: 'Hierarkis',
      reportingData: 'Data Pelaporan',
      geoPackage: 'GeoPackage',
      samplingPointData: 'Data Titik Sampel',
    },
  },
  itemImages: {
    title: 'Gambar',
    add: 'Tambah gambar',
    addHint:
      'Klik, letakkan, atau tempel gambar (JPEG, PNG, atau WebP). Gambar diubah ukurannya secara otomatis sebelum diunggah.',
    caption: 'Keterangan',
    credit: 'Kredit',
    creditPlaceholder: 'Fotografer, lisensi...',
    delete: 'Hapus gambar',
    deleteConfirm: 'Hapus gambar ini?',
    download: 'Unduh gambar',
    enlarge: 'Klik untuk memperbesar',
    errors: {
      formatNotSupported:
        'Format tidak didukung: gunakan JPEG, PNG, atau WebP (foto HEIC harus dikonversi terlebih dahulu)',
      maxCountReached: 'Jumlah maksimum gambar tercapai ({{maxCount}})',
      originalTooBig: 'Berkas terlalu besar ({{size}}): maksimum {{maxSize}}',
      readError: 'Gambar tidak dapat dibaca',
    },
    maxCount: 'Maks. gambar per item',
    pictureType: 'Jenis gambar',
    pictureTypes: {
      wholePlant: 'Pohon / tanaman utuh',
      leaf: 'Daun',
      bark: 'Kulit batang',
      flower: 'Bunga',
      fruit: 'Buah',
      seed: 'Biji',
      general: 'Umum',
      detail: 'Detail',
      other: 'Lainnya',
    },
    quality: 'Kualitas gambar',
    qualities: {
      standard: 'Standar (1280 px, ~200 KB)',
      compact: 'Ringkas (800 px, ~80 KB)',
    },
    settingsTitle: 'Gambar item',
    uploading: 'Mengunggah gambar...',
    viewerTitle: 'Gambar {{item}}',
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        'Spesifik: kolom kategori ini (level, bahasa survei dan properti tambahannya). Generik: kolom contoh (tiga level dan beberapa properti tambahan) untuk disesuaikan dengan kategori apa pun. Data titik sampel: kolom contoh data titik sampel (tiga level dan koordinat lokasi), tanpa gambar.',
      templateTypes: {
        generic: 'Generik',
        samplingPointData: 'Data titik sampel',
        specific: 'Spesifik untuk kategori ini',
      },
    },
    header: 'Kategori',
    nameDuplicateNotSaved:
      'Nama "{{name}}" sudah digunakan oleh kategori lain, sehingga belum disimpan: ubah sebelum keluar dari editor.',
    addLevel: 'Tambah tingkat',
    categoryName: 'Nama kategori',
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'Kategori'})`,
    cantBeDeletedLevel: `$t(common.cantBeDeletedUsedItem, {'item': 'Tingkat kategori'})`,
    confirmDelete: 'Hapus kategori {{categoryName}}?\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'Kategori ini **kosong** dan akan dihapus. Lanjutkan?',
    confirmDeleteLevel: `Hapus tingkat kategori '{{levelName}}' beserta semua itemnya?\n$t(common.cantUndoWarning)`,
    confirmDeleteItem: `Hapus item?

$t(common.cantUndoWarning)`,
    confirmDeleteItemWithChildren: `Hapus item beserta semua turunannya?

$t(common.cantUndoWarning)`,
    convertToReportingDataCategory: {
      buttonLabel: 'Konversi ke Data Pelaporan',
      confirmMessage: `Konversi kategori ini menjadi kategori Data Pelaporan?

Tingkat akan diganti namanya menjadi level_1, level_2... level_N dan properti tambahan 'area' akan ditambahkan ke item.`,
    },
    convertToSimpleCategory: {
      confirmMessage: `Konversi kategori Data Pelaporan ini menjadi kategori sederhana?`,
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: 'Konversi ke Data Titik Sampel',
      confirmMessage: `Konversi kategori ini menjadi kategori Data Titik Sampel?

Kategori akan diganti namanya menjadi '${samplingPointDataCategoryName}' dan properti tambahan '${locationItemExtraDefName}' akan ditambahkan ke item.`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'Konversi ke kategori GeoPackage',
      confirmMessage: `Konversi kategori ini menjadi kategori GeoPackage?

Properti tambahan '${locationItemExtraDefName}' akan ditambahkan ke item.`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: 'Konversi ke kategori sederhana',
      confirmMessage: `Konversi kategori GeoPackage ini menjadi kategori sederhana?

Properti tambahan '${locationItemExtraDefName}' akan dibuka kuncinya, sehingga dapat diganti namanya, diubah tipenya, atau dihapus seperti properti tambahan lainnya. Datanya tidak terpengaruh.`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: 'Konversi ke kategori sederhana',
      confirmMessage: `Konversi kategori Data Titik Sampel ini menjadi kategori sederhana?

Nama kategori akan dikosongkan (Anda perlu memberinya nama baru), dan properti tambahan '${locationItemExtraDefName}' akan dibuka kuncinya, sehingga dapat diganti namanya, diubah tipenya, atau dihapus seperti properti tambahan lainnya. Datanya tidak terpengaruh.`,
    },
    geoPackageCategory: 'Kategori ini memiliki kemampuan geo',
    geoPackageCategoryInfo: `Kategori ini memiliki properti tambahan bernama '${locationItemExtraDefName}', yang memungkinkannya diekspor sebagai file GeoPackage.`,
    samplingPointDataCategoryType: 'Ini adalah kategori Data Titik Sampel',
    samplingPointDataCategoryTypeInfo: `Ini adalah kategori bawaan untuk data titik sampel. Kategori ini memiliki properti tambahan bernama '${locationItemExtraDefName}', yang memungkinkannya diekspor sebagai file GeoPackage.`,
    samplingPointDataCategoryLocationMissing: `Properti tambahan '${locationItemExtraDefName}' tidak ada`,
    createCategory: {
      dialogTitle: 'Kategori baru',
      menuLabel: 'Tambah kategori',
      simple: 'Kategori sederhana',
      otherTypes: 'Tipe kategori lainnya',
    },
    createSamplingPointDataCategory: {
      buttonLabel: 'Kategori Data Titik Sampel',
      description: 'Kategori bawaan untuk data titik sampel, termasuk bidang lokasi untuk setiap item.',
      message: `Buat kategori Data Titik Sampel baru?

Properti tambahan '${locationItemExtraDefName}' akan ditambahkan ke item.`,
    },
    createGeoPackageCategory: {
      buttonLabel: 'Kategori dengan kemampuan geo',
      description: 'Menambahkan bidang lokasi ke item, sehingga kategori dapat diekspor sebagai file GeoPackage.',
      message: `Buat kategori baru dengan kemampuan geo?

Properti tambahan '${locationItemExtraDefName}' akan ditambahkan ke item.`,
    },
    deleteItem: 'Hapus item',
    level: {
      title: 'Tingkat {{levelPosition}}',
      noItemsDefined: 'Belum ada item yang didefinisikan',
      selectItemFromPreviousLevel: 'Pilih item dari tingkat sebelumnya',
    },

    importSummary: {
      columnTypeImage: 'Gambar {{index}}',
      imagesInfo:
        '{{count}} file gambar ditemukan dalam file ZIP: gambar item akan diganti dengan gambar dari file (item dengan kolom gambar kosong tidak akan memiliki gambar).',
      imagesInfoNoColumns: 'File ZIP tidak memiliki kolom gambar: gambar item akan dipertahankan.',
      columns: 'Kolom',
      columnTypeSummary: 'Tingkat {{level}} $t(categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: 'Deskripsi ({{language}})',
      columnTypeLabel: 'Label ({{language}})',
      columnType: {
        code: 'kode',
        description: 'deskripsi',
        label: 'label',
        extra: '$t(extraProp.label)',
      },
      dataType: 'Tipe Data',
      title: 'Ringkasan impor kategori',
    },
    reportingData: 'Data pelaporan',
    exportToGeoPackage: 'Ekspor ke GeoPackage',
    exportToGeoPackageSkippedItems: '{{count}} item tanpa lokasi yang valid dilewati.',
    generateSamplingPointDataWhisp: {
      buttonLabel: 'Buat analisis Whisp',
      confirmMessage: `Buat analisis Whisp untuk semua titik sampel?

- setiap titik sampel yang memiliki lokasi akan dikirim ke Open Foris Whisp untuk dianalisis
- hasilnya akan digabungkan dengan data titik sampel dan disimpan di kategori '${samplingPointDataWhispCategoryName}'
- jika kategori '${samplingPointDataWhispCategoryName}' sudah ada, isinya akan diganti
- analisis berjalan di latar belakang dan dapat memakan waktu beberapa menit, tergantung jumlah titik sampel`,
    },
  },
}
