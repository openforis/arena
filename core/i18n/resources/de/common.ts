import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  itemImages: {
    title: 'Bilder',
    add: 'Bild hinzufügen',
    addHint:
      'Klicken, ein Bild ablegen oder einfügen (JPEG, PNG oder WebP). Es wird vor dem Hochladen automatisch verkleinert.',
    caption: 'Bildunterschrift',
    credit: 'Urheber',
    creditPlaceholder: 'Fotograf, Lizenz...',
    delete: 'Bild löschen',
    deleteConfirm: 'Dieses Bild löschen?',
    download: 'Bild herunterladen',
    enlarge: 'Zum Vergrößern klicken',
    errors: {
      formatNotSupported:
        'Format nicht unterstützt: JPEG, PNG oder WebP verwenden (HEIC-Fotos müssen zuerst konvertiert werden)',
      maxCountReached: 'Maximale Anzahl an Bildern erreicht ({{maxCount}})',
      originalTooBig: 'Die Datei ist zu groß ({{size}}): das Maximum ist {{maxSize}}',
      readError: 'Das Bild konnte nicht gelesen werden',
    },
    maxCount: 'Max. Bilder pro Element',
    pictureType: 'Bildtyp',
    pictureTypes: {
      wholePlant: 'Ganzer Baum / ganze Pflanze',
      leaf: 'Blatt',
      bark: 'Rinde',
      flower: 'Blüte',
      fruit: 'Frucht',
      seed: 'Samen',
      general: 'Allgemein',
      detail: 'Detail',
      other: 'Sonstiges',
    },
    quality: 'Bildqualität',
    qualities: {
      standard: 'Standard (1280 px, ~200 KB)',
      compact: 'Kompakt (800 px, ~80 KB)',
    },
    settingsTitle: 'Elementbilder',
    uploading: 'Bild wird hochgeladen...',
    viewerTitle: 'Bilder von {{item}}',
  },
  common: {
    active: 'Aktiv',
    add: 'Hinzufügen',
    advancedFunctions: 'Erweiterte Funktionen',
    and: 'und',
    appName: 'Arena',
    appNameFull: '$t(common.openForis) Arena',
    apply: 'Anwenden',
    aggregateFunction: 'Aggregatfunktion',
    aggregateFunction_other: 'Aggregatfunktionen',
    attribute: 'Attribut',
    attribute_other: 'Attribute',
    avg: 'Durchschnitt',
    ascending: 'Aufsteigend',
    areaBased: 'flächenbasiert',
    back: 'Zurück',
    baseUnit: 'Basiseinheit',
    cancel: 'Abbrechen',
    cancelConfirm: `**Es gibt nicht gespeicherte Änderungen**.

Möchten Sie sie verwerfen?`,
    cantUndoWarning: 'Dieser Vorgang kann nicht rückgängig gemacht werden',
    cantBeDeletedUsedItem:
      'Dieses Element ({{item}}) wird von Knotendefinitionen verwendet und kann nicht gelöscht werden',
    chain: 'Verarbeitungskette',
    chain_other: 'Verarbeitungsketten',
    childrenEmpty: 'Definieren Sie mindestens ein untergeordnetes Element',
    clear: 'Leeren',
    clone: 'Klonen',
    close: 'Schließen',
    cloneFrom: 'Klonen aus',
    cnt: 'Anzahl',
    code: 'Code',
    collapse: 'Einklappen',
    confirm: 'Bestätigen',
    convert: 'Konvertieren',
    copy: 'Kopieren',
    createdWith: 'Erstellt mit',
    createdWithApp: `$t(common.createdWith) {{app}}`,
    cycle: 'Zyklus',
    cycle_other: 'Zyklen',
    dateCreated: 'Erstellt am',
    dateLastModified: 'Zuletzt geändert am',
    delete: 'Löschen',
    deleted: 'Gelöscht!',
    descending: 'Absteigend',
    description: 'Beschreibung',
    description_other: 'Beschreibungen',
    designerNotes: 'Hinweise für Formularersteller',
    designerNotesInfo: 'Diese Hinweise sind nur im Formular-Designer sichtbar, nicht im Dateneingabeformular.',
    details: 'Details',
    dimension: 'Dimension',
    dimension_other: 'Dimensionen',
    done: 'Fertig',
    download: 'Herunterladen',
    draft: 'Entwurf',
    edit: 'Bearbeiten',
    elapsed: 'Verstrichen',
    email: 'E-Mail',
    email_other: 'E-Mails',
    emailSentConfirmation: `Eine E-Mail wurde an {{email}} gesendet.

    Bitten Sie die Person, auch den Spam-Ordner zu prüfen.`,
    logoutServerNotReached:
      'Der Server war nicht erreichbar, daher ist Ihre Sitzung auf dem Server möglicherweise noch aktiv. Schließen Sie den Browser, wenn dies ein gemeinsam genutzter Computer ist.',
    emailSentToSelfConfirmation: `Sie sollten eine E-Mail an {{email}} erhalten haben.

Prüfen Sie auch den Spam-Ordner.`,
    empty: 'Leer',
    entity: 'Entität',
    error: 'Fehler',
    error_other: 'Fehler',
    errorFound: '1 Fehler gefunden',
    errorFound_other: '{{count}} Fehler gefunden',
    errorMessage: 'Fehlermeldung',
    errorMessage_other: 'Fehlermeldungen',
    expand: 'Ausklappen',
    expandCollapse: '$t(common.expand) / $t(common.collapse)',
    export: 'Exportieren',
    exportAll: 'Alles exportieren',
    exportToCSV: 'Als CSV exportieren',
    exportToExcel: 'Als Excel exportieren',
    exportToExcelTooManyItems: 'Zu viele Elemente für den Excel-Export; verwenden Sie den CSV-Export.',
    expression: 'Ausdruck',
    false: 'Falsch',
    fetchError: 'Die Daten konnten nicht geladen werden: {{message}}',
    file: 'Datei',
    file_other: 'Dateien',
    formContainsErrors: 'Formular enthält Fehler',
    formContainsErrorsCannotContinue: 'Das Formular enthält Fehler. Beheben Sie diese, bevor Sie fortfahren.',
    formContainsErrorsCannotSave: 'Das Formular enthält Fehler. Beheben Sie diese vor dem Speichern.',
    from: 'Von',
    function: 'Funktion',
    goToHomePage: 'Zur Startseite',
    goToSurveys: 'Zu den Erhebungen',
    group: 'Gruppe',
    help: 'Hilfe',
    hide: 'Ausblenden',
    hideValue: 'Wert ausblenden',
    id: 'id',
    import: 'Import',
    importFromExcelOrCSVFile: 'Aus Excel- (.xlsx) oder CSV-Datei importieren',
    info: 'Info',
    invalid: 'UNGÜLTIG',
    item: 'Element',
    item_other: 'Elemente',
    itemAlreadyAdded: 'Element wurde bereits hinzugefügt',
    label: 'Bezeichnung',
    label_other: 'Bezeichnungen',
    language: 'Sprache',
    language_other: 'Sprachen',
    leavePageConfirmMessage: `Das Formular enthält nicht gespeicherte Änderungen.

Mit der Bestätigung gehen alle Änderungen verloren.
Möchten Sie fortfahren?`,
    local: 'Lokal',
    loading: 'Wird geladen ...',
    lock: 'Sperren',
    showValue: 'Wert anzeigen',
    unlock: 'Entsperren',
    max: 'Maximum',
    med: 'Median',
    manage: 'Verwalten',
    messages: 'Nachrichten',
    measure: 'Kennzahl',
    measure_other: 'Kennzahlen',
    measurePrevSteps: 'Kennzahl vorheriger Schritte',
    measurePrevSteps_other: 'Kennzahlen vorheriger Schritte',
    min: 'Minimum',
    moveUp: 'Nach oben verschieben',
    moveDown: 'Nach unten verschieben',
    name: 'Name',
    new: 'Neu',
    next: 'Weiter',
    no: 'Nein',
    noItems: `$t(common.no) $t(common.item_other)`,
    notification: 'Benachrichtigung',
    notification_other: 'Benachrichtigungen',
    notSpecified: '---Nicht angegeben---',
    orderBy: 'Sortieren nach',
    of: 'von',
    ok: 'OK',
    openForis: 'Open Foris',
    openForisShort: 'OF',
    openInNewWindow: 'In neuem Fenster öffnen',
    options: 'Optionen',
    owner: 'Eigentümer',
    path: 'Pfad',
    pause: 'Pausieren',
    preview: 'Vorschaumodus',
    previous: 'Zurück',
    publish: 'Veröffentlichen',
    publishConfirm: `#### Sie sind dabei, die Erhebung {{survey}} zu veröffentlichen ####

###### Bei der Veröffentlichung werden die folgenden Informationen *dauerhaft gelöscht* ######
- Bezeichnungen gelöschter Sprachen.
- Datensätze gelöschter Zyklen.
- Daten gelöschter Formularfelder.

###### Nach der Veröffentlichung: ######
- Formularfelder können nicht mehr zwischen Einzel- und Mehrfachwert umgestellt werden.
- Codes von Kategorieelementen können nicht geändert werden.
- Kategorieelemente können nicht gelöscht werden.
- Taxonomiecodes können nicht geändert werden.
- Taxa können nicht gelöscht werden.

**Möchten Sie wirklich fortfahren?**`,
    publishRecordValuesUpdateConfirm: `#### Bei der Veröffentlichung von {{survey}} werden vorhandene Daten aktualisiert ####

{{reasons}}

Dieser Vorgang kann bereits eingegebene Daten dauerhaft ändern oder löschen.

Aktivieren Sie unten „Datenaktualisierung überspringen“, um ohne Aktualisierung der vorhandenen Daten zu veröffentlichen (nicht empfohlen).`,
    publishRecordValuesUpdateConfirmHeader: 'Vorhandene Datensatzdaten werden aktualisiert',
    publishRecordValuesUpdateConfirmOk: 'Veröffentlichen und Daten aktualisieren',
    publishRecordValuesUpdateConfirmInputLabel:
      'Geben Sie zur Bestätigung den Erhebungsnamen „{{strongConfirmRequiredText}}“ ein',
    publishRecordValuesUpdateReasonAttributeChanged:
      'Die folgenden Attribute werden geändert und ihre Werte in vorhandenen Datensätzen automatisch neu berechnet: **{{attributeNames}}**.',
    publishRecordValuesUpdateReasonCategoryOrTaxonomyExtraPropChanged:
      'Die folgenden Attribute verwenden eine geänderte Zusatzeigenschaft einer Kategorie oder Taxonomie. Ihre Werte in vorhandenen Datensätzen werden neu berechnet: **{{attributeNames}}**.',
    publishSkipDataUpdate: 'Datenaktualisierung überspringen',
    publishSkipDataUpdateConfirmOk: 'Datenaktualisierung überspringen und veröffentlichen',
    publishSkipDataUpdateImplications: 'Das Überspringen der Datenaktualisierung bedeutet:\n\n{{implications}}',
    publishSkipDataUpdateImplicationInconsistentData:
      'Vorhandene Datensätze entsprechen möglicherweise nicht mehr der neuen Erhebungsdefinition',
    publishSkipDataUpdateImplicationStaleValues: 'Betroffene Werte werden erst nach manueller Neueingabe neu berechnet',
    publishSkipDataUpdateImplicationChains:
      'Verarbeitungsketten mit diesen Attributen können veraltete Ergebnisse liefern',
    raiseTicketInSupportForum: `Erstellen Sie bei Problemen bitte ein Ticket mit dem Tag „arena“ in unserem <b>Supportforum</b>: $t(links.supportForum)`,
    record: 'Datensatz',
    record_other: 'Datensätze',
    remaining: 'Verbleibend',
    remote: 'Remote',
    required: 'Erforderlich',
    requiredField: 'Pflichtfeld',
    reset: 'Zurücksetzen',
    refresh: 'Aktualisieren',
    pressRefreshToReloadPage: 'Klicken Sie auf „Aktualisieren“, um die Seite neu zu laden.',
    resume: 'Fortsetzen',
    retry: 'Erneut versuchen',
    role: 'Rolle',
    save: 'Speichern',
    saveAndBack: 'Speichern und zurück',
    saved: 'Gespeichert!',
    samplingPolygon: 'Stichprobenpolygon',
    show: 'Anzeigen',
    select: 'Auswählen',
    selectOne: 'Auswählen ...',
    selectAll: 'Alle auswählen',
    selected: 'Ausgewählt',
    showLabels: 'Bezeichnungen anzeigen',
    showLabelsAndNames: 'Bezeichnungen und Namen anzeigen',
    showNames: 'Namen anzeigen',
    sort: 'Sortieren',
    sortAsc: 'Aufsteigend sortieren',
    sortDesc: 'Absteigend sortieren',
    sortNone: 'Sortierung entfernen',
    srs: 'SRS',
    status: 'Status',
    sum: 'Summe',
    test: 'Testen',
    to: 'Bis',
    totalItems: 'Elemente insgesamt',
    true: 'Wahr',
    trySplittingFileIntoSmallerChunks: 'Versuchen Sie, die Datei in kleinere Teile aufzuteilen.',
    type: 'Typ',
    undefinedName: 'Nicht definierter Name',
    unique: 'Eindeutig',
    upload: 'Hochladen',
    uploadErrorConfirm: {
      message: `Fehler beim Hochladen der Datei: {{error}}.\n
Erneut versuchen?`,
    },
    uploadFileChangedError:
      'Die ausgewählte Datei wurde offenbar nach der Auswahl geändert. Wählen Sie sie erneut aus.',
    uploadingFile: 'Datei wird hochgeladen ({{progressPercent}} %)',
    value: 'Wert',
    view: 'Anzeigen',
    warning: 'Warnung',
    warning_other: 'Warnungen',
    yes: 'Ja',
    date: {
      aMomentAgo: 'Vor einem Augenblick',
      hour: 'Stunde',
      hour_other: 'Stunden',
      day: 'Tag',
      day_other: 'Tagen',
      minute: 'Minute',
      minute_other: 'Minuten',
      week: 'Woche',
      week_other: 'Wochen',
      timeDiff: `vor {{count}} $t(common.date.{{unit}}, { 'count': {{count}} })`,
    },
    paginator: {
      firstPage: 'Erste Seite',
      goToPage: 'Gehe zu Seite',
      itemsPerPage: 'Elemente pro Seite',
      lastPage: 'Letzte Seite',
      nextPage: 'Nächste Seite',
      page: 'Seite',
      previousPage: 'Vorherige Seite',
    },
    table: {
      visibleColumns: 'Sichtbare Spalten',
    },
  },
  confirm: {
    strongConfirmInputLabel: 'Geben Sie zur Bestätigung folgenden Text ein: **{{strongConfirmRequiredText}}**',
  },
  dropzone: {
    acceptedFilesMessage: '(Akzeptiert werden nur {{acceptedExtensions}}-Dateien mit höchstens {{maxSize}})',
    error: {
      fileNotValid: 'Die ausgewählte Datei ist ungültig',
      fileTooBig: 'Die ausgewählte Datei ist zu groß',
      invalidFileExtension: 'Ungültige Dateiendung: {{extension}}',
    },
    message: 'Datei hierher ziehen oder zur Auswahl klicken',
    selectedFile: 'Ausgewählte Datei',
    selectedFile_other: 'Ausgewählte Dateien',
  },
  error: {
    pageNotFound: 'Seite nicht gefunden',
  },
  geo: {
    area: 'Fläche',
    vertices: 'Eckpunkte',
    perimeter: 'Umfang',
  },
  files: {
    header: 'Dateien',
    missing: ' Fehlende Dateien: {{count}}',
    totalSize: 'Gesamtgröße: {{size}}',
    fileName: 'Dateiname',
    fileSize: 'Dateigröße',
  },
  sidebar: {
    collapse: 'Menü einklappen',
    expand: 'Menü ausklappen',
    logout: 'Abmelden',
    navigation: 'Hauptnavigation',
  },
  header: {
    theme: {
      label: 'Design',
      light: 'Hell',
      dark: 'Dunkel',
      system: 'Systemeinstellung',
    },
    myProfile: 'Mein Profil',
    qrCodeLoginDialog: {
      title: 'Mit QR-Code bei Arena Mobile anmelden',
      instructions: `1. Starten Sie **Arena Mobile** auf Ihrem Mobilgerät
2. Öffnen Sie das Menü **Einstellungen**
3. Wählen Sie **Verbindung zum Server**
4. Tippen Sie auf **Mit QR-Code anmelden**
5. Scannen Sie den auf diesem Bildschirm angezeigten QR-Code`,
      success: 'Anmeldung erfolgreich!',
      error: 'Fehler beim Erzeugen des QR-Codes: {{error}}',
    },
  },
  nodeDefsTypes: {
    integer: 'Ganzzahl',
    decimal: 'Dezimalzahl',
    text: 'Text',
    date: 'Datum',
    time: 'Uhrzeit',
    boolean: 'Boolesch',
    code: 'Code',
    coordinate: 'Koordinate',
    geo: 'Geodaten',
    taxon: 'Taxon',
    file: 'Datei',
    entity: 'Entität',
  },
  // ====== App modules and views
  appModules: {
    home: 'Startseite',
    landing: 'Einstiegsseite',
    dashboard: 'Dashboard',
    surveyNew: 'Neue Erhebung',
    surveys: 'Erhebungen',
    templateNew: 'Neue Vorlage',
    templates: 'Vorlagen',
    usersAccessRequest: 'Benutzerzugriffsanfragen',
    collectImportReport: 'Collect-Importbericht',

    surveyInfo: 'Erhebungsinformationen',
    designer: 'Erhebung',
    formDesigner: 'Formular-Designer',
    surveyHierarchy: 'Hierarchie',
    surveyDependencyTree: 'Abhängigkeitsbaum',
    surveyCompare: 'Mit Datei vergleichen/aktualisieren',
    category: 'Kategorie',
    categories: 'Kategorien',
    nodeDef: 'Knotendefinition',
    taxonomy: 'Taxonomie',
    taxonomies: 'Taxonomien',

    data: 'Daten',
    record: '$t(common.record)',
    records: '$t(common.record_other)',
    recordValidationReport: 'Datensatz-Validierungsbericht',
    explorer: 'Explorer',
    map: 'Karte',
    charts: 'Diagramme',
    export: 'Datenexport',
    import: 'Datenimport',
    validationReport: 'Validierungsbericht',
    formPreview: 'Formularvorschau',

    users: 'Benutzer',
    user: 'Benutzerprofil',
    userPasswordChange: 'Passwort ändern',
    userInvite: 'Benutzer einladen',
    userNew: 'Neuer Benutzer',
    usersSurvey: 'Benutzerliste',
    userGroup: 'Benutzergruppe',
    userGroup_other: 'Benutzergruppen',
    userGroupNew: 'Neue Benutzergruppe',
    usersList: 'Benutzerliste (alle)',
    user2FADevice: '2FA-Gerät',
    user2FADevice_other: '2FA-Geräte',
    user2FADeviceDetails: '$t(appModules.user2FADevice)',
    user2FADeviceList: '$t(appModules.user2FADevice_other)',

    analysis: 'Analyse',
    chain: 'Verarbeitungskette',
    chain_other: 'Verarbeitungsketten',
    virtualEntity: 'Virtuelle Entität',
    entities: 'Virtuelle Entitäten',
    virtualEntity_other: '$t(appModules.entities)',
    instances: 'RStudio-Sitzungen',

    message: 'Nachricht',
    message_other: '$t(common.messages)',

    systemAdmin: 'Systemverwaltung',
    systemDashboard: 'Dashboard',
    systemStatistics: 'Statistiken',
    appUsage: 'App-Nutzung',
    jobMonitor: 'Auftragsüberwachung',
    systemLogs: 'Systemprotokolle',
    authProviders: 'Anmeldeanbieter',
    authProvider: 'Anmeldeanbieter',

    help: 'Hilfe',
    about: 'Über Arena',
    changelog: 'Änderungsprotokoll',
    whatsNew: 'Neuigkeiten',
    messageNotifications: 'Benachrichtigungen',
    termsOfService: 'Nutzungsbedingungen',
    privacyPolicy: 'Datenschutzerklärung',
    userManual: 'Benutzerhandbuch',
  },
  itemsTable: {
    unused: 'Nicht verwendet',
    noItemsAdded: 'Keine Elemente hinzugefügt',
    selectedItemsCount: '{{count}} Element ausgewählt',
    selectedItemsCount_other: '{{count}} Elemente ausgewählt',
  },
  helpView: {
    about: {
      text: `
Über Arena
========

$t(common.appNameFull)
--------

 * Entwickelt von: $t(links.openforis)
 * Version: {{version}}
 * Website: $t(links.openforisArenaWebsite)
 * Arena-Videokurse in der FAO eLearning Academy: $t(links.arenaVideoTutorialsInFaoElearningAcademy)
 * Arena-Videokurse auf YouTube: $t(links.arenaVideoTutorialsInYouTube)
 * Supportforum: $t(links.supportForum)
 * Arena auf GitHub: $t(links.arenaInGitHub)
 * Arena-R-Skripte auf GitHub: $t(links.arenaRScriptsInGitHub)
`,
    },
    changelog: {
      title: '$t(appModules.changelog)',
    },
  },
  // ====== Survey views
  languagesEditor: {
    languages: 'Sprache(n)',
  },
  importTemplate: {
    download: 'Herunterladen',
    fileFormat: 'Dateiformat',
    fileFormatInfo: 'Format der Tabelle der Vorlage: CSV (Textdatei, kommagetrennte Werte) oder Excel (.xlsx).',
    fileFormats: {
      csv: 'CSV',
      xlsx: 'Excel',
    },
    templateType: 'Vorlage',
    withImages: 'Bilder einschließen',
    withImagesInfo:
      'Lädt eine ZIP-Datei mit der Tabelle und einem Bilderordner herunter: die Tabelle erhält die Spalten der Bilder (Dateiname, Bildtyp, Beschriftung und Urheber), mit Beispielbildern.',
  },
  urls: {
    openforisWebsite: 'https://www.openforis.org',
    openforisArenaWebsite: '$t(urls.openforisWebsite)/arena',
    supportForum: 'https://openforis.support',
  },
  links: {
    openforis: `<a href="$t(urls.openforisWebsite)" target="_blank" rel="noopener noreferrer">$t(common.openForis)</a>`,
    openforisArenaWebsite: `<a href="$t(urls.openforisArenaWebsite)" target="_blank" rel="noopener noreferrer">$t(urls.openforisArenaWebsite)</a>`,
    supportForum: `<a href="$t(urls.supportForum)" target="_blank" rel="noopener noreferrer">$t(urls.supportForum)</a>`,
    arenaVideoTutorialsInFaoElearningAcademy: `<a href="https://elearning.fao.org/course/view.php?id=1455" target="_blank" rel="noopener noreferrer">FAO elearning Academy</a>`,
    arenaVideoTutorialsInYouTube: `<a href="https://www.youtube.com/playlist?list=PL0Rrgop7D4QAWSJMtRQojzKuhF4vPS6Rs" target="_blank" rel="noopener noreferrer">YouTube</a>`,
    arenaInGitHub: `<a href="https://github.com/openforis/arena" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena</a>`,
    arenaRScriptsInGitHub: `<a href="https://github.com/openforis/arena-r" target="_blank" rel="noopener noreferrer">https://github.com/openforis/arena-r</a>`,
  },
  surveyDefsLoader: {
    requireSurveyPublish: 'Dieser Bereich ist nur für veröffentlichte Erhebungen verfügbar',
  },
  designerView: {
    formPreview: 'Formularvorschau',
  },
  expression: {
    areaOfInterestNotFound:
      'Interessengebiet „{{name}}“ nicht gefunden: Definieren Sie es unter Erhebungsinformationen → Karte',
    functionHasTooFewArguments:
      'Funktion {{fnName}} benötigt mindestens {{minArity}} Argumente (angegeben: {{numArgs}})',
    functionHasTooManyArguments:
      'Funktion {{fnName}} akzeptiert höchstens {{maxArity}} Argumente (angegeben: {{numArgs}})',
    identifierNotFound: 'Attribut oder Entität „{{name}}“ nicht gefunden',
    invalid: 'Ungültiger Ausdruck: {{details}}',
    invalidAttributeValuePropertyName: 'Ungültiger Name der Attributwerteigenschaft: {{attributeName}}.{{propName}}',
    invalidCategoryExtraProp: 'Ungültiger Name der Kategorie-Zusatzeigenschaft: {{propName}}',
    invalidCategotyName: 'Ungültiger Kategoriename: {{name}}',
    invalidTaxonomyExtraProp: 'Ungültiger Name der Taxonomie-Zusatzeigenschaft: {{propName}}',
    invalidTaxonomyName: 'Ungültiger Taxonomiename: {{name}}',
    invalidTaxonVernacularNameLanguageCode: 'Ungültiger Sprachcode des Trivialnamens: {{vernacularLangCode}}',
    missingFunctionParameters: 'Funktionsparameter fehlen',
    notSupported:
      'Ausdruck wird nicht unterstützt: Prüfen Sie die Syntax (z. B. auf einen fehlenden Operator zwischen zwei Werten)',
    undefinedFunction: 'Nicht definierte Funktion: {{name}}',
  },
  // ====== Help views
  extraProp: {
    label: 'Zusatzeigenschaft',
    label_other: 'Zusatzeigenschaften',
    addExtraProp: 'Zusatzeigenschaft hinzufügen',
    dataTypes: {
      geometryPoint: 'Geometriepunkt',
      number: 'Zahl',
      text: 'Text',
    },
    editor: {
      title: '$t(extraProp.label_other) bearbeiten',
      confirmDelete: 'Zusatzeigenschaft „{{name}}“ löschen?',
      confirmSave: `Änderungen an den Definitionen der Zusatzeigenschaften speichern?

  **Warnungen**:

  {{warnings}}`,
      warnings: {
        nameChanged: 'Name von {{nameOld}} in {{nameNew}} geändert',
        dataTypeChanged: 'Datentyp von {{dataTypeOld}} in {{dataTypeNew}} geändert',
      },
    },
    name: 'Name der Eigenschaft {{position}}',
    value: 'Wert',
  },
  record: {
    ancestorNotFound: 'Übergeordneter Knoten im Datensatz nicht gefunden',
    keyDuplicate: 'Datensatzschlüssel ist doppelt vorhanden',
    oneOrMoreInvalidValues: 'Mindestens ein Wert ist ungültig',
    uniqueAttributeDuplicate: 'Wert ist doppelt vorhanden',

    attribute: {
      customValidation: 'Ungültiger Wert',
      uniqueDuplicate: 'Wert ist doppelt vorhanden',
      valueInvalid: 'Ungültiger Wert',
      valueRequired: 'Wert erforderlich',
    },
    entity: {
      keyDuplicate: 'Entitätsschlüssel ist doppelt vorhanden',
    },
    nodes: {
      count: {
        invalid: 'Die Anzahl der Knoten {{nodeDefName}} muss genau {{count}} betragen',
        maxExceeded: 'Die Anzahl der Knoten {{nodeDefName}} darf höchstens {{maxCount}} betragen',
        minNotReached: 'Die Anzahl der Knoten {{nodeDefName}} muss mindestens {{minCount}} betragen',
      },
    },
  },
}
