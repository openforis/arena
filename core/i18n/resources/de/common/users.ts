export default {
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Angenommen',
      CREATED: 'Ausstehend',
      SELF_REGISTERED: 'Selbst registriert',
    },
    acceptedBy: 'Angenommen von',
    dateAccepted: 'Angenommen am',
    createdSurvey: 'Erstellte Erhebung',
    registrationComplete: 'Registrierung abgeschlossen',
    acceptRequest: {
      accept: 'Annehmen',
      acceptRequestAndCreateSurvey: 'Anfrage annehmen und Erhebung erstellen',
      confirmAcceptRequestAndCreateSurvey:
        'Zugriffsanfrage für **{{email}}** als **{{role}}** annehmen und die neue Erhebung **{{surveyName}}** erstellen?',
      error: 'Fehler beim Annehmen der Zugriffsanfrage: {{error}}',
      requestAcceptedSuccessfully: 'Zugriffsanfrage erfolgreich angenommen. $t(common.emailSentConfirmation)',
      surveyLabelInitial: '(Name und Bezeichnung der Erhebung nach Bedarf ändern)',
      surveyName: 'Name der Erhebung',
      newSurvey: 'Neue Erhebung',
      requestDetails: 'Anfragedetails',
      template: 'Vorlage',
    },
  },
  userView: {
    scale: 'Skalieren',
    rotate: 'Drehen',
    dragAndDrop: 'Bild oben ablegen oder',
    upload: 'Hochladen',
    remove: 'Profilbild entfernen?',
    sendNewInvitation: 'Neue Einladung senden',
    removeFromSurvey: 'Aus Erhebung entfernen',
    confirmRemove: 'Möchten Sie {{user}} wirklich den Zugriff auf die Erhebung {{survey}} entziehen?',
    removeUserConfirmation: 'Benutzer {{user}} wurde aus der Erhebung {{survey}} entfernt',
    maxSurveysUserCanCreate: 'Maximale Anzahl erstellbarer Erhebungen',
    preferredUILanguage: {
      label: 'Bevorzugte Oberflächensprache',
      auto: 'Automatisch erkannt ({{detectedLanguage}})',
    },
    newPassword: 'Passwort',
    confirmPassword: 'Passwort bestätigen',
    manageTwoFactorDevices: {
      label: '2FA verwalten',
      title: 'Geräte für Zwei-Faktor-Authentifizierung verwalten',
    },
  },
  userPasswordChangeView: {
    changingPasswordForUser: 'Passwort für Benutzer {{user}} ändern',
    oldPassword: 'Altes Passwort',
    newPassword: 'Neues Passwort',
    confirmPassword: 'Neues Passwort bestätigen',
    changePassword: 'Passwort ändern',
    passwordChangedSuccessfully: 'Passwort erfolgreich geändert!',
    notAuthorizedToChangePasswordOfAnotherUser:
      'Sie sind nicht berechtigt, das Passwort eines anderen Benutzers zu ändern',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Benutzer {{email}} als Systemadministrator einladen?',
    confirmInviteSystemAdmin_other: 'Benutzer {{email}} als Systemadministratoren einladen?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice:
      '{{skppedEmailsCount}} Adressen wurden übersprungen (sie wurden bereits zu dieser Erhebung eingeladen): {{skippedEmails}}',
    invalidEmailsWarning:
      'Die E-Mail-Adresse {{emails}} war nicht erreichbar und existiert möglicherweise nicht. Sie bleibt unten in der Liste; korrigieren oder entfernen Sie sie und versuchen Sie es erneut.',
    invalidEmailsWarning_other:
      'Die E-Mail-Adressen {{emails}} waren nicht erreichbar und existieren möglicherweise nicht. Sie bleiben unten in der Liste; korrigieren oder entfernen Sie sie und versuchen Sie es erneut.',
    groupPermissions: {
      label: 'Berechtigungen',
      systemAdmin: `
        <li>Vollständige Systemzugriffsrechte</li>`,
      surveyManager: `
        <li>Erhebungen:
          <ul>
            <li>erstellen</li>
            <li>klonen</li>
            <li>eigene Erhebungen bearbeiten</li>
            <li>eigene Erhebungen löschen</li>
          </ul>
        </li>
        <li>Benutzer:
          <ul>
            <li>Benutzer zu eigenen Erhebungen einladen</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Erhebungen:
          <ul>
            <li>klonen</li>
            <li>eigene Erhebungen bearbeiten</li>
            <li>eigene Erhebungen löschen</li>
          </ul>
        </li>
        <li>Benutzer:
          <ul>
            <li>Benutzer zu eigenen Erhebungen einladen</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Erhebungen:
          <ul>
            <li>eigene Erhebungen bearbeiten</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Daten:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
            <li>auf das Kartenwerkzeug zugreifen</li>
          </ul>
        </li>
        <li>Analyse:
          <ul>
            <li>vollständige Zugriffsrechte auf alle Werkzeuge</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Daten:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(userInviteView.groupPermissions.dataEditorData)
        <li>auf Datenvalidierungswerkzeuge zugreifen</li>
        <li>Datensätze an die Phase „Analyse“ übermitteln</li>`,
      dataEditor: `
        <li>Daten:
          <ul>$t(userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>neue Datensätze hinzufügen (eigene Erhebungen)</li>
        <li>vorhandene Datensätze bearbeiten (eigene Erhebungen)</li>
        <li>Datensätze an die Phase „Bereinigung“ übermitteln</li>`,
      surveyGuest: `
        <li>Daten:
          <ul>
            <li>Datensätze eigener Erhebungen ohne Bearbeitungsrecht anzeigen</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Nachricht (optional)',
    messageInfo: `Die Nachricht erscheint in der an den Benutzer gesendeten E-Mail.
Sie kann als einfacher Text oder in Markdown (https://www.markdownguide.org) verfasst werden.`,
    sendInvitation: 'Einladung senden',
    surveyNotPublishedWarning: `**Warnung**: Die Erhebung ist nicht veröffentlicht.
      Benutzer können nur mit den Rollen ***$t(auth:authGroups.systemAdmin.label)*** und ***$t(auth:authGroups.surveyAdmin.label)*** eingeladen werden.
      Veröffentlichen Sie die Erhebung zuerst, wenn Sie Benutzer mit anderen Rollen einladen möchten.`,
    typeEmail: 'E-Mail-Adresse eingeben und anschließend auf „Hinzufügen“ klicken',
  },
  user: {
    mapApiKeys: {
      title: 'Karten-API-Schlüssel',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'Dieser API-Schlüssel ist gültig',
      keyIsNotCorrect: 'Dieser API-Schlüssel ist NICHT gültig',
    },
    title: 'Anrede',
    titleValues: {
      mr: 'Herr',
      ms: 'Frau',
      preferNotToSay: 'Keine Angabe',
    },
  },
}
