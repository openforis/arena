export default {
  email: {
    title: 'E-Mail-Dienst',
    info: 'Einstellungen aus den Umgebungsvariablen des Servers: Um sie zu ändern, passen Sie die Variablen an und starten Sie Arena neu.',
    notConfigured:
      'Der E-Mail-Dienst ist nicht konfiguriert: Es werden keine E-Mails gesendet (z. B. Einladungen und Passwortrücksetzungen). Setzen Sie EMAIL_SERVICE (sendgrid, office365 oder amazonSES) und die zugehörigen Einstellungen in den Umgebungsvariablen des Servers und starten Sie Arena neu.',
    from: 'Absenderadresse',
    server: 'Mailserver',
    service: 'Dienst',
    supportEmail: 'Support-Adresse',
    test: {
      failed: 'Test-E-Mail nicht gesendet: {{error}}',
      send: 'Test-E-Mail senden',
      sent: 'Test-E-Mail vom E-Mail-Dienst zur Zustellung an {{to}} angenommen. Falls sie nicht ankommt, prüfen Sie auch den Spam-/Junk-Ordner.',
      to: 'Test-E-Mail senden an',
    },
  },
}
