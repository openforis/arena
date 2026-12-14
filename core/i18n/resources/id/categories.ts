import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
      columnTypeSummary: 'Tingkat {{level}} $t(categories:categoryEdit.importSummary.columnType.{{type}})',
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
