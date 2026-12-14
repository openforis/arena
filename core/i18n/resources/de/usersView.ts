export default {
  accessRequestDate: 'Datum der Zugriffsanfrage',
  confirmUserWillBeSystemAdmin: 'Der Benutzer wird Systemadministrator. Fortfahren?',
  copyInvitationLink: 'Einladungslink in die Zwischenablage kopieren',
  copyInvitationLinkConfirmMessage: `Falls der eingeladene Benutzer unter {{email}} keine E-Mail erhalten hat,
können Sie den Einladungslink in die Zwischenablage kopieren und auf anderem Weg weitergeben.

Einladungslink in die Zwischenablage kopieren?`,
  copyPasswordResetLink: 'Link zum Zurücksetzen des Passworts in die Zwischenablage kopieren?',
  copyPasswordResetLinkConfirmMessage: `Falls der Benutzer sein Passwort zurückgesetzt, aber unter {{email}} keine E-Mail erhalten hat,
können Sie den Link zum Zurücksetzen des Passworts in die Zwischenablage kopieren und auf anderem Weg weitergeben.

Link zum Zurücksetzen des Passworts in die Zwischenablage kopieren?`,
  editSurveyUserExtraPropsForUser: 'Zusätzliche Erhebungsbenutzereigenschaften für „{{userName}}“ bearbeiten',
  inviteUser: 'Einladen',
  invitationExpiredClickToSendAgainTheInvitation: 'Einladung abgelaufen: Klicken Sie, um sie erneut zu senden',
  invitationLinkCopiedToClipboard: 'Einladungslink in die Zwischenablage kopiert',
  invitedBy: 'Eingeladen von',
  invitedDate: 'Einladungsdatum',
  lastLogin: 'Letzte Anmeldung',
  moreThan30DaysAgo: 'Vor mehr als 30 Tagen',
  notAcceptedYet: 'Einladung noch nicht angenommen',
  passwordResetLinkCopiedToClipboard: 'Link zum Zurücksetzen des Passworts in die Zwischenablage kopiert',
  passwordResetLink: 'Link zum Zurücksetzen des Passworts',
  registered: 'Registriert',
  registrationCompleted: 'Registrierung abgeschlossen',
  signInMethods: {
    title: 'Anmeldemethoden',
    password: 'Passwort',
    passwordSet: 'Festgelegt',
    passwordNotSet: 'Nicht festgelegt: Anmeldung über einen externen Anbieter',
    setPassword: 'Passwort festlegen',
    linkWith: '{{provider}} verknüpfen',
    unlink: 'Verknüpfung aufheben',
    lastUsed: 'zuletzt verwendet am {{date}}',
    lastMethodHint:
      'Legen Sie ein Passwort fest oder verknüpfen Sie einen anderen Anbieter, bevor Sie die letzte Anmeldemethode entfernen.',
    unlinkConfirm:
      'Verknüpfung mit {{provider}} aufheben? Der Anbieter kann danach nicht mehr zur Anmeldung bei diesem Konto verwendet werden.',
    unlinkLastMethodConfirm:
      'Verknüpfung mit {{provider}} aufheben? Dies ist die letzte Anmeldemethode dieses Benutzers. Der Zugriff ist danach nur über „Passwort vergessen?“ wieder möglich.',
    linked: 'Anbieter mit Ihrem Konto verknüpft.',
    unlinked: 'Verknüpfung mit dem Anbieter aufgehoben.',
  },
  profile: {
    sectionsNav: 'Profilbereiche',
    newUser: 'Neuer Benutzer',
    changePicture: 'Bild ändern',
    profilePicture: 'Profilbild',
    unsavedChanges: 'Sie haben ungespeicherte Änderungen',
    invitationExpired: 'Die Einladung ist abgelaufen, bevor der Benutzer sie angenommen hat.',
    invitationExpiredShort: 'Einladung abgelaufen',
    systemAdminDescription: 'Vollzugriff auf alle Erhebungen und auf die Benutzerverwaltung.',
    surveyManagerDescription: 'Kann neue Erhebungen erstellen.',
    twoFactorDescription: 'Geräte, die die bei der Anmeldung abgefragten Bestätigungscodes erzeugen.',
    notifyOnUserAccessRequestDescription: 'Mich per E-Mail benachrichtigen, wenn jemand Zugriff auf Arena anfordert.',
    notifyOnUserSelfRegistrationDescription:
      'Benachrichtigen Sie mich per E-Mail, wenn jemand ein Konto in Arena erstellt.',
    removeFromSurveyDescription: 'Der Benutzer hat keinen Zugriff mehr auf die Erhebung „{{survey}}“.',
    sections: {
      personal: 'Persönliche Informationen',
      personalDescription: 'Wie der Benutzer für andere Benutzer angezeigt wird.',
      personalDescriptionOwn: 'Wie Sie für andere Benutzer angezeigt werden.',
      access: 'Zugriff und Berechtigungen',
      accessDescription: 'Was der Benutzer in der aktuellen Erhebung und in Arena tun kann.',
      security: 'Anmeldung und Sicherheit',
      securityDescription: 'Möglichkeiten des Benutzers, sich bei Arena anzumelden.',
      securityDescriptionOwn: 'Möglichkeiten, sich bei Arena anzumelden und Ihr Konto zu schützen.',
      integrations: 'Integrationen',
      integrationsDescription: 'Ihre persönlichen Schlüssel für die Kartendienste.',
      aiFeaturesDescription: 'KI-Unterstützung in Arena und der KI-Anbieter, der für Ihre Anfragen verwendet wird.',
      notificationsDescription: 'E-Mails, die Arena Ihnen sendet.',
      activity: 'Anmeldeaktivität',
      activityDescription:
        'Wo und wann Ihr Konto verwendet wird: offene Sitzungen und Anmeldungen der letzten 90 Tage.',
    },
  },
  signInActivity: {
    sessions: 'Offene Sitzungen ({{count}})',
    signIns: 'Letzte Anmeldungen ({{count}})',
    noSessions: 'Keine offenen Sitzungen.',
    noSignIns: 'Noch keine Anmeldungen erfasst.',
    lastActivity: 'Letzte Aktivität: {{date}}',
    emailAndPassword: 'E-Mail und Passwort',
    unknownApp: 'Unbekannte App',
    browser: 'Browser',
    operatingSystem: 'Betriebssystem',
    device: 'Gerät',
    loadError: 'Die Anmeldeaktivität konnte nicht geladen werden.',
    retentionInfo: 'Anmeldungen werden 90 Tage lang aufbewahrt. Das Land wird anhand der IP-Adresse geschätzt.',
    ipGeolocationCredit: 'IP-Geolokalisierung von DB-IP',
  },
  prefs: {
    title: 'Benachrichtigungseinstellungen',
    notifyOnUserAccessRequest: 'Neue Benutzerzugriffsanfragen',
    notifyOnUserSelfRegistration: 'Neue Selbstregistrierungen von Benutzern',
  },
  roleInCurrentSurvey: 'Rolle in der aktuellen Erhebung',
  roleInSurvey: 'Rolle in der Erhebung',
  filterPlaceholder: 'Nach Name oder E-Mail-Adresse filtern',
  surveyName: 'Name der Erhebung',
  surveyExtraProp: {
    label: 'Zusätzliche Erhebungseigenschaft',
    label_other: 'Zusätzliche Erhebungseigenschaften',
  },
  surveysDraft: 'Erhebungen (Entwurf)',
  surveysPublished: 'Erhebungen (veröffentlicht)',
  userRemovedFromSurveyGoToSurveysRequired: `Sie wurden aus dieser Erhebung entfernt.  
Klicken Sie auf „Zu den Erhebungen“, um die Erhebungsliste zu öffnen.`,
  userRoleUpdatedRefreshRequired: `Ihre Rolle in dieser Erhebung wurde aktualisiert.  
$t(common.pressRefreshToReloadPage)`,
  userGroup: {
    new: 'Neue Gruppe',
    edit: 'Gruppe bearbeiten',
    name: 'Name',
    label: 'Bezeichnung',
    qualifier: 'Qualifikator {{index}}',
    qualifier_other: 'Qualifikatoren',
    qualifierKey: 'Schlüssel',
    qualifierValue: 'Wert',
    addQualifier: 'Qualifikator hinzufügen',
    members: 'Mitglieder',
    addMember: 'Mitglied hinzufügen',
    noMembers: 'Noch keine Mitglieder',
    memberAlreadyInGroup: 'Derzeit in „{{groupName}}“',
    tabs: {
      groups: 'Benutzergruppen',
      assignments: 'Gruppenzuordnungen',
      report: 'Mitgliederbericht',
    },
    memberName: 'Name des Mitglieds',
    memberEmail: 'E-Mail-Adresse des Mitglieds',
    memberRole: 'Erhebungsrolle',
    memberStatus: 'Status',
    status: {
      INVITED: 'Eingeladen',
      ACCEPTED: 'Akzeptiert',
      FORCE_CHANGE_PASSWORD: 'Passwortänderung erforderlich',
    },
    unassigned: 'Nicht zugeordnet',
    confirmDelete: 'Gruppe „{{name}}“ löschen? Ihre Mitglieder sind anschließend keiner Gruppe zugeordnet. Fortfahren?',
    deleteConfirmed: 'Gruppe „{{name}}“ wurde gelöscht',
    saveConfirmed: 'Gruppe „{{name}}“ wurde gespeichert',
    confirmReassign:
      '{{userName}} ist derzeit der Gruppe „{{groupName}}“ zugeordnet. Stattdessen dieser Gruppe zuordnen?',
    notFound: 'Gruppe nicht gefunden',
    readableGroups: 'Kann Datensätze folgender Gruppen anzeigen',
    readableGroupsInfo:
      'Mitglieder dieser Gruppe können die Datensätze der ausgewählten Gruppen anzeigen, exportieren und herunterladen (auch in Arena Mobile), jedoch nicht bearbeiten',
  },
  updateUserConfirmation: 'Benutzer {{name}} wurde aktualisiert',
  userNotInvitedToAnySurvey: `Benutzer wurde zu keiner Erhebung eingeladen`,
  userSurveys: 'Erhebungen des Benutzers',
  usersBackup: {
    menu: 'Sichern / Wiederherstellen',
    backup: 'Benutzer sichern',
    backupTitle: 'Benutzer sichern',
    backupInfo:
      'Die Benutzer werden mit ihren Erhebungsrollen und Benutzergruppen exportiert, damit sie auf einem anderen Arena-Server wiederhergestellt werden können. 2FA-Geräte werden nicht exportiert.',
    exportScope: {
      all: 'Alle Benutzer',
      selected: 'Ausgewählte Benutzer ({{count}})',
      emails: 'Benutzer mit diesen E-Mail-Adressen',
      emailsPlaceholder: 'Eine E-Mail-Adresse pro Zeile (oder durch Kommas getrennt)',
    },
    includePasswords: 'Passwörter einbeziehen',
    passwordsWarning:
      'Die Sicherungsdatei enthält die Passwort-Hashes. Bewahren Sie sie sicher auf und löschen Sie sie nach der Verwendung.',
    restore: 'Benutzer wiederherstellen',
    restoreTitle: 'Benutzer aus einer Sicherung wiederherstellen',
    restoreInfo: `- Benutzer werden anhand ihrer E-Mail-Adresse zugeordnet
- Erhebungsrollen und Benutzergruppen werden anhand des Erhebungs- und Gruppennamens zugeordnet
- Rollen und Benutzergruppen von Erhebungen, die auf diesem Server nicht vorhanden sind, werden ignoriert
- Nach dem Klicken auf „Benutzer wiederherstellen“ können Sie für jeden Benutzer eine Aktion auswählen`,
    backupFileInfo: 'Sicherung erstellt von {{email}} am {{date}} (Server: {{serverUrl}})',
    passwordsNotIncluded: 'Diese Sicherung enthält keine Passwörter. Neue Benutzer müssen ihr Passwort zurücksetzen.',
    allNewUsers: 'Alle neuen Benutzer ({{count}})',
    allExistingUsers: 'Alle vorhandenen Benutzer ({{count}})',
    userStatus: 'Status',
    userActionHeader: 'Aktion',
    userNew: 'Neu',
    userExisting: 'Vorhanden',
    userAction: {
      insert: 'Hinzufügen',
      skip: 'Überspringen',
      updateRoles: 'Erhebungsrollen aktualisieren',
      updateAll: 'Erhebungsrollen und Details aktualisieren',
    },
    sysAdmin: 'Systemadmin.',
    restorePassword: 'Passwort',
    restorePasswordInfo:
      'Das in der Sicherung gespeicherte Passwort wiederherstellen (nur beim Hinzufügen des Benutzers oder Aktualisieren seiner Details)',
    userActionShort: {
      insert: 'Hinzufügen',
      skip: 'Überspringen',
      updateRoles: 'Rollen',
      updateAll: 'Rollen + Details',
    },
    details: {
      survey: 'Erhebung',
      roleInBackup: 'Rolle in der Sicherung',
      currentRole: 'Aktuelle Rolle',
      notFoundInThisServer: '(auf diesem Server nicht gefunden)',
      userGroup: 'Benutzergruppe',
      inBackup: 'In der Sicherung',
      currentMember: 'Aktuelles Mitglied',
    },
    summaryImported: 'Benutzer wiederhergestellt',
    summary: {
      usersTotal: 'Benutzer in der Sicherung: {{count}}',
      usersInserted: 'Neue Benutzer: {{count}}',
      usersUpdated: 'Aktualisierte Benutzer: {{count}}',
      usersSkipped: 'Übersprungene Benutzer: {{count}}',
      authGroupsAdded: 'Hinzugefügte Erhebungsrollen: {{count}}',
      userGroupsAdded: 'Hinzugefügte Benutzergruppenmitgliedschaften: {{count}}',
    },
    surveysNotFound: 'Nicht gefundene Erhebungen (Rollen ignoriert): {{names}}',
    userGroupsNotFound: 'Nicht gefundene Benutzergruppen (Mitgliedschaften ignoriert): {{names}}',
  },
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

    $t(usersView:userInviteView.skippedEmailsNotice)`,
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
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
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
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Erhebungen:
          <ul>
            <li>eigene Erhebungen bearbeiten</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Daten:
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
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
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(usersView:userInviteView.groupPermissions.dataEditorData)
        <li>auf Datenvalidierungswerkzeuge zugreifen</li>
        <li>Datensätze an die Phase „Analyse“ übermitteln</li>`,
      dataEditor: `
        <li>Daten:
          <ul>$t(usersView:userInviteView.groupPermissions.dataEditorData)</ul>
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
