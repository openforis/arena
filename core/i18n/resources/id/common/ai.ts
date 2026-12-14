export default {
  aiExpression: {
    title: 'Buat ekspresi dari deskripsi',
    hint: 'Jelaskan dengan bahasa sehari-hari apa yang harus dilakukan ekspresi. AI akan menerjemahkannya ke sintaksis Arena. Tekan Ctrl+Enter untuk membuat.',
    placeholder: 'mis. tinggi pohon harus lebih besar dari 0 dan kurang dari 200',

    generate: 'Buat',
    generating: 'Membuat…',
    use: 'Gunakan ekspresi ini',
    useAnyway: 'Tetap gunakan',
    tryAgain: 'Coba deskripsi lain',
    parseError:
      'Ekspresi yang dibuat tidak dapat diurai dengan benar: {{message}}. Anda tetap dapat menerapkannya dan menyuntingnya secara manual, atau coba ubah susunan kalimatnya.',

    explain: {
      title: 'Jelaskan ekspresi ini',
      thinking: 'Meminta AI untuk menjelaskan ekspresi ini…',
      error: 'Gagal mengambil penjelasan: {{message}}',
      timeout: 'AI terlalu lama merespons. Silakan coba lagi.',
    },
  },

  aiBatch: {
    translateTitle: 'AI: Terjemahkan label',
    dataDictionaryTitle: 'AI: Deskripsi bidang',
    preparing: 'Menyiapkan…',
    progress: '{{done}} dari {{total}} permintaan AI selesai',
    stop: 'Hentikan',
    stopping: 'Menghentikan…',
    confirmStop: 'Hentikan proses AI? Hasil yang sudah ada tetap disimpan.',
    keepRunning: 'Tetap jalankan',
    stoppedCancelled: 'Dihentikan setelah {{done}} dari {{total}} permintaan AI. Hasil yang sudah ada tetap disimpan.',
    stoppedError:
      'Dihentikan setelah {{done}} dari {{total}} permintaan AI ({{message}}). Hasil yang sudah ada tetap disimpan.',
  },

  aiTranslation: {
    translateButton_other: 'Terjemahkan ke {{count}} bahasa lain',
    translateButton: 'Terjemahkan ke bahasa lain',

    success_other: 'Diterjemahkan ke {{count}} bahasa. Tinjau dan simpan.',
    success: 'Diterjemahkan. Tinjau dan simpan.',

    failed: 'Terjemahan gagal: {{message}}',
    sourceChanged: 'Teks berubah saat sedang diterjemahkan, sehingga terjemahan tidak diterapkan.',
  },
  aiActivityLog: {
    title: 'Ringkasan log aktivitas',
    summarizeButton: 'Ringkas',
    thinking: 'Mengumpulkan peristiwa dan meminta AI untuk meringkas…',
    error: 'Gagal mengambil ringkasan: {{message}}',
  },

  aiEngine: {
    unavailableTitle: 'Tidak tersedia',
    unavailable: {
      policyForbids: 'Kebijakan AI survei tidak mengizinkan penyedia ini untuk data ini.',
      notAvailable: 'Penyedia AI yang dipilih sedang tidak tersedia.',
      missingOnThisBrowser: 'Penyedia bawaan Anda berada di komputer lain.',
      notSetUp: 'Belum ada penyedia AI yang diatur. Tambahkan di pengaturan AI Anda.',
      invalidAddress:
        'Alamat server AI lokal Anda tidak valid (tanpa nama pengguna, kata sandi, ? atau #). Perbaiki di pengaturan AI Anda.',
    },
    localAddressInvalid: 'Alamat tidak boleh berisi nama pengguna, kata sandi, ? atau #.',
    action: {
      retry: 'Coba lagi',
      changePolicy: 'Ubah kebijakan AI survei',
      openSettings: 'Buka pengaturan AI',
    },
    consent: {
      title: 'Gunakan server AI lokal Anda?',
      destination: 'Permintaan untuk survei ini akan dikirim ke {{baseUrl}} ({{location}}).',
      destinationNoSurvey: 'Permintaan akan dikirim ke {{baseUrl}} ({{location}}).',
      model: 'Model: {{modelId}}',
      continue: 'Lanjutkan',
      chooseOther: 'Pilih penyedia lain',
      sends: 'Arena akan mengirim {{what}}.',
      revokeHint: 'Anda telah mengizinkan Arena mengirim permintaan ke server ini.',
      revoke: 'Cabut izin',
      revoked: 'Izin dicabut. Arena akan bertanya lagi sebelum permintaan berikutnya.',
    },
  },

  aiAnalysis: {
    area: 'Analisis',
    empty:
      'Tanyakan tentang data survei: misalnya, "Rata-rata tinggi pohon per plot". Saya mengusulkan kueri yang dapat Anda buka di Penjelajah.',
    mapLayerCard: {
      title: 'Lapisan peta {{label}}',
      titleLocation: 'Lokasi peta',
      search: 'Cari: {{text}}',
      showOnMap: 'Tampilkan di peta',
      missing: 'Lapisan ini sudah tidak tersedia.',
      noPermission: 'Anda tidak dapat membuka peta survei ini.',
    },
    queryCard: {
      title: 'Kueri {{queryId}}',
      columns: 'Kolom',
      filter: 'Filter',
      openInExplorer: 'Buka di Penjelajah',
      showAsChart: 'Tampilkan sebagai grafik',
      missing: 'Kueri ini sudah tidak tersedia.',
    },
    recordDataNotice: {
      message: 'Percakapan ini berisi data catatan. Lanjutkan dengan server AI lokal, atau mulai percakapan baru.',
      newConversation: 'Percakapan baru',
    },
  },

  aiCleaning: {
    area: 'Pembersihan',
    empty:
      'Tanyakan kepada saya tentang kesalahan validasi atau nilai yang mencurigakan. Saya mengusulkan suntingan catatan; Anda meninjau dan menerapkannya.',
    rowAction: {
      askAssistant: 'Tanya asisten',
      question: 'Mengapa nilai ini tidak valid, dan bagaimana cara memperbaikinya?',
      busy: 'Asisten masih menjawab. Tunggu hingga selesai atau hentikan terlebih dahulu.',
    },
    card: {
      empty: '(kosong)',
      newErrors: 'Kesalahan baru di catatan ini: {{count}}',
      applySelected: 'Terapkan yang dipilih ({{count}})',
      retryFailed: 'Coba lagi yang gagal ({{count}})',
      applying: 'Menerapkan… {{done}} dari {{total}}',
      counts: 'Diterapkan: {{applied}} · Konflik: {{conflict}} · Gagal: {{failed}}',
    },
    badge: {
      fixes: 'Memperbaiki kesalahan',
      stillInvalid: 'Masih tidak valid',
      noErrors: 'Tidak ada kesalahan',
    },
    result: {
      applied: 'Diterapkan',
      conflict: 'Tidak diterapkan: nilai telah berubah sejak diusulkan',
      failed: 'Gagal: {{message}}',
      skipped: 'Dilewati',
    },
  },
  aiPolicy: {
    dataClass: {
      schema: 'desain survei',
      data: 'data catatan',
    },
    // used inside appErrors:aiPolicyRefused ("… sending X to <hostingClass>")
    hostingClass: {
      onDevice: 'perangkat ini',
      orgHosted: 'server organisasi',
      cloud: 'cloud',
      unknown: 'layanan AI yang tidak dikenal',
    },
    level: {
      off: 'Nonaktif',
      onDevice: 'Di perangkat ini',
      orgHosted: 'Server organisasi',
      cloud: 'Cloud',
    },
    blocked: {
      schema: {
        off: 'Kebijakan AI survei ini tidak mengizinkan AI pada desain survei.',
        onDevice: 'Kebijakan AI survei ini menyimpan desain survei di perangkat ini.',
        orgHosted: 'Kebijakan AI survei ini menyimpan desain survei di server organisasi.',
      },
      data: {
        off: 'Kebijakan AI survei ini tidak mengizinkan AI pada data catatan.',
        onDevice: 'Kebijakan AI survei ini menyimpan data catatan di perangkat ini.',
        orgHosted: 'Kebijakan AI survei ini menyimpan data catatan di server organisasi.',
      },
    },
    blockedByInstance: {
      schema: 'Instans Arena ini tidak mengizinkan pengiriman desain survei ke layanan AI ini.',
      data: 'Instans Arena ini tidak mengizinkan pengiriman data catatan ke layanan AI ini.',
    },
    openPolicyTab: 'Buka kebijakan AI',
  },

  aiDataLocation: {
    cloud: 'Cloud',
    cloudWithProvider: 'Cloud · {{provider}}',
    orgHosted: 'Server organisasi',
    onDevice: 'Di perangkat ini',
    onDeviceWithEngine: 'Di perangkat ini · {{engine}}',
    orgHostedWithEngine: 'Server organisasi · {{engine}}',
    ariaLabel: 'Data diproses oleh: {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
