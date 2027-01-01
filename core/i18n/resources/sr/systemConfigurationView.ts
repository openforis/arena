export default {
  email: {
    title: 'Servis e-pošte',
    info: 'Podešavanja su pročitana iz promjenljivih okruženja servera: da biste ih promijenili, izmijenite promjenljive i ponovo pokrenite Arena.',
    notConfigured:
      'Servis e-pošte nije konfigurisan: e-poruke (npr. pozivnice i resetovanje lozinke) se ne šalju. Podesite EMAIL_SERVICE (sendgrid, office365 ili amazonSES) i njegove postavke u promjenljivim okruženja servera, a zatim ponovo pokrenite Arena.',
    from: 'Adresa pošiljaoca',
    server: 'Server e-pošte',
    service: 'Servis',
    supportEmail: 'Adresa podrške',
    test: {
      failed: 'Probna e-poruka nije poslata: {{error}}',
      send: 'Pošalji probnu e-poruku',
      sent: 'Servis e-pošte je prihvatio probnu e-poruku za isporuku na {{to}}. Ako ne stigne, provjerite i fasciklu za neželjenu poštu.',
      to: 'Pošalji probnu e-poruku na',
    },
  },
}
