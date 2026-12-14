export default {
  chain: {
    quantitative: 'Quantitativ',
    categorical: 'Kategorisch',
    addQuantitative: 'Quantitatives Attribut hinzufügen',
    addCategorical: 'Kategorisches Attribut hinzufügen',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts:
      'die Entität und alle zugehörigen Ergebnisvariablen werden in den RStudio-Skripten ausgeschlossen',
    entityWithoutData: 'Entität {{name}} enthält keine Daten; $t(analysis:chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      'Entität {{name}} ist im ausgewählten Zyklus nicht verfügbar; $t(analysis:chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Ungültiges oder abgelaufenes Token',
    },
  },
  chainView: {
    baseUnit: {
      confirmDelete:
        'Beim Löschen der Basiseinheit werden alle Auswahlen „flächenbasierte Variable“ aufgehoben. Fortfahren?',
    },
    downloadSummaryJSON: 'Zusammenfassung herunterladen (JSON)',
    mauFile: {
      upload: 'MAU.zip hochladen',
      download: 'MAU.zip herunterladen',
      delete: 'MAU.zip löschen',
      confirmCycleAssociation:
        'Die Datei MAU.zip wird dem aktuellen Zyklus ({{cycle}}) zugeordnet. Möchten Sie fortfahren?',
      confirmReplace:
        'Für diese Verarbeitungskette wurde bereits eine MAU.zip-Datei hochgeladen. Möchten Sie sie ersetzen?',
      confirmDelete: 'Die für diese Verarbeitungskette hochgeladene MAU.zip-Datei löschen?',
      uploadComplete: 'MAU.zip-Datei erfolgreich hochgeladen',
      deleteComplete: 'MAU.zip-Datei gelöscht',
      invalidFileExtension: 'Wählen Sie eine ZIP-Datei aus',
    },
    phase1Category: 'Kategorie der ersten Phase',
    phase1CategoryInfo: 'Wählen Sie die Kategorie mit den Stichproben der ersten Phase aus.',
    phase2JoinEntity: {
      label: 'Verknüpfungsentität (zweite Phase)',
      info: 'Entität zur Verknüpfung der Basiseinheit mit der Kategorie der ersten Phase: die Basiseinheit selbst oder eine ihrer übergeordneten Entitäten.',
    },
    phase2AsSamplingPointData: {
      label: 'Über die Stichprobenpunktdaten verknüpfen',
      info: 'Die Entitätsschlüssel der zweiten Phase werden aus der Stichprobenpunktdatentabelle gelesen, die auch für die erste Phase verwendet wird.',
    },
    phase1JoinAttribute: {
      label: 'Verknüpfungsattribut (erste Phase)',
      info: 'Wählen Sie die Spalte der Tabelle $t(analysis:chainView.phase1Category) (Zusatzeigenschaft oder „code“), über die sie mit der Verknüpfungsentität der zweiten Phase verbunden wird.',
    },
    phase2JoinAttribute: {
      label: 'Verknüpfungsattribut (zweite Phase)',
      info: 'Wählen Sie das Attribut der Entität der zweiten Phase zur Verknüpfung mit der Tabelle der ersten Phase; sein Wert wird mit dem vorherigen Verknüpfungsattribut abgeglichen.',
    },
    formLabel: 'Bezeichnung der Verarbeitungskette',
    formName: 'Name der Verarbeitungskette',
    nameDuplicateNotSaved:
      'Der Name "{{name}}" wird bereits von einer anderen Verarbeitungskette verwendet und wurde daher nicht gespeichert: Ändern Sie ihn, bevor Sie den Editor verlassen.',
    createChain: {
      dialogTitle: 'Neue Verarbeitungskette',
    },
    basic: 'Allgemein',
    records: 'Datensätze',
    recordsInStepCount: '{{step}}: {{recordsCount}}',
    submitOnlyAnalysisStepDataIntoR: 'Nur Daten des Analyseschritts an RStudio übermitteln',
    submitOnlySelectedRecordsIntoR: 'Nur ausgewählte Datensätze an RStudio übermitteln',
    includeEntitiesWithoutData: 'Entitäten ohne Daten einbeziehen',
    cannotStartRStudio: {
      common: 'RStudio kann nicht gestartet werden',
      noRecords: '$t(analysis:chainView.cannotStartRStudio.common): Es sind keine Datensätze zum Übermitteln vorhanden',
      surveyNotPublished: '$t(analysis:chainView.cannotStartRStudio.common): Veröffentlichen Sie zuerst die Erhebung',
    },
    nonResponseBiasCorrection: 'Korrektur der Nichtantwortverzerrung',
    nonResponseBiasCorrectionInfo:
      'Fügen Sie zur Gewichtungsklassenanpassung „design_psu“ und „design_ssu“ als zusätzliche numerische Eigenschaften zur Stratum-Kategorietabelle hinzu',
    pValue: 'p-Wert',
    resultsBackFromRStudio: 'Ergebnisse aus RStudio zurücklesen',
    resultsBackFromRStudioInfo: `Aktivieren Sie diese Option, wenn die in RStudio berechneten Ergebnisattribute wieder in den Arena-Server importiert werden sollen.
Dieser Vorgang kann langsam sein.`,
    samplingDesign: 'Stichprobendesign',
    samplingDesignDetails: 'Details zum Stichprobendesign',
    samplingStrategyLabel: 'Stichprobenstrategie',
    samplingStrategy: {
      simpleRandom: 'Einfache Zufallsstichprobe',
      systematic: 'Systematische Stichprobe',
      stratifiedRandom: 'Geschichtete Zufallsstichprobe',
      stratifiedSystematic: 'Geschichtete systematische Stichprobe',
      twoPhase: 'Zweiphasige Stichprobe',
    },
    statisticalAnalysis: {
      header: 'Statistische Analyse',
      entityToReport: 'Auszuwertende Entität',
      entityWithoutData: 'Die Entität {{name}} enthält keine Daten',
      filter: 'Filter (R-Skript)',
      reportingMethod: 'Auswertungsmethode',
      reportingMethods: {
        dimensionsCombined: 'Kombination der Dimensionen',
        dimensionsSeparate: 'Dimensionen getrennt',
      },
      reportingArea: 'Gesamte Auswertungsfläche (ha, optional)',
      reportingAreaInfo:
        'Geben Sie bei geschichteten Stichproben die Flächen der Schichten in der Kategorietabelle des Stratum-Attributs an (Spaltenname „area“)',
    },
    stratumAttribute: 'Stratum-Attribut',
    stratumAttributeInfo: 'Wählen Sie die Variable zur Schichtung der Stichprobe aus.',
    stratumAttribute2ndPhaseInfo:
      'Wählen Sie die Variable zur Unterschichtung der Stichprobe der ersten Phase vor dem Ziehen der endgültigen Detailstichprobe. Angezeigt werden nur Attribute, deren Name auch als Spalte der Kategorie der ersten Phase vorkommt.',
    postStratificationAttribute: 'Nachschichtungsattribut',
    areaWeightingMethod: 'Flächengewichtungsmethode',
    clusteringEntity: 'Clusterentität',
    clusteringEntityInfo:
      'Die Entität, welche die primären Stichprobeneinheiten definiert. Hinweis: Dies wird ausschließlich für Clusteranalysen im Framework des R-Pakets „survey“ verwendet.',
    clusteringOnlyVariances: 'Clustering nur für Varianzen',
    errorNoLabel: 'Die Verarbeitungskette muss eine gültige Bezeichnung besitzen',
    dateExecuted: 'Ausgeführt am',
    deleteChain: 'Verarbeitungskette löschen',
    deleteConfirm: `Diese Verarbeitungskette löschen?

$t(common.cantUndoWarning)`,
    deleteComplete: 'Verarbeitungskette gelöscht',
    cloneFromAnotherSurvey: 'Aus anderer Erhebung klonen',
    cloneFromAnotherSurveyDialog: {
      title: 'Verarbeitungskette aus anderer Erhebung klonen',
      sourceSurvey: 'Quellerhebung',
      sourceChain: 'Quellverarbeitungskette',
      entityCheck: 'Entitätskompatibilität',
      entityMissing: 'fehlt in der Zielerhebung',
      skipMissingEntities: 'Analyseattribute für Entitäten überspringen, die in der Zielerhebung fehlen',
      noAnalysisAttributes: 'Diese Verarbeitungskette besitzt keine Analyseattribute',
      cloneComplete: 'Verarbeitungskette erfolgreich geklont',
      missingEntities:
        'Klonen nicht möglich: Folgende Entitäten sind in der Zielerhebung nicht vorhanden: {{entities}}',
    },
    cannotSelectNodeDefNotBelongingToCycles:
      'Die Knotendefinition „{{label}}“ kann nicht ausgewählt werden, da sie nicht zu allen Zyklen der Verarbeitungskette gehört',
    cannotSelectCycle: 'Dieser Zyklus kann nicht ausgewählt werden, da einige Knotendefinitionen nicht zu ihm gehören',
    copyRStudioCode: `#### Sie sind dabei, einen RStudio-Server zu öffnen ####

##### Klicken Sie auf OK, um diese Befehle in die Zwischenablage zu kopieren. #####

###### Der RStudio-Server wird geöffnet. Fügen Sie die folgenden Zeilen in die aktive RStudio-Konsole ein und führen Sie sie aus, um den Code der Verarbeitungskette zu importieren: ######

{{rStudioCode}}
`,
    copyRStudioCodeLocal: `#### Verarbeitungskette an RStudio übergeben ####

###### Klicken Sie auf OK, um diese Befehle in die Zwischenablage zu kopieren. ######

###### Starten Sie RStudio auf Ihrem Computer (das Paket „rstudioapi“ muss installiert sein). ######

###### Fügen Sie die folgenden Zeilen in die aktive RStudio-Konsole ein und führen Sie sie aus, um den Code der Verarbeitungskette zu importieren: ######


{{rStudioCode}}

`,
    entities: {
      new: 'Virtuelle Entität',
    },
    reportingDataCategory: 'Name der Kategorietabelle',
    reportingDataAttribute: 'Attribut für {{level}}',
    reportingDataTableAndJoinsWithAttributes: 'Auswertungsdatentabelle und Verknüpfungen mit Attributen',
    showSamplingAttributes: 'Stichprobenattribute anzeigen',
  },
  instancesView: {
    title: '$t(appModules.instances)',
    terminate: 'Beenden',
    noSessionRunning: 'Keine RStudio-Sitzung aktiv.',
    noSessionRunningHint: 'Starten Sie eine aus einer Verarbeitungskette über die RStudio-Schaltfläche.',
  },
}
