export default {
  surveyDefsLoader: {
    requireSurveyPublish: 'Dieser Bereich ist nur für veröffentlichte Erhebungen verfügbar',
  },
  surveyDependencyTreeView: {
    dependencyTypesLabel: 'Abhängigkeitstypen',
    dependencyTypes: {
      applicable: 'Anwendbarkeit',
      defaultValues: 'Standardwert',
      editable: 'Bearbeitbar',
      fileName: 'Dateiname',
      itemsFilter: 'Elementfilter',
      maxCount: 'Höchstanzahl',
      minCount: 'Mindestanzahl',
      parentCode: 'Übergeordneter Code',
      validations: 'Validierungen',
      visible: 'Sichtbar',
    },
    selectAtLeastOneDependencyType: 'Wählen Sie mindestens einen Abhängigkeitstyp aus',
    noDependenciesToDisplay: 'Keine Abhängigkeiten vorhanden',
  },
  designerView: {
    formPreview: 'Formularvorschau',
  },
  recordView: {
    justDeleted: 'Dieser Datensatz wurde gerade gelöscht',
    sessionExpired: 'Die Datensatzsitzung ist abgelaufen',
    errorLoadingRecord: 'Fehler beim Laden des Datensatzes: {{details}}',
    recordEditModalTitle: 'Datensatz: {{keyValues}}',
    recordNotFound: 'Datensatz nicht gefunden',
    keyAttributeEditing: {
      lock: 'Bearbeitung des Schlüsselattributs sperren',
      unlock: 'Bearbeitung des Schlüsselattributs erlauben',
    },
    qualifierAttributeEditing: {
      lock: 'Bearbeitung des Qualifikatorattributs sperren',
      unlock: 'Bearbeitung des Qualifikatorattributs erlauben',
    },
  },
  dataExplorerView: {
    customAggregateFunction: {
      confirmDelete: 'Diese benutzerdefinierte Aggregatfunktion löschen?',
      sqlExpression: 'SQL-Ausdruck',
    },
    editRecord: 'Datensatz bearbeiten',
  },
  surveysView: {
    chains: 'Verarbeitungsketten',
    confirmUpdateSurveyOwner: 'Eigentümer der Erhebung „{{surveyName}}“ in „{{ownerName}}“ ändern?',
    cycles: 'Zyklen',
    datePublished: 'Veröffentlicht am',
    editUserExtraProps: 'Zusätzliche Benutzereigenschaften bearbeiten',
    editUserExtraPropsForSurvey: 'Zusätzliche Benutzereigenschaften für die Erhebung „{{surveyName}}“ bearbeiten',
    filter: 'Filter',
    filterPlaceholder: 'Nach Name, Bezeichnung oder Eigentümer filtern',
    languages: 'Sprachen',
    nodes: 'Knoten',
    noSurveysMatchingFilter: 'Keine Erhebungen entsprechen dem angegebenen Filter',
    onlyOwn: 'Nur eigene Erhebungen',
    records: 'Datensätze',
    recordsCreatedWithMoreApps: 'Mit mehreren Apps erstellte Datensätze:',
    status: {
      published: 'Veröffentlicht',
      draft: 'Entwurf',
      'published-draft': 'Veröffentlicht/Entwurf',
    },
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

  // ====== Common components
  expressionEditor: {
    and: 'UND',
    or: 'ODER',
    group: 'Gruppe ()',
    var: 'Variable',
    ancestorEntities: 'Übergeordnete Entitäten',
    node: 'Knoten (Attribut oder Entität)',
    const: 'Konstanter Wert',
    call: 'Funktion',
    operator: 'Operator',

    geoCoordinateAtDistanceEditor: {
      coordinateAttributeOrigin: 'Ursprung des Koordinatenattributs',
      distanceAttribute: 'Entfernungsattribut',
      bearingAttribute: 'Richtungsattribut',
    },
    areaOfInterestEditor: {
      areaOfInterest: 'Interessengebiet',
      areasOfInterestNotDefined:
        'Noch keine Interessengebiete definiert: Definieren Sie diese unter Erhebungsinformationen → Karte',
    },
    coordinateAttribute: 'Koordinatenattribut',
    coordinateAttributeWithPosition: 'Koordinatenattribut {{position}}',

    dateTimeDiffEditor: {
      firstDateAttribute: 'Erstes Datumsattribut',
      firstTimeAttribute: 'Erstes Uhrzeitattribut',
      secondDateAttribute: 'Zweites Datumsattribut',
      secondTimeAttribute: 'Zweites Uhrzeitattribut',
    },
    error: {
      selectOneVariable: 'Wählen Sie eine Variable aus',
    },

    header: {
      editingExpressionForNodeDefinition: 'Ausdruck „{{qualifier}}“ für „{{nodeDef}}“ bearbeiten',
      editingFunctionForNodeDefinition: 'Funktion „{{functionName}}“ für „{{nodeDef}}“ bearbeiten',
    },

    qualifier: {
      'default-values': 'Standardwert',
      'default-values-apply-if': 'Bedingung für Standardwert',
      'editable-if': 'Bearbeitbarkeitsbedingung',
      'max-count': 'Höchstanzahl',
      'min-count': 'Mindestanzahl',
      'relevant-if': 'Anwendbarkeitsbedingung',
      validations: 'Validierungsregel',
      'validations-apply-if': 'Bedingung der Validierungsregel',
      'visible-if': 'Sichtbarkeit',
    },

    selectAFunction: 'Funktion auswählen',

    valueType: {
      constant: 'Konstante',
      expression: 'Ausdruck',
    },
  },
}
