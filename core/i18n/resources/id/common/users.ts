export default {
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
  userPasswordChangeView: {
    changingPasswordForUser: 'Mengubah kata sandi untuk pengguna: {{user}}',
    oldPassword: 'Kata sandi lama',
    newPassword: 'Kata sandi baru',
    confirmPassword: 'Konfirmasi kata sandi baru',
    changePassword: 'Ubah kata sandi',
    passwordChangedSuccessfully: 'Kata sandi berhasil diubah!',
    notAuthorizedToChangePasswordOfAnotherUser: 'Anda tidak berwenang mengubah kata sandi pengguna lain',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Undang pengguna {{email}} sebagai Administrator Sistem?',
    confirmInviteSystemAdmin_other: 'Undang pengguna {{email}} sebagai Administrator Sistem?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(userInviteView.skippedEmailsNotice)`,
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
        $t(userInviteView.groupPermissions.dataAnalyst)`,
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
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Survei:
          <ul>
            <li>menyunting survei sendiri</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Data:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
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
            $t(userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(userInviteView.groupPermissions.dataEditorData)
        <li>mengakses alat Validasi data</li>
        <li>mengirim catatan ke fase “Analisis”</li>`,
      dataEditor: `
        <li>Data:
          <ul>$t(userInviteView.groupPermissions.dataEditorData)</ul>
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
}
