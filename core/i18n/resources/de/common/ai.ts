export default {
  aiExpression: {
    title: 'Ausdruck aus Beschreibung erzeugen',
    hint: 'Beschreiben Sie in Alltagssprache, was der Ausdruck bewirken soll. Die KI überträgt dies in die Arena-Syntax. Drücken Sie Strg+Eingabetaste zum Erzeugen.',
    placeholder: 'z. B. Die Baumhöhe muss größer als 0 und kleiner als 200 sein',

    generate: 'Erzeugen',
    generating: 'Wird erzeugt …',
    use: 'Diesen Ausdruck verwenden',
    useAnyway: 'Trotzdem verwenden',
    tryAgain: 'Andere Beschreibung versuchen',
    parseError:
      'Der erzeugte Ausdruck ist syntaktisch nicht fehlerfrei: {{message}}. Sie können ihn trotzdem anwenden und manuell bearbeiten oder die Beschreibung umformulieren.',

    explain: {
      title: 'Diesen Ausdruck erklären',
      thinking: 'Die KI wird um eine Erklärung gebeten …',
      error: 'Erklärung konnte nicht abgerufen werden: {{message}}',
      timeout: 'Die Antwort der KI hat zu lange gedauert. Versuchen Sie es erneut.',
    },
  },
  aiBatch: {
    translateTitle: 'KI: Bezeichnungen übersetzen',
    dataDictionaryTitle: 'KI: Feldbeschreibungen',
    preparing: 'Wird vorbereitet …',
    progress: '{{done}} von {{total}} KI-Anfragen erledigt',
    stop: 'Anhalten',
    stopping: 'Wird angehalten …',
    confirmStop: 'Den KI-Lauf anhalten? Die bisherigen Ergebnisse bleiben erhalten.',
    keepRunning: 'Weiterlaufen lassen',
    stoppedCancelled: 'Nach {{done}} von {{total}} KI-Anfragen angehalten. Die bisherigen Ergebnisse bleiben erhalten.',
    stoppedError:
      'Nach {{done}} von {{total}} KI-Anfragen angehalten ({{message}}). Die bisherigen Ergebnisse bleiben erhalten.',
  },
  aiTranslation: {
    translateButton_one: 'In {{count}} weitere Sprache übersetzen',
    translateButton_other: 'In {{count}} weitere Sprachen übersetzen',
    translateButton: 'In weitere Sprachen übersetzen',

    success_one: 'In {{count}} Sprache übersetzt. Prüfen und speichern Sie die Übersetzung.',
    success_other: 'In {{count}} Sprachen übersetzt. Prüfen und speichern Sie die Übersetzungen.',
    success: 'Übersetzt. Prüfen und speichern Sie die Übersetzung.',

    failed: 'Übersetzung fehlgeschlagen: {{message}}',
    sourceChanged: 'Der Text wurde während der Übersetzung geändert, daher wurde die Übersetzung nicht übernommen.',
  },
  aiActivityLog: {
    title: 'Zusammenfassung des Aktivitätsprotokolls',
    summarizeButton: 'Zusammenfassen',
    thinking: 'Ereignisse werden zusammengeführt und von der KI zusammengefasst …',
    error: 'Zusammenfassung konnte nicht abgerufen werden: {{message}}',
  },
  aiEngine: {
    unavailableTitle: 'Nicht verfügbar',
    unavailable: {
      policyForbids: 'Die KI-Richtlinie der Erhebung erlaubt diesen Anbieter für diese Daten nicht.',
      notAvailable: 'Der ausgewählte KI-Anbieter ist derzeit nicht verfügbar.',
      missingOnThisBrowser: 'Ihr Standardanbieter befindet sich auf einem anderen Computer.',
      notSetUp: 'Es ist kein KI-Anbieter eingerichtet. Fügen Sie einen in Ihren KI-Einstellungen hinzu.',
      invalidAddress:
        'Die Adresse Ihres lokalen KI-Servers ist ungültig (kein Benutzername, kein Passwort, kein ? oder #). Korrigieren Sie sie in Ihren KI-Einstellungen.',
    },
    localAddressInvalid: 'Die Adresse darf keinen Benutzernamen, kein Passwort, kein ? und kein # enthalten.',
    action: {
      retry: 'Erneut versuchen',
      changePolicy: 'KI-Richtlinie der Erhebung ändern',
      openSettings: 'KI-Einstellungen öffnen',
    },
    consent: {
      title: 'Ihren lokalen KI-Server verwenden?',
      destination: 'Anfragen für diese Erhebung werden an {{baseUrl}} ({{location}}) gesendet.',
      destinationNoSurvey: 'Anfragen werden an {{baseUrl}} ({{location}}) gesendet.',
      model: 'Modell: {{modelId}}',
      continue: 'Fortfahren',
      chooseOther: 'Anderen Anbieter wählen',
      sends: 'Gesendet wird: {{what}}.',
      revokeHint: 'Sie haben Arena erlaubt, Anfragen an diesen Server zu senden.',
      revoke: 'Erlaubnis widerrufen',
      revoked: 'Erlaubnis widerrufen. Arena fragt vor der nächsten Anfrage erneut.',
    },
  },
  aiAnalysis: {
    area: 'Analyse',
    empty:
      'Fragen Sie nach den Daten der Erhebung, zum Beispiel „Durchschnittliche Baumhöhe pro Probefläche“. Ich schlage Abfragen vor, die Sie im Explorer öffnen können.',
    mapLayerCard: {
      title: 'Kartenebene {{label}}',
      titleLocation: 'Kartenposition',
      search: 'Suche: {{text}}',
      showOnMap: 'Auf Karte anzeigen',
      missing: 'Diese Ebene ist nicht mehr verfügbar.',
      noPermission: 'Sie können die Karte dieser Erhebung nicht öffnen.',
    },
    queryCard: {
      title: 'Abfrage {{queryId}}',
      columns: 'Spalten',
      filter: 'Filter',
      openInExplorer: 'Im Explorer öffnen',
      showAsChart: 'Als Diagramm anzeigen',
      missing: 'Diese Abfrage ist nicht mehr verfügbar.',
    },
    recordDataNotice: {
      message:
        'Diese Unterhaltung enthält erfasste Daten. Fahren Sie mit einem lokalen KI-Server fort oder beginnen Sie eine neue Unterhaltung.',
      newConversation: 'Neue Unterhaltung',
    },
  },
  aiCleaning: {
    area: 'Bereinigung',
    empty:
      'Fragen Sie mich nach Validierungsfehlern oder verdächtigen Werten. Ich schlage Änderungen an Datensätzen vor; Sie prüfen und übernehmen sie.',
    rowAction: {
      askAssistant: 'Assistenten fragen',
      question: 'Warum ist dieser Wert ungültig, und wie kann ich ihn korrigieren?',
      busy: 'Der Assistent antwortet noch. Warten Sie, bis er fertig ist, oder halten Sie ihn zuerst an.',
    },
    card: {
      empty: '(leer)',
      newErrors: 'Neue Fehler in diesem Datensatz: {{count}}',
      applySelected: 'Ausgewählte übernehmen ({{count}})',
      retryFailed: 'Fehlgeschlagene wiederholen ({{count}})',
      applying: 'Wird übernommen … {{done}} von {{total}}',
      counts: 'Übernommen: {{applied}} · Konflikte: {{conflict}} · Fehlgeschlagen: {{failed}}',
    },
    badge: {
      fixes: 'Behebt den Fehler',
      stillInvalid: 'Weiterhin ungültig',
      noErrors: 'Keine Fehler',
    },
    result: {
      applied: 'Übernommen',
      conflict: 'Nicht übernommen: Der Wert hat sich seit dem Vorschlag geändert',
      failed: 'Fehlgeschlagen: {{message}}',
      skipped: 'Übersprungen',
    },
  },
  aiPolicy: {
    dataClass: {
      schema: 'das Erhebungsdesign',
      data: 'erfasste Daten',
    },
    hostingClass: {
      onDevice: 'dieses Gerät',
      orgHosted: 'den Organisationsserver',
      cloud: 'die Cloud',
      unknown: 'einen unbekannten KI-Dienst',
    },
    level: {
      off: 'Aus',
      onDevice: 'Auf diesem Gerät',
      orgHosted: 'Organisationsserver',
      cloud: 'Cloud',
    },
    blocked: {
      schema: {
        off: 'Die KI-Richtlinie dieser Erhebung erlaubt keine KI für das Erhebungsdesign.',
        onDevice: 'Die KI-Richtlinie dieser Erhebung beschränkt das Erhebungsdesign auf dieses Gerät.',
        orgHosted: 'Die KI-Richtlinie dieser Erhebung beschränkt das Erhebungsdesign auf den Organisationsserver.',
      },
      data: {
        off: 'Die KI-Richtlinie dieser Erhebung erlaubt keine KI für erfasste Daten.',
        onDevice: 'Die KI-Richtlinie dieser Erhebung beschränkt erfasste Daten auf dieses Gerät.',
        orgHosted: 'Die KI-Richtlinie dieser Erhebung beschränkt erfasste Daten auf den Organisationsserver.',
      },
    },
    blockedByInstance: {
      schema: 'Diese Arena-Instanz erlaubt nicht, das Erhebungsdesign an diesen KI-Dienst zu senden.',
      data: 'Diese Arena-Instanz erlaubt nicht, erfasste Daten an diesen KI-Dienst zu senden.',
    },
    openPolicyTab: 'KI-Richtlinie öffnen',
  },
  aiDataLocation: {
    cloud: 'Cloud',
    cloudWithProvider: 'Cloud · {{provider}}',
    orgHosted: 'Organisationsserver',
    onDevice: 'Auf diesem Gerät',
    onDeviceWithEngine: 'Auf diesem Gerät · {{engine}}',
    orgHostedWithEngine: 'Organisationsserver · {{engine}}',
    ariaLabel: 'Daten werden verarbeitet von: {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
