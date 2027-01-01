export default {
  email: {
    title: 'Layanan email',
    info: 'Pengaturan dibaca dari variabel lingkungan server: untuk mengubahnya, edit variabel tersebut lalu mulai ulang Arena.',
    notConfigured:
      'Layanan email belum dikonfigurasi: tidak ada email yang dikirim (misalnya undangan dan pengaturan ulang kata sandi). Atur EMAIL_SERVICE (sendgrid, office365, atau amazonSES) beserta pengaturannya di variabel lingkungan server, lalu mulai ulang Arena.',
    from: 'Alamat pengirim',
    server: 'Server email',
    service: 'Layanan',
    supportEmail: 'Alamat dukungan',
    test: {
      failed: 'Email uji tidak terkirim: {{error}}',
      send: 'Kirim email uji',
      sent: 'Email uji diterima oleh layanan email untuk dikirim ke {{to}}. Jika tidak sampai, periksa juga folder Spam/Junk.',
      to: 'Kirim email uji ke',
    },
  },
}
