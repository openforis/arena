export default {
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
    importMissingPublishedTaxaTruncated: '$t(taxonomy:edit.importMissingPublishedTaxa) (+{{extra}} lainnya)',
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
}
