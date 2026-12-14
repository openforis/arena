import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
  common: {
    active: 'Aktif',
    add: 'Tambah',
    advancedFunctions: 'Fungsi lanjutan',
    and: 'dan',
    appName: 'Arena',
    appNameFull: '$t(common.openForis) Arena',
    apply: 'Terapkan',
    aggregateFunction: 'Fungsi agregat',
    aggregateFunction_other: 'Fungsi agregat',
    attribute: 'Atribut',
    attribute_other: 'Atribut',
    avg: 'Rata-rata',
    ascending: 'Naik',
    areaBased: 'berbasis area',
    back: 'Kembali',
    baseUnit: 'Satuan dasar',
    cancel: 'Batal',
    cancelConfirm: `**Ada perubahan yang belum disimpan**.

Apakah Anda ingin mengabaikannya?`,
    cantUndoWarning: 'Operasi ini tidak dapat dibatalkan',
    cantBeDeletedUsedItem: '{{item}} ini digunakan oleh beberapa definisi node dan tidak dapat dihapus',
    chain: 'Rantai',
    chain_other: 'Rantai',
    childrenEmpty: 'Tentukan setidaknya satu item turunan',
    clear: 'Bersihkan',
    clone: 'Klon',
    close: 'Tutup',
    cloneFrom: 'Klon dari',
    cnt: 'Jumlah',
    code: 'Kode',
    collapse: 'Ciutkan',
    confirm: 'Konfirmasi',
    convert: 'Konversi',
    copy: 'Salin',
    createdWith: 'Dibuat dengan',
    createdWithApp: `$t(common.createdWith) {{app}}`,
    cycle: 'Siklus',
    cycle_other: 'Siklus',
    dateCreated: 'Tanggal dibuat',
    dateLastModified: 'Tanggal terakhir diubah',
    delete: 'Hapus',
    deleted: 'Dihapus!',
    descending: 'Turun',
    description: 'Deskripsi',
    description_other: 'Deskripsi',
    designerNotes: 'Catatan perancang',
    designerNotesInfo: `Catatan perancang hanya akan terlihat di perancang formulir survei dan tidak akan terlihat di formulir entri data.`,
    details: 'Detail',
    dimension: 'Dimensi',
    dimension_other: 'Dimensi',
    done: 'Selesai',
    download: 'Unduh',
    draft: 'Draf',
    edit: 'Sunting',
    elapsed: 'Berlalu',
    email: 'Email',
    email_other: 'Email',
    emailSentConfirmation: `Email ke {{email}} telah dikirim.

    Mohon beri tahu orang tersebut untuk memeriksa juga folder Spam/Junk.`,
    logoutServerNotReached:
      'Server tidak dapat dihubungi, sehingga sesi Anda di server mungkin masih aktif. Jika ini komputer bersama, tutup peramban.',
    emailSentToSelfConfirmation: `Anda seharusnya telah menerima email di {{email}}.

Mohon periksa juga folder Spam/Junk.`,
    empty: 'Kosong',
    entity: 'Entitas',
    error: 'Kesalahan',
    error_other: 'Kesalahan',
    errorFound: '1 kesalahan ditemukan',
    errorFound_other: '{{count}} kesalahan ditemukan',
    errorMessage: 'Pesan kesalahan',
    errorMessage_other: 'Pesan kesalahan',
    expand: 'Bentangkan',
    expandCollapse: '$t(common.expand) / $t(common.collapse)',
    export: 'Ekspor',
    exportAll: 'Ekspor semua',
    exportToCSV: 'Ekspor ke CSV',
    exportToExcel: 'Ekspor ke Excel',
    exportToExcelTooManyItems: 'Terlalu banyak item untuk diekspor ke Excel; silakan gunakan ekspor CSV.',
    expression: 'Ekspresi',
    false: 'Salah',
    fetchError: 'Tidak dapat memuat data: {{message}}',
    file: 'File',
    file_other: 'File',
    formContainsErrors: 'Formulir berisi kesalahan',
    formContainsErrorsCannotContinue: 'Formulir berisi kesalahan. Harap perbaiki sebelum melanjutkan.',
    formContainsErrorsCannotSave: 'Formulir berisi kesalahan. Harap perbaiki sebelum menyimpan.',
    from: 'Dari',
    function: 'Fungsi',
    goToHomePage: 'Ke Beranda',
    goToSurveys: 'Ke daftar survei',
    group: 'Grup',
    help: 'Bantuan',
    hide: 'Sembunyikan',
    hideValue: 'Sembunyikan nilai',
    id: 'id',
    import: 'Impor',
    importFromExcelOrCSVFile: 'Impor dari file Excel (.xlsx) atau CSV',
    info: 'Info',
    invalid: 'TIDAK VALID',
    item: 'Item',
    item_other: 'Item',
    itemAlreadyAdded: 'Item sudah ditambahkan',
    label: 'Label',
    label_other: 'Label',
    language: 'Bahasa',
    language_other: 'Bahasa',
    leavePageConfirmMessage: `Ada perubahan yang belum disimpan di formulir.

Dengan mengonfirmasi, semua perubahan akan hilang.
Apakah Anda ingin melanjutkan?`,
    local: 'Lokal',
    loading: 'Memuat...',
    lock: 'Kunci',
    showValue: 'Tampilkan nilai',
    unlock: 'Buka kunci',
    max: 'Maksimum',
    med: 'Median',
    manage: 'Kelola',
    messages: 'Pesan',
    measure: 'Ukuran',
    measure_other: 'Ukuran',
    measurePrevSteps: 'Ukuran Langkah Sebelumnya',
    measurePrevSteps_other: 'Ukuran Langkah Sebelumnya',
    min: 'Minimum',
    moveUp: 'Pindah ke atas',
    moveDown: 'Pindah ke bawah',
    name: 'Nama',
    new: 'Baru',
    next: 'Berikutnya',
    no: 'Tidak',
    noItems: `$t(common.no) $t(common.item_other)`,
    notification: 'Notifikasi',
    notification_other: 'Notifikasi',
    notSpecified: '---Tidak ditentukan---',
    orderBy: 'Urutkan menurut',
    of: 'dari',
    ok: 'Ok',
    openForis: 'Open Foris',
    openForisShort: 'OF',
    openInNewWindow: 'Buka di jendela baru',
    options: 'Opsi',
    owner: 'Pemilik',
    path: 'Jalur',
    pause: 'Jeda',
    preview: 'Mode Pratinjau',
    previous: 'Sebelumnya',
    publish: 'Terbitkan',
    publishConfirm: `#### Anda akan menerbitkan survei {{survey}} ####

###### Proses penerbitan akan *menghapus secara permanen* informasi berikut ######
- Label yang terkait dengan bahasa yang dihapus.
- Catatan yang terkait dengan siklus yang dihapus.
- Data yang terkait dengan bidang formulir yang dihapus.

###### Setelah penerbitan: ######
- Bidang formulir tidak dapat diubah dari tunggal menjadi jamak dan sebaliknya.
- Kode item kategori tidak dapat diubah.
- Item kategori tidak dapat dihapus.
- Kode taksonomi tidak dapat diubah.
- Takson tidak dapat dihapus.

**Apakah Anda yakin ingin melanjutkan?**`,
    publishRecordValuesUpdateConfirm: `#### Menerbitkan {{survey}} akan memperbarui data yang sudah direkam ####

{{reasons}}

Operasi ini dapat mengubah atau mengosongkan secara permanen data yang sudah dimasukkan.

Untuk menerbitkan tanpa memperbarui data yang ada, centang "Lewati pembaruan data" di bawah (tidak disarankan).`,
    publishRecordValuesUpdateConfirmHeader: 'Data catatan yang ada akan diperbarui',
    publishRecordValuesUpdateConfirmOk: 'Terbitkan dan perbarui data',
    publishRecordValuesUpdateConfirmInputLabel: 'Ketik nama survei "{{strongConfirmRequiredText}}" untuk mengonfirmasi',
    publishRecordValuesUpdateReasonAttributeChanged:
      'Atribut berikut akan diubah, dan nilainya di catatan yang ada akan dihitung ulang secara otomatis: **{{attributeNames}}**.',
    publishRecordValuesUpdateReasonCategoryOrTaxonomyExtraPropChanged:
      'Atribut berikut menggunakan properti tambahan dari kategori atau taksonomi yang berubah, sehingga nilainya di catatan yang ada akan dihitung ulang: **{{attributeNames}}**.',
    publishSkipDataUpdate: 'Lewati pembaruan data',
    publishSkipDataUpdateConfirmOk: 'Lewati pembaruan data dan terbitkan',
    publishSkipDataUpdateImplications: 'Melewati pembaruan data berarti:\n\n{{implications}}',
    publishSkipDataUpdateImplicationInconsistentData:
      'Catatan yang ada mungkin tidak lagi sesuai dengan definisi survei yang baru',
    publishSkipDataUpdateImplicationStaleValues:
      'Nilai yang terdampak tidak akan dihitung ulang sampai dimasukkan ulang secara manual',
    publishSkipDataUpdateImplicationChains:
      'Rantai pemrosesan yang menggunakan atribut ini dapat menghasilkan hasil yang usang',
    raiseTicketInSupportForum: `Jika terjadi masalah, silakan buat tiket dengan tag 'arena' di <b>Forum Dukungan</b> kami: $t(links.supportForum)`,
    record: 'Catatan',
    record_other: 'Catatan',
    remaining: 'Tersisa',
    remote: 'Jarak jauh',
    required: 'Wajib',
    requiredField: 'bidang wajib',
    reset: 'Atur ulang',
    refresh: 'Muat ulang',
    pressRefreshToReloadPage: 'Tekan Muat ulang untuk memuat ulang halaman.',
    resume: 'Lanjutkan',
    retry: 'Coba lagi',
    role: 'Peran',
    save: 'Simpan',
    saveAndBack: 'Simpan & Kembali',
    saved: 'Tersimpan!',
    samplingPolygon: 'Poligon Sampel',
    show: 'Tampilkan',
    select: 'Pilih',
    selectOne: 'Pilih salah satu...',
    selectAll: 'Pilih semua',
    selected: 'Dipilih',
    showLabels: 'Tampilkan label',
    showLabelsAndNames: 'Tampilkan label dan nama',
    showNames: 'Tampilkan nama',
    sort: 'Urutkan',
    sortAsc: 'Urutkan naik',
    sortDesc: 'Urutkan turun',
    sortNone: 'Hapus pengurutan',
    srs: 'SRS',
    status: 'Status',
    sum: 'Jumlah total',
    test: 'Uji',
    to: 'Ke',
    totalItems: 'Total item',
    true: 'Benar',
    trySplittingFileIntoSmallerChunks: 'Coba pisahkan file menjadi bagian-bagian yang lebih kecil.',
    type: 'Tipe',
    undefinedName: 'Nama tidak ditentukan',
    unique: 'Unik',
    upload: 'Unggah',
    uploadErrorConfirm: {
      message: `Kesalahan saat mengunggah file: {{error}}.\n
Coba lagi?`,
    },
    uploadFileChangedError: 'File yang dipilih tampaknya telah diubah sejak dipilih. Silakan pilih lagi.',
    uploadingFile: 'Mengunggah file ({{progressPercent}}%)',
    value: 'Nilai',
    view: 'Lihat',
    warning: 'Peringatan',
    warning_other: 'Peringatan',
    yes: 'Ya',
    date: {
      aMomentAgo: 'Baru saja',
      hour: 'jam',
      hour_other: 'jam',
      day: 'hari',
      day_other: 'hari',
      minute: 'menit',
      minute_other: 'menit',
      week: 'minggu',
      week_other: 'minggu',
      timeDiff: `{{count}} $t(common.date.{{unit}}, { 'count': {{count}} }) yang lalu`,
    },
    paginator: {
      firstPage: 'Halaman pertama',
      goToPage: 'Ke halaman',
      itemsPerPage: 'Item per halaman',
      lastPage: 'Halaman terakhir',
      nextPage: 'Halaman berikutnya',
      page: 'Halaman',
      previousPage: 'Halaman sebelumnya',
    },
    table: {
      visibleColumns: 'Kolom yang terlihat',
    },
  },
  confirm: {
    strongConfirmInputLabel: 'Untuk mengonfirmasi, ketik teks berikut: **{{strongConfirmRequiredText}}**',
  },
  dropzone: {
    acceptedFilesMessage: '(Hanya file {{acceptedExtensions}} dengan ukuran maksimum {{maxSize}} yang akan diterima)',
    error: {
      fileNotValid: 'File yang dipilih tidak valid',
      fileTooBig: 'File yang dipilih terlalu besar',
      invalidFileExtension: 'Ekstensi file tidak valid: {{extension}}',
    },
    message: 'Seret dan lepas file di sini, atau klik untuk memilihnya',
    selectedFile: 'File yang dipilih',
    selectedFile_other: 'File yang dipilih',
  },
  error: {
    pageNotFound: 'Halaman tidak ditemukan',
  },
  geo: {
    area: 'Luas',
    vertices: 'Simpul',
    perimeter: 'Keliling',
  },
  files: {
    header: 'File',
    missing: ' File yang hilang: {{count}}',
    totalSize: 'Ukuran total: {{size}}',
    fileName: 'Nama file',
    fileSize: 'Ukuran file',
  },
  sidebar: {
    collapse: 'Ciutkan menu',
    expand: 'Perluas menu',
    logout: 'Keluar',
    navigation: 'Navigasi utama',
  },
  header: {
    theme: {
      label: 'Tema',
      light: 'Terang',
      dark: 'Gelap',
      system: 'Bawaan sistem',
    },
    myProfile: 'Profil saya',
    qrCodeLoginDialog: {
      title: 'Masuk ke Arena Mobile menggunakan kode QR',
      instructions: `1. Jalankan aplikasi **Arena Mobile** di perangkat seluler Anda
2. Buka menu **Pengaturan**
3. Pilih  **Koneksi ke server**
4. Tekan **Masuk menggunakan kode QR**
5. Pindai kode QR yang ditampilkan di layar ini`,
      success: 'Berhasil masuk!',
      error: 'Kesalahan saat membuat kode QR: {{error}}',
    },
  },
  nodeDefsTypes: {
    integer: 'Bilangan bulat',
    decimal: 'Desimal',
    text: 'Teks',
    date: 'Tanggal',
    time: 'Waktu',
    boolean: 'Boolean',
    code: 'Kode',
    coordinate: 'Koordinat',
    geo: 'Geospasial',
    taxon: 'Takson',
    file: 'File',
    entity: 'Entitas',
  },
  // ====== App modules and views
  appModules: {
    home: 'Beranda',
    landing: 'Halaman awal',
    dashboard: 'Dasbor',
    surveyNew: 'Survei Baru',
    surveys: 'Survei',
    templateNew: 'Templat Baru',
    templates: 'Templat',
    usersAccessRequest: 'Permintaan Akses Pengguna',
    collectImportReport: 'Laporan Impor Collect',

    surveyInfo: 'Info Survei',
    designer: 'Survei',
    formDesigner: 'Perancang Formulir',
    surveyHierarchy: 'Hierarki',
    surveyDependencyTree: 'Pohon dependensi',
    surveyCompare: 'Bandingkan / perbarui dari file',
    category: 'Kategori',
    categories: 'Kategori',
    nodeDef: 'Definisi Node',
    taxonomy: 'Taksonomi',
    taxonomies: 'Taksonomi',

    data: 'Data',
    record: '$t(common.record)',
    records: '$t(common.record_other)',
    recordValidationReport: 'Laporan validasi catatan',
    explorer: 'Penjelajah',
    map: 'Peta',
    charts: 'Grafik',
    export: 'Ekspor Data',
    import: 'Impor Data',
    validationReport: 'Laporan validasi',
    formPreview: 'Pratinjau formulir',

    users: 'Pengguna',
    user: 'Profil Pengguna',
    userPasswordChange: 'Ubah kata sandi',
    userInvite: 'Undang pengguna',
    userNew: 'Pengguna Baru',
    usersSurvey: 'Daftar pengguna',
    userGroup: 'Grup Pengguna',
    userGroup_other: 'Grup Pengguna',
    userGroupNew: 'Grup Pengguna Baru',
    usersList: 'Daftar pengguna (semua)',
    user2FADevice: 'Perangkat 2FA',
    user2FADevice_other: 'Perangkat 2FA',
    user2FADeviceDetails: '$t(appModules.user2FADevice)',
    user2FADeviceList: '$t(appModules.user2FADevice_other)',

    analysis: 'Analisis',
    chain: 'Rantai',
    chain_other: 'Rantai',
    virtualEntity: 'Entitas Virtual',
    entities: 'Entitas virtual',
    virtualEntity_other: '$t(appModules.entities)',
    instances: 'Sesi RStudio',

    message: 'Pesan',
    message_other: '$t(common.messages)',

    systemAdmin: 'Administrasi Sistem',
    systemDashboard: 'Dasbor',
    systemStatistics: 'Statistik',
    appUsage: 'Penggunaan aplikasi',
    jobMonitor: 'Pemantau Tugas',
    systemLogs: 'Log Sistem',
    authProviders: 'Penyedia Login',
    authProvider: 'Penyedia Login',

    help: 'Bantuan',
    about: 'Tentang',
    changelog: 'Catatan perubahan',
    whatsNew: 'Yang baru',
    messageNotifications: 'Notifikasi',
    termsOfService: 'Ketentuan Layanan',
    privacyPolicy: 'Kebijakan Privasi',
    userManual: 'Panduan Pengguna',
  },
  itemsTable: {
    unused: 'Tidak digunakan',
    noItemsAdded: 'Belum ada item yang ditambahkan',
    selectedItemsCount: '{{count}} item dipilih',
    selectedItemsCount_other: '{{count}} item dipilih',
  },
  helpView: {
    about: {
      text: `
Tentang
========

$t(common.appNameFull)
--------

 * Dikembangkan oleh: $t(links.openforis)
 * Versi: {{version}}
 * Situs web: $t(links.openforisArenaWebsite)
 * Video tutorial Arena di FAO elearning Academy: $t(links.arenaVideoTutorialsInFaoElearningAcademy)
 * Video tutorial Arena di YouTube: $t(links.arenaVideoTutorialsInYouTube)
 * Forum Dukungan: $t(links.supportForum)
 * Arena di GitHub: $t(links.arenaInGitHub)
 * Skrip R Arena di GitHub: $t(links.arenaRScriptsInGitHub)
`,
    },
    changelog: {
      title: '$t(appModules.changelog)',
    },
  },
  // ====== Survey views
  languagesEditor: {
    languages: 'Bahasa',
  },
  importTemplate: {
    download: 'Unduh',
    fileFormat: 'Format file',
    fileFormatInfo: 'Format tabel templat: CSV (file teks, nilai dipisahkan koma) atau Excel (.xlsx).',
    fileFormats: {
      csv: 'CSV',
      xlsx: 'Excel',
    },
    templateType: 'Templat',
    withImages: 'Sertakan gambar',
    withImagesInfo:
      'Mengunduh file ZIP berisi tabel dan folder gambar: tabel memiliki kolom gambar (nama file, jenis gambar, keterangan dan kredit), dengan gambar contoh.',
  },
  urls: {
    openforisWebsite: 'https://www.openforis.org',
    openforisArenaWebsite: '$t(urls.openforisWebsite)/arena',
    supportForum: 'https://openforis.support',
  },
  links: {
    openforis: `<a href="$t(urls.openforisWebsite)" target="_blank" rel="noopener noreferrer">$t(common.openForis)</a>`,
    openforisArenaWebsite: `<a href="$t(urls.openforisArenaWebsite)" target="_blank" rel="noopener noreferrer">$t(urls.openforisArenaWebsite)</a>`,
    supportForum: `<a href="$t(urls.supportForum)" target="_blank" rel="noopener noreferrer">$t(urls.supportForum)</a>`,
    arenaVideoTutorialsInFaoElearningAcademy: `<a href="https://elearning.fao.org/course/view.php?id=1455" target="_blank" rel="noopener noreferrer">FAO elearning Academy</a>`,
    arenaVideoTutorialsInYouTube: `<a href="https://www.youtube.com/playlist?list=PL0Rrgop7D4QAWSJMtRQojzKuhF4vPS6Rs" target="_blank" rel="noopener noreferrer">YouTube</a>`,
    arenaInGitHub: `<a href="https://github.com/openforis/arena" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena</a>`,
    arenaRScriptsInGitHub: `<a href="https://github.com/openforis/arena-r" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena-r</a>`,
  },
  surveyDefsLoader: {
    requireSurveyPublish: 'Bagian ini hanya tersedia jika survei sudah diterbitkan',
  },
  designerView: {
    formPreview: 'Pratinjau formulir',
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
}
