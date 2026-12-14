export default {
  accessRequestDate: 'Tanggal permintaan akses',
  confirmUserWillBeSystemAdmin: 'Pengguna akan menjadi administrator sistem. Lanjutkan?',
  copyInvitationLink: 'Salin tautan undangan ke papan klip',
  copyInvitationLinkConfirmMessage: `Jika pengguna yang diundang belum menerima email apa pun di alamat {{email}},
Anda dapat menyalin tautan undangan ke papan klip dan membagikannya kepadanya dengan cara lain.

Salin tautan undangan ke papan klip?`,
  copyPasswordResetLink: 'Salin tautan pengaturan ulang kata sandi ke papan klip?',
  copyPasswordResetLinkConfirmMessage: `Jika pengguna telah mengatur ulang kata sandinya tetapi belum menerima email apa pun di alamat {{email}},
Anda dapat menyalin tautan pengaturan ulang kata sandi ke papan klip dan membagikannya kepadanya dengan cara lain.

Salin tautan pengaturan ulang kata sandi ke papan klip?`,
  editSurveyUserExtraPropsForUser: 'Sunting properti tambahan pengguna survei untuk pengguna "{{userName}}"',
  filterPlaceholder: 'Filter berdasarkan nama atau email',
  invitationExpiredClickToSendAgainTheInvitation: 'Undangan kedaluwarsa: klik untuk mengirim ulang undangan',
  invitationLinkCopiedToClipboard: 'Tautan undangan disalin ke papan klip Anda',
  invitedBy: 'Diundang oleh',
  invitedDate: 'Tanggal diundang',
  inviteUser: 'Undang',
  lastLogin: 'Terakhir masuk',
  moreThan30DaysAgo: 'Lebih dari 30 hari yang lalu',
  notAcceptedYet: 'Undangan belum diterima',
  passwordResetLink: 'Tautan pengaturan ulang kata sandi',
  passwordResetLinkCopiedToClipboard: 'Tautan pengaturan ulang kata sandi disalin ke papan klip Anda',
  prefs: {
    title: 'Preferensi notifikasi',
    notifyOnUserAccessRequest: 'Permintaan akses pengguna baru',
    notifyOnUserSelfRegistration: 'Pendaftaran mandiri pengguna baru',
  },
  profile: {
    sectionsNav: 'Bagian profil',
    newUser: 'Pengguna baru',
    changePicture: 'Ubah foto',
    profilePicture: 'Foto profil',
    unsavedChanges: 'Anda memiliki perubahan yang belum disimpan',
    invitationExpired: 'Undangan kedaluwarsa sebelum pengguna menerimanya.',
    invitationExpiredShort: 'Undangan kedaluwarsa',
    systemAdminDescription: 'Akses penuh ke setiap survei dan ke manajemen pengguna.',
    surveyManagerDescription: 'Dapat membuat survei baru.',
    twoFactorDescription: 'Perangkat yang membuat kode verifikasi yang diminta saat masuk.',
    notifyOnUserAccessRequestDescription: 'Kirimi saya email saat seseorang meminta akses ke Arena.',
    notifyOnUserSelfRegistrationDescription: 'Kirimi saya email saat seseorang membuat akun di Arena.',
    removeFromSurveyDescription: 'Pengguna tidak akan lagi memiliki akses ke survei "{{survey}}".',
    sections: {
      personal: 'Informasi pribadi',
      personalDescription: 'Cara pengguna ditampilkan kepada pengguna lain.',
      personalDescriptionOwn: 'Cara Anda ditampilkan kepada pengguna lain.',
      access: 'Akses & izin',
      accessDescription: 'Apa yang dapat dilakukan pengguna di survei saat ini dan di Arena.',
      security: 'Masuk & keamanan',
      securityDescription: 'Cara pengguna dapat masuk ke Arena.',
      securityDescriptionOwn: 'Cara Anda dapat masuk ke Arena dan melindungi akun Anda.',
      integrations: 'Integrasi',
      integrationsDescription: 'Kunci pribadi Anda untuk layanan peta.',
      aiFeaturesDescription: 'Bantuan AI di Arena dan penyedia AI yang digunakan untuk permintaan Anda.',
      notificationsDescription: 'Email yang dikirim Arena kepada Anda.',
      activity: 'Aktivitas masuk',
      activityDescription:
        'Di mana dan kapan akun Anda digunakan: sesi terbuka dan proses masuk dalam 90 hari terakhir.',
    },
  },
  registered: 'Terdaftar',
  registrationCompleted: 'Pendaftaran selesai',
  roleInCurrentSurvey: 'Peran di survei saat ini',
  roleInSurvey: 'Peran di survei',
  signInActivity: {
    sessions: 'Sesi terbuka ({{count}})',
    signIns: 'Proses masuk terbaru ({{count}})',
    noSessions: 'Tidak ada sesi terbuka.',
    noSignIns: 'Belum ada proses masuk yang tercatat.',
    lastActivity: 'Aktivitas terakhir: {{date}}',
    emailAndPassword: 'Email dan kata sandi',
    unknownApp: 'Aplikasi tidak dikenal',
    browser: 'Peramban',
    operatingSystem: 'Sistem operasi',
    device: 'Perangkat',
    loadError: 'Aktivitas masuk tidak dapat dimuat.',
    retentionInfo: 'Proses masuk disimpan selama 90 hari. Negara diperkirakan dari alamat IP.',
    ipGeolocationCredit: 'Geolokasi IP oleh DB-IP',
  },
  signInMethods: {
    title: 'Metode masuk',
    password: 'Kata sandi',
    passwordSet: 'Sudah ditetapkan',
    passwordNotSet: 'Belum ditetapkan: masuk dengan penyedia eksternal',
    setPassword: 'Tetapkan kata sandi',
    linkWith: 'Tautkan {{provider}}',
    unlink: 'Lepaskan tautan',
    lastUsed: 'terakhir digunakan {{date}}',
    lastMethodHint: 'Tetapkan kata sandi atau tautkan penyedia lain sebelum melepaskan tautan metode masuk terakhir.',
    unlinkConfirm: 'Lepaskan tautan {{provider}}? Penyedia ini tidak dapat lagi digunakan untuk masuk ke akun ini.',
    unlinkLastMethodConfirm:
      'Lepaskan tautan {{provider}}? Ini adalah metode masuk terakhir pengguna ini: mereka hanya dapat masuk kembali dengan "Lupa kata sandi?".',
    linked: 'Penyedia ditautkan ke akun Anda.',
    unlinked: 'Tautan penyedia dilepaskan.',
  },
  surveyExtraProp: {
    label: 'Properti tambahan survei',
    label_other: 'Properti tambahan survei',
  },
  surveyName: 'Nama survei',
  surveysDraft: 'Survei (draf)',
  surveysPublished: 'Survei (diterbitkan)',
  updateUserConfirmation: 'Pengguna {{name}} telah diperbarui',
  user: {
    mapApiKeys: {
      title: 'Kunci API Peta',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'Kunci API ini valid',
      keyIsNotCorrect: 'Kunci API ini TIDAK valid',
    },
    title: 'Sapaan',
    titleValues: {
      mr: 'Bapak',
      ms: 'Ibu',
      preferNotToSay: 'Memilih untuk tidak menyebutkan',
    },
  },
  userGroup: {
    new: 'Grup Baru',
    edit: 'Sunting Grup',
    name: 'Nama',
    label: 'Label',
    qualifier: 'Kualifikasi {{index}}',
    qualifier_other: 'Kualifikasi',
    qualifierKey: 'Kunci',
    qualifierValue: 'Nilai',
    addQualifier: 'Tambah kualifikasi',
    members: 'Anggota',
    addMember: 'Tambah anggota',
    noMembers: 'Belum ada anggota',
    memberAlreadyInGroup: 'Saat ini di "{{groupName}}"',
    tabs: {
      groups: 'Grup Pengguna',
      assignments: 'Penugasan Grup',
      report: 'Laporan Anggota',
    },
    memberName: 'Nama Anggota',
    memberEmail: 'Email Anggota',
    memberRole: 'Peran Survei',
    memberStatus: 'Status',
    status: {
      INVITED: 'Diundang',
      ACCEPTED: 'Diterima',
      FORCE_CHANGE_PASSWORD: 'Wajib mengubah kata sandi',
    },
    unassigned: 'Belum ditugaskan',
    confirmDelete: 'Hapus grup "{{name}}"? Anggotanya akan menjadi tidak ditugaskan. Lanjutkan?',
    deleteConfirmed: 'Grup "{{name}}" telah dihapus',
    saveConfirmed: 'Grup "{{name}}" telah disimpan',
    confirmReassign: '{{userName}} saat ini berada di grup "{{groupName}}". Pindahkan ke grup ini?',
    notFound: 'Grup tidak ditemukan',
    readableGroups: 'Dapat melihat catatan dari',
    readableGroupsInfo:
      'Anggota grup ini dapat melihat, mengekspor, dan mengunduh (juga di Arena Mobile) catatan dari grup yang dipilih, tetapi tidak dapat menyuntingnya',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Undang pengguna {{email}} sebagai Administrator Sistem?',
    confirmInviteSystemAdmin_other: 'Undang pengguna {{email}} sebagai Administrator Sistem?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(usersView:userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `{{skppedEmailsCount}} alamat telah dilewati (alamat tersebut sudah pernah diundang ke survei ini sebelumnya): {{skippedEmails}}`,
    invalidEmailsWarning: `Alamat email {{emails}} tidak dapat dihubungi dan mungkin tidak ada. Alamat ini tetap disimpan di daftar di bawah: harap perbaiki atau hapus, lalu coba undang lagi.`,
    invalidEmailsWarning_other: `Alamat email {{emails}} tidak dapat dihubungi dan mungkin tidak ada. Alamat-alamat ini tetap disimpan di daftar di bawah: harap perbaiki atau hapus, lalu coba undang lagi.`,
    groupPermissions: {
      label: 'Izin',
      systemAdmin: `
        <li>Hak akses sistem penuh</li>`,
      surveyManager: `
        <li>Survei:
          <ul>
            <li>membuat</li>
            <li>mengklon</li>
            <li>menyunting survei sendiri</li>
            <li>menghapus survei sendiri</li>
          </ul>
        </li>
        <li>Pengguna:
          <ul>
            <li>mengundang pengguna ke survei sendiri</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Survei:
          <ul>
            <li>mengklon</li>
            <li>menyunting survei sendiri</li>
            <li>menghapus survei sendiri</li>
          </ul>
        </li>
        <li>Pengguna:
          <ul>
            <li>mengundang pengguna ke survei sendiri</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Survei:
          <ul>
            <li>menyunting survei sendiri</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Data:
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
            <li>mengakses alat Peta</li>
          </ul>
        </li>
        <li>Analisis:
          <ul>
            <li>hak akses penuh ke semua alat</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Data:
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(usersView:userInviteView.groupPermissions.dataEditorData)
        <li>mengakses alat Validasi data</li>
        <li>mengirim catatan ke fase “Analisis”</li>`,
      dataEditor: `
        <li>Data:
          <ul>$t(usersView:userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>menambahkan catatan baru (survei sendiri)</li>
        <li>menyunting catatan yang ada (survei sendiri)</li>
        <li>mengirim catatan ke fase “Pembersihan”</li>`,
      surveyGuest: `
        <li>Data:
          <ul>
            <li>melihat catatan (survei sendiri), tanpa menyuntingnya</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Pesan (opsional)',
    messageInfo: `Pesan akan muncul di email yang dikirim ke pengguna.
Pesan dapat berupa teks biasa atau bahasa Markdown (https://www.markdownguide.org).`,
    sendInvitation: 'Kirim undangan',
    surveyNotPublishedWarning: `**Peringatan**: survei belum diterbitkan.
      Pengguna hanya dapat diundang dengan peran ***$t(auth:authGroups.systemAdmin.label)*** dan ***$t(auth:authGroups.surveyAdmin.label)***.
      Jika Anda ingin mengundang pengguna dengan peran lain, Anda harus menerbitkan survei terlebih dahulu.`,
    typeEmail: 'Ketik alamat email, lalu tekan tombol Tambah',
  },
  userNotInvitedToAnySurvey: `Pengguna tidak diundang ke survei mana pun`,
  userPasswordChangeView: {
    changingPasswordForUser: 'Mengubah kata sandi untuk pengguna: {{user}}',
    oldPassword: 'Kata sandi lama',
    newPassword: 'Kata sandi baru',
    confirmPassword: 'Konfirmasi kata sandi baru',
    changePassword: 'Ubah kata sandi',
    passwordChangedSuccessfully: 'Kata sandi berhasil diubah!',
    notAuthorizedToChangePasswordOfAnotherUser: 'Anda tidak berwenang mengubah kata sandi pengguna lain',
  },
  userRemovedFromSurveyGoToSurveysRequired: `Anda telah dikeluarkan dari survei ini.
Tekan Buka survei untuk membuka daftar survei.`,
  userRoleUpdatedRefreshRequired: `Peran Anda di survei ini telah diperbarui.
$t(common.pressRefreshToReloadPage)`,
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Diterima',
      CREATED: 'Tertunda',
      SELF_REGISTERED: 'Mendaftar sendiri',
    },
    acceptedBy: 'Diterima oleh',
    dateAccepted: 'Tanggal diterima',
    createdSurvey: 'Survei yang dibuat',
    registrationComplete: 'Pendaftaran selesai',
    acceptRequest: {
      accept: 'Terima',
      acceptRequestAndCreateSurvey: 'Terima permintaan dan buat survei',
      confirmAcceptRequestAndCreateSurvey:
        'Terima permintaan akses untuk **{{email}}** sebagai **{{role}}** dan buat survei baru **{{surveyName}}**?',
      error: 'Kesalahan saat menerima permintaan akses: {{error}}',
      requestAcceptedSuccessfully: 'Permintaan akses berhasil diterima. $t(common.emailSentConfirmation)',
      surveyLabelInitial: '(Ubah nama dan label survei sesuai kebutuhan)',
      surveyName: 'Nama Survei',
      newSurvey: 'Survei baru',
      requestDetails: 'Detail permintaan',
      template: 'Templat',
    },
  },
  usersBackup: {
    menu: 'Cadangkan / Pulihkan',
    backup: 'Cadangkan pengguna',
    backupTitle: 'Cadangkan pengguna',
    backupInfo:
      'Pengguna akan diekspor beserta peran survei dan grup penggunanya, sehingga dapat dipulihkan ke server Arena lain. Perangkat 2FA tidak diekspor.',
    exportScope: {
      all: 'Semua pengguna',
      selected: 'Pengguna terpilih ({{count}})',
      emails: 'Pengguna dengan email berikut',
      emailsPlaceholder: 'Satu email per baris (atau dipisahkan dengan koma)',
    },
    includePasswords: 'Sertakan kata sandi',
    passwordsWarning:
      'File cadangan akan berisi hash kata sandi: simpan di tempat yang aman dan hapus setelah digunakan.',
    restore: 'Pulihkan pengguna',
    restoreTitle: 'Pulihkan pengguna dari cadangan',
    restoreInfo: `- Pengguna dicocokkan berdasarkan email
- Peran survei dan grup pengguna dicocokkan berdasarkan nama survei dan nama grup
- Peran dan grup pengguna dari survei yang tidak ada di server ini diabaikan
- Setelah menekan "Pulihkan pengguna", Anda dapat memilih tindakan untuk setiap pengguna`,
    backupFileInfo: 'Cadangan dibuat oleh {{email}} pada {{date}} (server: {{serverUrl}})',
    passwordsNotIncluded:
      'Kata sandi tidak disertakan dalam cadangan ini: pengguna baru harus mengatur ulang kata sandinya',
    allNewUsers: 'Semua pengguna baru ({{count}})',
    allExistingUsers: 'Semua pengguna yang sudah ada ({{count}})',
    userStatus: 'Status',
    userActionHeader: 'Tindakan',
    userNew: 'Baru',
    userExisting: 'Sudah ada',
    userAction: {
      insert: 'Tambah',
      skip: 'Lewati',
      updateRoles: 'Perbarui peran survei',
      updateAll: 'Perbarui peran survei dan detail',
    },
    sysAdmin: 'Admin sistem',
    restorePassword: 'Kata sandi',
    restorePasswordInfo:
      'Pulihkan kata sandi yang tersimpan di cadangan (hanya saat menambahkan pengguna atau memperbarui detailnya)',
    userActionShort: {
      insert: 'Tambah',
      skip: 'Lewati',
      updateRoles: 'Peran',
      updateAll: 'Peran + detail',
    },
    details: {
      survey: 'Survei',
      roleInBackup: 'Peran di cadangan',
      currentRole: 'Peran saat ini',
      notFoundInThisServer: '(tidak ditemukan di server ini)',
      userGroup: 'Grup pengguna',
      inBackup: 'Di cadangan',
      currentMember: 'Anggota saat ini',
    },
    summaryImported: 'Pengguna dipulihkan',
    summary: {
      usersTotal: 'Pengguna di cadangan: {{count}}',
      usersInserted: 'Pengguna baru: {{count}}',
      usersUpdated: 'Pengguna diperbarui: {{count}}',
      usersSkipped: 'Pengguna dilewati: {{count}}',
      authGroupsAdded: 'Peran survei ditambahkan: {{count}}',
      userGroupsAdded: 'Keanggotaan grup pengguna ditambahkan: {{count}}',
    },
    surveysNotFound: 'Survei tidak ditemukan (peran diabaikan): {{names}}',
    userGroupsNotFound: 'Grup pengguna tidak ditemukan (keanggotaan diabaikan): {{names}}',
  },
  userSurveys: 'Survei Pengguna',
  userView: {
    scale: 'Skala',
    rotate: 'Putar',
    dragAndDrop: 'Letakkan gambar di atas atau',
    upload: 'Unggah',
    remove: 'Hapus foto profil?',
    sendNewInvitation: 'Kirim undangan baru',
    removeFromSurvey: 'Hapus dari survei',
    confirmRemove: 'Apakah Anda yakin ingin mencabut akses {{user}} dari survei {{survey}}?',
    removeUserConfirmation: 'Pengguna {{user}} telah dihapus dari survei {{survey}}',
    maxSurveysUserCanCreate: 'Jumlah maks. survei yang dapat dibuat pengguna',
    preferredUILanguage: {
      label: 'Bahasa antarmuka pilihan',
      auto: 'Terdeteksi otomatis ({{detectedLanguage}})',
    },
    newPassword: 'Kata sandi',
    confirmPassword: 'Konfirmasi kata sandi',
    manageTwoFactorDevices: {
      label: 'Kelola 2FA',
      title: 'Kelola Perangkat Autentikasi Dua Faktor',
    },
  },
}
