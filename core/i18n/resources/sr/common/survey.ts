export default {
  surveyDefsLoader: {
    requireSurveyPublish: 'Ovaj odjeljak je dostupan samo kada je istraživanje objavljeno',
  },
  surveyDependencyTreeView: {
    dependencyTypesLabel: 'Tipovi zavisnosti',
    dependencyTypes: {
      applicable: 'Primjenjivost',
      defaultValues: 'Podrazumijevana vrijednost',
      editable: 'Može se uređivati',
      fileName: 'Naziv fajla',
      itemsFilter: 'Filter stavki',
      maxCount: 'Maks. broj',
      minCount: 'Min. broj',
      parentCode: 'Roditeljska šifra',
      validations: 'Validacije',
      visible: 'Vidljivo',
    },
    selectAtLeastOneDependencyType: 'Izaberite bar jedan tip zavisnosti',
    noDependenciesToDisplay: 'Nema zavisnosti za prikaz',
  },
  designerView: {
    formPreview: 'Pregled obrasca',
  },
  recordView: {
    justDeleted: 'Ovaj zapis je upravo obrisan',
    sessionExpired: 'Sesija zapisa je istekla',
    errorLoadingRecord: 'Greška pri učitavanju zapisa: {{details}}',
    recordEditModalTitle: 'Zapis: {{keyValues}}',
    recordNotFound: 'Zapis nije pronađen',
    keyAttributeEditing: {
      lock: 'Zaključaj uređivanje ključnog atributa',
      unlock: 'Dozvoli uređivanje ključnog atributa',
    },
    qualifierAttributeEditing: {
      lock: 'Zaključaj uređivanje atributa kvalifikatora',
      unlock: 'Dozvoli uređivanje atributa kvalifikatora',
    },
  },
  dataExplorerView: {
    customAggregateFunction: {
      confirmDelete: 'Obrisati ovu prilagođenu agregatnu funkciju?',
      sqlExpression: 'SQL izraz',
    },
    editRecord: 'Uredi zapis',
  },
  surveysView: {
    chains: 'Lanci',
    confirmUpdateSurveyOwner: `Promijeniti vlasnika istraživanja "{{surveyName}}" u "{{ownerName}}"?`,
    cycles: 'Ciklusi',
    datePublished: 'Datum objavljivanja',
    editUserExtraProps: 'Uredi dodatna svojstva korisnika',
    editUserExtraPropsForSurvey: 'Uredi dodatna svojstva korisnika za istraživanje "{{surveyName}}"',
    filter: 'Filter',
    filterPlaceholder: 'Filtriraj po nazivu, oznaci ili vlasniku',
    languages: 'Jezici',
    nodes: 'Čvorovi',
    noSurveysMatchingFilter: 'Nema istraživanja koja odgovaraju navedenom filteru',
    onlyOwn: 'Samo sopstvena istraživanja',
    records: 'Zapisi',
    recordsCreatedWithMoreApps: 'Zapisi kreirani pomoću više aplikacija:',
    status: {
      published: 'Objavljeno',
      draft: 'Nacrt',
      'published-draft': 'Objavljeno/Nacrt',
    },
  },
  expression: {
    areaOfInterestNotFound:
      'Područje od interesa "{{name}}" nije pronađeno: definišite ga u Informacije o istraživanju → Mapa',
    functionHasTooFewArguments:
      'Funkcija {{fnName}} zahtijeva najmanje {{minArity}} argumenata (proslijeđeno: {{numArgs}})',
    functionHasTooManyArguments:
      'Funkcija {{fnName}} prihvata najviše {{maxArity}} argumenata (proslijeđeno: {{numArgs}})',
    identifierNotFound: 'Atribut ili entitet "{{name}}" nije pronađen',
    invalid: 'Nevažeći izraz: {{details}}',
    invalidAttributeValuePropertyName: 'Nevažeći naziv svojstva vrijednosti atributa: {{attributeName}}.{{propName}}',
    invalidCategoryExtraProp: 'Nevažeći naziv dodatnog svojstva: {{propName}}',
    invalidCategotyName: 'Nevažeći naziv kategorije: {{name}}',
    invalidTaxonomyExtraProp: 'Nevažeći naziv dodatnog svojstva taksonomije: {{propName}}',
    invalidTaxonomyName: 'Nevažeći naziv taksonomije: {{name}}',
    invalidTaxonVernacularNameLanguageCode: 'Nevažeća šifra jezika narodnog naziva taksona: {{vernacularLangCode}}',
    missingFunctionParameters: 'Nedostaju parametri funkcije',
    notSupported: 'Izraz nije podržan: provjerite njegovu sintaksu (npr. nedostaje operator između dvije vrijednosti)',
    undefinedFunction: 'Nedefinisana funkcija: {{name}}',
  },

  // ====== Help views
  extraProp: {
    label: 'Dodatno svojstvo',
    label_few: 'Dodatna svojstva',
    label_other: 'Dodatna svojstva',
    addExtraProp: 'Dodaj dodatno svojstvo',
    dataTypes: {
      geometryPoint: 'Geometrijska tačka',
      number: 'Broj',
      text: 'Tekst',
    },
    editor: {
      title: 'Uredi $t(extraProp.label_other)',
      confirmDelete: 'Obrisati dodatno svojstvo "{{name}}"?',
      confirmSave: `Sačuvati izmjene definicija dodatnih svojstava?

  **Upozorenja**:

  {{warnings}}`,
      warnings: {
        nameChanged: 'Naziv je promijenjen iz {{nameOld}} u {{nameNew}}',
        dataTypeChanged: 'Tip podataka je promijenjen iz {{dataTypeOld}} u {{dataTypeNew}}',
      },
    },
    name: 'Naziv svojstva {{position}}',
    value: 'Vrijednost',
  },
  record: {
    ancestorNotFound: 'Nadređeni čvor nije pronađen u zapisu',
    keyDuplicate: 'Duplikat ključa zapisa',
    oneOrMoreInvalidValues: 'Jedna ili više vrijednosti nisu važeće',
    uniqueAttributeDuplicate: 'Duplikat vrijednosti',

    attribute: {
      customValidation: 'Nevažeća vrijednost',
      uniqueDuplicate: 'Duplikat vrijednosti',
      valueInvalid: 'Nevažeća vrijednost',
      valueRequired: 'Obavezna vrijednost',
    },
    entity: {
      keyDuplicate: 'Duplikat ključa entiteta',
    },
    nodes: {
      count: {
        invalid: 'Broj čvorova {{nodeDefName}} mora biti tačno {{count}}',
        maxExceeded: 'Broj čvorova {{nodeDefName}} mora biti manji ili jednak {{maxCount}}',
        minNotReached: 'Broj čvorova {{nodeDefName}} mora biti veći ili jednak {{minCount}}',
      },
    },
  },

  // ====== Common components
  expressionEditor: {
    and: 'I',
    or: 'ILI',
    group: 'Grupa ()',
    var: 'Promjenljiva',
    ancestorEntities: 'Nadređeni entiteti',
    node: 'Čvor (atribut ili entitet)',
    const: 'Konstantna vrijednost',
    call: 'Funkcija',
    operator: 'Operator',

    geoCoordinateAtDistanceEditor: {
      coordinateAttributeOrigin: 'Atribut koordinate polazne tačke',
      distanceAttribute: 'Atribut udaljenosti',
      bearingAttribute: 'Atribut azimuta',
    },
    areaOfInterestEditor: {
      areaOfInterest: 'Područje od interesa',
      areasOfInterestNotDefined:
        'Područja od interesa još nisu definisana: definišite ih u Informacije o istraživanju → Mapa',
    },
    coordinateAttribute: 'Atribut koordinate',
    coordinateAttributeWithPosition: 'Atribut koordinate {{position}}',

    dateTimeDiffEditor: {
      firstDateAttribute: 'Prvi atribut datuma',
      firstTimeAttribute: 'Prvi atribut vremena',
      secondDateAttribute: 'Drugi atribut datuma',
      secondTimeAttribute: 'Drugi atribut vremena',
    },
    error: {
      selectOneVariable: 'Molimo izaberite jednu promjenljivu',
    },

    header: {
      editingExpressionForNodeDefinition: 'Uređivanje izraza ({{qualifier}}) za "{{nodeDef}}"',
      editingFunctionForNodeDefinition: 'Uređivanje funkcije "{{functionName}}" za "{{nodeDef}}"',
    },

    qualifier: {
      'default-values': 'podrazumijevana vrijednost',
      'default-values-apply-if': 'primjena podrazumijevane vrijednosti ako',
      'editable-if': 'može se uređivati ako',
      'max-count': 'maksimalan broj',
      'min-count': 'minimalan broj',
      'relevant-if': 'primjenjivo ako',
      validations: 'pravilo validacije',
      'validations-apply-if': 'primjena pravila validacije ako',
      'visible-if': 'vidljivost',
    },

    selectAFunction: 'Izaberite funkciju',

    valueType: {
      constant: 'Konstanta',
      expression: 'Izraz',
    },
  },
}
