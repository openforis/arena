export default {
  email: {
    title: "Service d'e-mail",
    info: "Paramètres lus dans les variables d'environnement du serveur : pour les modifier, changez les variables et redémarrez Arena.",
    notConfigured:
      "Le service d'e-mail n'est pas configuré : aucun e-mail n'est envoyé (par ex. invitations et réinitialisations de mot de passe). Définissez EMAIL_SERVICE (sendgrid, office365 ou amazonSES) et ses paramètres dans les variables d'environnement du serveur, puis redémarrez Arena.",
    from: "Adresse de l'expéditeur",
    server: 'Serveur de messagerie',
    service: 'Service',
    supportEmail: "Adresse d'assistance",
    test: {
      failed: 'E-mail de test non envoyé : {{error}}',
      send: "Envoyer l'e-mail de test",
      sent: "E-mail de test accepté par le service d'e-mail pour être remis à {{to}}. S'il n'arrive pas, vérifiez aussi le dossier Spam/Courrier indésirable.",
      to: 'Envoyer un e-mail de test à',
    },
  },
}
