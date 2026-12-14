export default {
  chain: {
    quantitative: 'Kuantitatif',
    categorical: 'Kategoris',
    addQuantitative: 'Tambahkan atribut kuantitatif',
    addCategorical: 'Tambahkan atribut kategoris',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts: 'entitas dan semua variabel hasil terkait akan dikecualikan dari skrip RStudio',
    entityWithoutData: 'Entitas {{name}} tidak memiliki data; $t(analysis:chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      'Entitas {{name}} tidak tersedia di siklus yang dipilih; $t(analysis:chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Token tidak valid atau kedaluwarsa',
    },
  },
  chainView: {
    baseUnit: {
      confirmDelete:
        'Dengan menghapus unit dasar, Anda akan membatalkan semua pilihan "variabel berbasis area". Lanjutkan?',
    },
    downloadSummaryJSON: 'Unduh Ringkasan (JSON)',
    mauFile: {
      upload: 'Unggah MAU.zip',
      download: 'Unduh MAU.zip',
      delete: 'Hapus MAU.zip',
      confirmCycleAssociation:
        'File MAU.zip akan dikaitkan dengan siklus saat ini ({{cycle}}). Apakah Anda ingin melanjutkan?',
      confirmReplace: 'File MAU.zip sudah diunggah untuk rantai ini. Apakah Anda ingin menggantinya?',
      confirmDelete: 'Hapus file MAU.zip yang diunggah untuk rantai ini?',
      uploadComplete: 'File MAU.zip berhasil diunggah',
      deleteComplete: 'File MAU.zip dihapus',
      invalidFileExtension: 'Silakan pilih file .zip',
    },
    phase1Category: 'Kategori fase ke-1',
    phase1CategoryInfo: 'Pilih kategori yang berisi sampel fase pertama.',
    phase2JoinEntity: {
      label: 'Entitas penggabung (fase ke-2)',
      info: 'Entitas yang digunakan untuk menggabungkan unit dasar dengan kategori fase ke-1: entitas unit dasar itu sendiri, atau salah satu entitas induknya.',
    },
    phase2AsSamplingPointData: {
      label: 'Gabungkan menggunakan tautan Data Titik Sampel',
      info: 'Kunci entitas fase kedua dibaca dari tabel Data Titik Sampel, yaitu tabel yang sama yang digunakan untuk fase pertama.',
    },
    phase1JoinAttribute: {
      label: 'Atribut penggabung (fase ke-1)',
      info: 'Pilih kolom tabel $t(analysis:chainView.phase1Category) (properti tambahan, atau "code") yang digunakan untuk menggabungkannya dengan entitas penggabung fase ke-2.',
    },
    phase2JoinAttribute: {
      label: 'Atribut penggabung (fase ke-2)',
      info: `Pilih atribut (dari entitas fase ke-2) untuk digabungkan dengan tabel fase ke-1; nilainya dicocokkan dengan atribut penggabung fase ke-1 sebelumnya.`,
    },
    formLabel: 'Label rantai pemrosesan',
    formName: 'Nama rantai pemrosesan',
    nameDuplicateNotSaved:
      'Nama "{{name}}" sudah digunakan oleh rantai pemrosesan lain, sehingga belum disimpan: ubah sebelum meninggalkan editor.',
    createChain: {
      dialogTitle: 'Rantai pemrosesan baru',
    },
    basic: 'Dasar',
    records: 'Catatan',
    recordsInStepCount: '{{step}}: {{recordsCount}}',
    submitOnlyAnalysisStepDataIntoR: 'Kirim hanya data tahap analisis ke RStudio',
    submitOnlySelectedRecordsIntoR: 'Kirim hanya catatan yang dipilih ke RStudio',
    includeEntitiesWithoutData: 'Sertakan entitas tanpa data',
    cannotStartRStudio: {
      common: 'Tidak dapat memulai RStudio',
      noRecords: '$t(analysis:chainView.cannotStartRStudio.common): tidak ada catatan untuk dikirim',
      surveyNotPublished: '$t(analysis:chainView.cannotStartRStudio.common): terbitkan survei terlebih dahulu',
    },
    nonResponseBiasCorrection: 'Koreksi bias non-respons',
    nonResponseBiasCorrectionInfo: `Untuk menerapkan metode Weighting Class Adjustment, tambahkan 'design_psu' dan 'design_ssu' ke tabel kategori strata sebagai properti numerik tambahan`,
    pValue: 'Nilai-P',
    resultsBackFromRStudio: 'Hasil dibaca kembali dari RStudio',
    resultsBackFromRStudioInfo: `Aktifkan opsi ini jika atribut hasil yang dihitung di RStudio harus diimpor kembali ke server Arena.
Proses ini mungkin lambat.`,
    samplingDesign: 'Desain Sampling',
    samplingDesignDetails: 'Detail Desain Sampling',
    samplingStrategyLabel: 'Strategi sampling',
    samplingStrategy: {
      simpleRandom: 'Sampling Acak Sederhana',
      systematic: 'Sampling Sistematis',
      stratifiedRandom: 'Sampling Acak Berstrata',
      stratifiedSystematic: 'Sampling Sistematis Berstrata',
      twoPhase: 'Sampling Dua Fase',
    },
    statisticalAnalysis: {
      header: 'Analisis statistik',
      entityToReport: 'Entitas yang dilaporkan',
      entityWithoutData: 'Entitas {{name}} tidak memiliki data',
      filter: 'Filter (skrip R)',
      reportingMethod: 'Metode pelaporan',
      reportingMethods: {
        dimensionsCombined: 'Kombinasi dimensi',
        dimensionsSeparate: 'Dimensi secara terpisah',
      },
      reportingArea: 'Total area pelaporan (ha) (Opsional)',
      reportingAreaInfo: `Dengan sampling berstrata, berikan luas strata di tabel kategori atribut strata (nama kolom 'area')`,
    },
    stratumAttribute: 'Atribut strata',
    stratumAttributeInfo: 'Pilih variabel yang digunakan untuk membuat strata sampel.',
    stratumAttribute2ndPhaseInfo:
      'Pilih variabel yang digunakan untuk membuat sub-strata sampel fase pertama sebelum mengambil subsampel akhir yang terperinci. Hanya atribut yang namanya juga muncul sebagai kolom kategori fase ke-1 yang ditampilkan.',
    postStratificationAttribute: 'Atribut pasca-stratifikasi',
    areaWeightingMethod: 'Metode Pembobotan Area',
    clusteringEntity: 'Entitas klaster',
    clusteringEntityInfo:
      'Entitas yang mendefinisikan unit sampling primer. Catatan: Ini digunakan khusus untuk analisis klaster dalam kerangka paket R survey.',
    clusteringOnlyVariances: 'Klaster hanya untuk varians',
    errorNoLabel: 'Rantai harus memiliki Label yang valid',
    dateExecuted: 'Tanggal dijalankan',
    deleteChain: 'Hapus rantai',
    deleteConfirm: `Hapus rantai pemrosesan ini?

$t(common.cantUndoWarning)`,
    deleteComplete: 'Rantai pemrosesan dihapus',
    cloneFromAnotherSurvey: 'Klon dari survei lain',
    cloneFromAnotherSurveyDialog: {
      title: 'Klon rantai dari survei lain',
      sourceSurvey: 'Survei sumber',
      sourceChain: 'Rantai sumber',
      entityCheck: 'Kompatibilitas entitas',
      entityMissing: 'tidak ada di survei tujuan',
      skipMissingEntities: 'Lewati atribut analisis untuk entitas yang tidak ada di survei tujuan',
      noAnalysisAttributes: 'Rantai ini tidak memiliki atribut analisis',
      cloneComplete: 'Rantai berhasil diklon',
      missingEntities: 'Tidak dapat mengklon: entitas berikut tidak ada di survei tujuan: {{entities}}',
    },
    cannotSelectNodeDefNotBelongingToCycles: `Definisi node "{{label}}" tidak dapat dipilih karena tidak termasuk dalam semua siklus rantai pemrosesan`,
    cannotSelectCycle: 'Siklus ini tidak dapat dipilih karena beberapa definisi node tidak termasuk dalam siklus ini',
    copyRStudioCode: `#### Anda akan membuka RStudio Server ####

##### Klik tombol OK dan perintah-perintah ini akan disalin ke papan klip Anda. #####

###### RStudio Server akan dibuka; setelah konsol RStudio aktif, tempel dan jalankan baris berikut untuk mengimpor kode rantai: ######

{{rStudioCode}}
`,
    copyRStudioCodeLocal: `#### Rantai pemrosesan ke RStudio ####

###### Klik tombol OK dan perintah-perintah ini akan disalin ke papan klip Anda. ######

###### Jalankan RStudio di komputer Anda (paket 'rstudioapi' harus sudah terpasang). ######

###### Setelah konsol RStudio aktif, tempel dan jalankan baris berikut untuk mengimpor kode rantai: ######


{{rStudioCode}}

`,
    entities: {
      new: 'Entitas virtual',
    },
    reportingDataCategory: 'Nama tabel kategori',
    reportingDataAttribute: 'Atribut untuk {{level}}',
    reportingDataTableAndJoinsWithAttributes: 'Tabel data pelaporan dan penggabungan dengan atribut',
    showSamplingAttributes: 'Tampilkan atribut sampling',
  },
  instancesView: {
    title: '$t(appModules.instances)',
    terminate: 'Hentikan',
    noSessionRunning: 'Tidak ada sesi RStudio yang berjalan.',
    noSessionRunningHint: 'Mulai sesi dari rantai pemrosesan, menggunakan tombol RStudio.',
  },
}
