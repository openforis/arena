import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  common: {
    active: 'Aktivno',
    add: 'Dodaj',
    advancedFunctions: 'Napredne funkcije',
    and: 'i',
    appName: 'Arena',
    appNameFull: '$t(common.openForis) Arena',
    apply: 'Primijeni',
    aggregateFunction: 'Agregatna funkcija',
    aggregateFunction_few: 'Agregatne funkcije',
    aggregateFunction_other: 'Agregatne funkcije',
    attribute: 'Atribut',
    attribute_few: 'Atributi',
    attribute_other: 'Atributi',
    avg: 'Prosjek',
    ascending: 'Rastuće',
    areaBased: 'zasnovano na površini',
    back: 'Nazad',
    baseUnit: 'Osnovna jedinica',
    cancel: 'Otkaži',
    cancelConfirm: `**Postoje nesačuvane izmjene**.

Da li želite da ih zanemarite?`,
    cantUndoWarning: 'Ova operacija se ne može poništiti',
    cantBeDeletedUsedItem: 'Ovaj element ({{item}}) koriste neke definicije čvorova i ne može se obrisati',
    chain: 'Lanac obrade',
    chain_few: 'Lanci obrade',
    chain_other: 'Lanci obrade',
    childrenEmpty: 'Definišite barem jednu podređenu stavku',
    clear: 'Očisti',
    clone: 'Kloniraj',
    close: 'Zatvori',
    cloneFrom: 'Kloniraj iz',
    cnt: 'Broj',
    code: 'Šifra',
    collapse: 'Skupi',
    confirm: 'Potvrdi',
    convert: 'Konvertuj',
    copy: 'Kopiraj',
    createdWith: 'Kreirano pomoću',
    createdWithApp: `$t(common.createdWith) {{app}}`,
    cycle: 'Ciklus',
    cycle_few: 'Ciklusi',
    cycle_other: 'Ciklusi',
    dateCreated: 'Datum kreiranja',
    dateLastModified: 'Datum posljednje izmjene',
    delete: 'Obriši',
    deleted: 'Obrisano!',
    descending: 'Opadajuće',
    description: 'Opis',
    description_few: 'Opisi',
    description_other: 'Opisi',
    designerNotes: 'Bilješke dizajnera',
    designerNotesInfo: `Bilješke dizajnera biće vidljive samo u dizajneru obrasca istraživanja i neće biti vidljive u obrascu za unos podataka.`,
    details: 'Detalji',
    dimension: 'Dimenzija',
    dimension_few: 'Dimenzije',
    dimension_other: 'Dimenzije',
    done: 'Gotovo',
    download: 'Preuzmi',
    draft: 'Nacrt',
    edit: 'Uredi',
    elapsed: 'Proteklo',
    email: 'E-pošta',
    email_few: 'E-adrese',
    email_other: 'E-adrese',
    emailSentConfirmation: `Poslata je poruka e-pošte na adresu {{email}}.

    Molimo obavijestite osobu da provjeri i fasciklu Spam/Neželjena pošta.`,
    logoutServerNotReached:
      'Nije moguće pristupiti serveru, pa je vaša sesija na serveru možda još aktivna. Ako je ovo dijeljeni računar, zatvorite pregledač.',
    emailSentToSelfConfirmation: `Trebalo bi da ste primili poruku e-pošte na adresu {{email}}.

Molimo provjerite i fasciklu Spam/Neželjena pošta.`,
    empty: 'Prazno',
    entity: 'Entitet',
    error: 'Greška',
    error_other: 'Greške',
    error_few: 'Greške',
    errorFound: 'Pronađena je 1 greška',
    errorFound_few: 'Pronađene su {{count}} greške',
    errorFound_other: 'Pronađeno je {{count}} grešaka',
    errorMessage: 'Poruka o grešci',
    errorMessage_few: 'Poruke o greškama',
    errorMessage_other: 'Poruke o greškama',
    expand: 'Proširi',
    expandCollapse: '$t(common.expand) / $t(common.collapse)',
    export: 'Izvezi',
    exportAll: 'Izvezi sve',
    exportToCSV: 'Izvezi u CSV',
    exportToExcel: 'Izvezi u Excel',
    exportToExcelTooManyItems: 'Previše stavki za izvoz u Excel; molimo koristite izvoz u CSV.',
    expression: 'Izraz',
    false: 'Netačno',
    fetchError: 'Nije moguće učitati podatke: {{message}}',
    file: 'Fajl',
    file_few: 'Fajlovi',
    file_other: 'Fajlovi',
    formContainsErrors: 'Obrazac sadrži greške',
    formContainsErrorsCannotContinue: 'Obrazac sadrži greške. Molimo ispravite ih prije nego što nastavite.',
    formContainsErrorsCannotSave: 'Obrazac sadrži greške. Molimo ispravite ih prije čuvanja.',
    from: 'Od',
    function: 'Funkcija',
    goToHomePage: 'Idi na početnu stranicu',
    goToSurveys: 'Idi na istraživanja',
    group: 'Grupa',
    help: 'Pomoć',
    hide: 'Sakrij',
    hideValue: 'Sakrij vrijednost',
    id: 'id',
    import: 'Uvezi',
    importFromExcelOrCSVFile: 'Uvezi iz Excel (.xlsx) ili CSV fajla',
    info: 'Informacija',
    invalid: 'NEVAŽEĆE',
    item: 'Stavka',
    item_few: 'Stavke',
    item_other: 'Stavke',
    itemAlreadyAdded: 'Stavka je već dodata',
    label: 'Oznaka',
    label_few: 'Oznake',
    label_other: 'Oznake',
    language: 'Jezik',
    language_few: 'Jezici',
    language_other: 'Jezici',
    leavePageConfirmMessage: `U obrascu postoje nesačuvane izmjene.

Ako potvrdite, sve izmjene će biti izgubljene.
Da li želite da nastavite?`,
    local: 'Lokalno',
    loading: 'Učitavanje...',
    lock: 'Zaključaj',
    showValue: 'Prikaži vrijednost',
    unlock: 'Otključaj',
    max: 'Maksimum',
    med: 'Medijana',
    manage: 'Upravljaj',
    messages: 'Poruke',
    measure: 'Mjera',
    measure_few: 'Mjere',
    measure_other: 'Mjere',
    measurePrevSteps: 'Mjera prethodnih koraka',
    measurePrevSteps_other: 'Mjere prethodnih koraka',
    measurePrevSteps_few: 'Mjere prethodnih koraka',
    min: 'Minimum',
    moveUp: 'Pomjeri gore',
    moveDown: 'Pomjeri dolje',
    name: 'Naziv',
    new: 'Novi',
    next: 'Sljedeće',
    no: 'Ne',
    noItems: 'Nema stavki',
    notification: 'Obavještenje',
    notification_few: 'Obavještenja',
    notification_other: 'Obavještenja',
    notSpecified: '---Nije navedeno---',
    orderBy: 'Poređaj po',
    of: 'od',
    ok: 'U redu',
    openForis: 'Open Foris',
    openForisShort: 'OF',
    openInNewWindow: 'Otvori u novom prozoru',
    options: 'Opcije',
    owner: 'Vlasnik',
    path: 'Putanja',
    pause: 'Pauziraj',
    preview: 'Režim pregleda',
    previous: 'Prethodno',
    publish: 'Objavi',
    publishConfirm: `#### Upravo ćete objaviti istraživanje {{survey}} ####

###### Proces objavljivanja će *trajno obrisati* sljedeće informacije ######
- Oznake povezane sa obrisanim jezicima.
- Zapise povezane sa obrisanim ciklusima.
- Podatke povezane sa obrisanim poljima obrasca.

###### Nakon objavljivanja: ######
- Polja obrasca se ne mogu mijenjati iz pojedinačnih u višestruka i obrnuto.
- Šifre stavki kategorija se ne mogu mijenjati.
- Stavke kategorija se ne mogu brisati.
- Šifre taksonomije se ne mogu mijenjati.
- Taksoni se ne mogu brisati.

**Da li ste sigurni da želite da nastavite?**`,
    publishRecordValuesUpdateConfirm: `#### Objavljivanje istraživanja {{survey}} ažuriraće već unesene podatke ####

{{reasons}}

Ova operacija može trajno izmijeniti ili obrisati već unesene podatke.

Da biste umjesto toga objavili bez ažuriranja postojećih podataka, označite „Preskoči ažuriranje podataka“ ispod (ne preporučuje se).`,
    publishRecordValuesUpdateConfirmHeader: 'Postojeći podaci zapisa biće ažurirani',
    publishRecordValuesUpdateConfirmOk: 'Objavi i ažuriraj podatke',
    publishRecordValuesUpdateConfirmInputLabel:
      'Unesite naziv istraživanja „{{strongConfirmRequiredText}}“ da potvrdite',
    publishRecordValuesUpdateReasonAttributeChanged:
      'Sljedeći atributi biće izmijenjeni, a njihove vrijednosti u postojećim zapisima biće automatski ponovo izračunate: **{{attributeNames}}**.',
    publishRecordValuesUpdateReasonCategoryOrTaxonomyExtraPropChanged:
      'Sljedeći atributi koriste dodatno svojstvo kategorije ili taksonomije koje je izmijenjeno, zbog čega će njihova vrijednost u postojećim zapisima biti ponovo izračunata: **{{attributeNames}}**.',
    publishSkipDataUpdate: 'Preskoči ažuriranje podataka',
    publishSkipDataUpdateConfirmOk: 'Preskoči ažuriranje podataka i objavi',
    publishSkipDataUpdateImplications: 'Preskakanje ažuriranja podataka znači:\n\n{{implications}}',
    publishSkipDataUpdateImplicationInconsistentData:
      'Postojeći zapisi možda više neće odgovarati novoj definiciji istraživanja',
    publishSkipDataUpdateImplicationStaleValues:
      'Pogođene vrijednosti neće biti ponovo izračunate dok se ručno ponovo ne unesu',
    publishSkipDataUpdateImplicationChains: 'Lanci obrade koji koriste ove atribute mogu dati zastarjele rezultate',
    raiseTicketInSupportForum: `U slučaju problema, molimo otvorite tiket sa oznakom 'arena' na našem <b>forumu podrške</b>: $t(links.supportForum)`,
    record: 'Zapis',
    record_few: 'Zapisi',
    record_other: 'Zapisi',
    remaining: 'Preostalo',
    remote: 'Udaljeno',
    required: 'Obavezno',
    requiredField: 'obavezno polje',
    reset: 'Resetuj',
    refresh: 'Osvježi',
    pressRefreshToReloadPage: 'Pritisnite Osvježi da ponovo učitate stranicu.',
    resume: 'Nastavi',
    retry: 'Pokušaj ponovo',
    role: 'Uloga',
    save: 'Sačuvaj',
    saveAndBack: 'Sačuvaj i nazad',
    saved: 'Sačuvano!',
    samplingPolygon: 'Poligon uzorkovanja',
    show: 'Prikaži',
    select: 'Izaberi',
    selectOne: 'Izaberite jedno...',
    selectAll: 'Izaberi sve',
    selected: 'Izabrano',
    showLabels: 'Prikaži oznake',
    showLabelsAndNames: 'Prikaži oznake i nazive',
    showNames: 'Prikaži nazive',
    sort: 'Sortiraj',
    sortAsc: 'Sortiraj rastuće',
    sortDesc: 'Sortiraj opadajuće',
    sortNone: 'Ukloni sortiranje',
    srs: 'SRS',
    status: 'Status',
    sum: 'Zbir',
    test: 'Test',
    to: 'Do',
    totalItems: 'Ukupno stavki',
    true: 'Tačno',
    trySplittingFileIntoSmallerChunks: 'Pokušajte da podijelite fajl na manje djelove.',
    type: 'Tip',
    undefinedName: 'Nedefinisan naziv',
    unique: 'Jedinstveno',
    upload: 'Otpremi',
    uploadErrorConfirm: {
      message: `Greška prilikom otpremanja fajla: {{error}}.\n
Pokušati ponovo?`,
    },
    uploadFileChangedError: 'Izgleda da je izabrani fajl izmijenjen nakon što je izabran. Molimo izaberite ga ponovo.',
    uploadingFile: 'Otpremanje fajla ({{progressPercent}}%)',
    value: 'Vrijednost',
    view: 'Prikaz',
    warning: 'Upozorenje',
    warning_few: 'Upozorenja',
    warning_other: 'Upozorenja',
    yes: 'Da',
    date: {
      aMomentAgo: 'Prije trenutak',
      hour: 'sat',
      hour_few: 'sata',
      hour_other: 'sati',
      day: 'dan',
      day_few: 'dana',
      day_other: 'dana',
      minute: 'minut',
      minute_few: 'minuta',
      minute_other: 'minuta',
      week: 'nedjelja',
      week_few: 'nedjelje',
      week_other: 'nedjelja',
      timeDiff: `prije {{count}} $t(common.date.{{unit}}, { 'count': {{count}} })`,
    },
    paginator: {
      firstPage: 'Prva stranica',
      goToPage: 'Idi na stranicu',
      itemsPerPage: 'Stavki po stranici',
      lastPage: 'Posljednja stranica',
      nextPage: 'Sljedeća stranica',
      page: 'Stranica',
      previousPage: 'Prethodna stranica',
    },
    table: {
      visibleColumns: 'Vidljive kolone',
    },
  },
  confirm: {
    strongConfirmInputLabel: 'Da potvrdite, unesite sljedeći tekst: **{{strongConfirmRequiredText}}**',
  },
  dropzone: {
    acceptedFilesMessage: '(Biće prihvaćeni samo {{acceptedExtensions}} fajlovi maksimalne veličine {{maxSize}})',
    error: {
      fileNotValid: 'Izabrani fajl nije važeći',
      fileTooBig: 'Izabrani fajl je prevelik',
      invalidFileExtension: 'Nevažeća ekstenzija fajla: {{extension}}',
    },
    message: 'Prevucite i otpustite fajl ovdje ili kliknite da ga izaberete',
    selectedFile: 'Izabrani fajl',
    selectedFile_few: 'Izabrani fajlovi',
    selectedFile_other: 'Izabrani fajlovi',
  },
  error: {
    pageNotFound: 'Stranica nije pronađena',
  },
  geo: {
    area: 'Površina',
    vertices: 'Tjemena',
    perimeter: 'Obim',
  },
  files: {
    header: 'Fajlovi',
    missing: ' Nedostajući fajlovi: {{count}}',
    totalSize: 'Ukupna veličina: {{size}}',
    fileName: 'Naziv fajla',
    fileSize: 'Veličina fajla',
  },
  sidebar: {
    collapse: 'Skupi meni',
    expand: 'Proširi meni',
    logout: 'Odjava',
    navigation: 'Glavna navigacija',
  },
  header: {
    theme: {
      label: 'Tema',
      light: 'Svijetla',
      dark: 'Tamna',
      system: 'Sistemska podrazumijevana',
    },
    myProfile: 'Moj profil',
    qrCodeLoginDialog: {
      title: 'Prijava u Arena Mobile pomoću QR koda',
      instructions: `1. Pokrenite aplikaciju **Arena Mobile** na mobilnom uređaju
2. Idite u meni **Podešavanja**
3. Izaberite  **Veza sa serverom**
4. Pritisnite **Prijava pomoću QR koda**
5. Skenirajte QR kod prikazan na ovom ekranu`,
      success: 'Prijava uspješna!',
      error: 'Greška pri generisanju QR koda: {{error}}',
    },
  },
  nodeDefsTypes: {
    integer: 'Cijeli broj',
    decimal: 'Decimalni broj',
    text: 'Tekst',
    date: 'Datum',
    time: 'Vrijeme',
    boolean: 'Logička vrijednost',
    code: 'Šifra',
    coordinate: 'Koordinata',
    geo: 'Geoprostorni',
    taxon: 'Takson',
    file: 'Fajl',
    entity: 'Entitet',
  },

  // ====== App modules and views
  appModules: {
    home: 'Početna',
    landing: 'Početna stranica',
    dashboard: 'Kontrolna tabla',
    surveyNew: 'Novo istraživanje',
    surveys: 'Istraživanja',
    templateNew: 'Novi šablon',
    templates: 'Šabloni',
    usersAccessRequest: 'Zahtjevi korisnika za pristup',
    collectImportReport: 'Izvještaj o uvozu iz Collect-a',

    surveyInfo: 'Informacije o istraživanju',
    designer: 'Istraživanje',
    formDesigner: 'Dizajner obrasca',
    surveyHierarchy: 'Hijerarhija',
    surveyDependencyTree: 'Stablo zavisnosti',
    surveyCompare: 'Uporedi / ažuriraj iz fajla',
    category: 'Kategorija',
    categories: 'Kategorije',
    nodeDef: 'Definicija čvora',
    taxonomy: 'Taksonomija',
    taxonomies: 'Taksonomije',

    data: 'Podaci',
    record: '$t(common.record)',
    records: '$t(common.record_other)',
    recordValidationReport: 'Izvještaj o validaciji zapisa',
    explorer: 'Istraživač podataka',
    map: 'Mapa',
    charts: 'Grafikoni',
    export: 'Izvoz podataka',
    import: 'Uvoz podataka',
    validationReport: 'Izvještaj o validaciji',
    formPreview: 'Pregled obrasca',

    users: 'Korisnici',
    user: 'Profil korisnika',
    userPasswordChange: 'Promjena lozinke',
    userInvite: 'Pozovi korisnika',
    userNew: 'Novi korisnik',
    usersSurvey: 'Lista korisnika',
    userGroup: 'Korisnička grupa',
    userGroup_few: 'Korisničke grupe',
    userGroup_other: 'Korisničke grupe',
    userGroupNew: 'Nova korisnička grupa',
    usersList: 'Lista korisnika (svi)',
    user2FADevice: '2FA uređaj',
    user2FADevice_few: '2FA uređaji',
    user2FADevice_other: '2FA uređaji',
    user2FADeviceDetails: '$t(appModules.user2FADevice)',
    user2FADeviceList: '$t(appModules.user2FADevice_other)',

    analysis: 'Analiza',
    chain: 'Lanac obrade',
    chain_few: 'Lanci obrade',
    chain_other: 'Lanci obrade',
    virtualEntity: 'Virtuelni entitet',
    entities: 'Virtuelni entiteti',
    virtualEntity_few: '$t(appModules.entities)',
    virtualEntity_other: '$t(appModules.entities)',
    instances: 'RStudio sesije',

    message: 'Poruka',
    message_few: '$t(common.messages)',
    message_other: '$t(common.messages)',

    systemAdmin: 'Administracija sistema',
    systemDashboard: 'Kontrolna tabla',
    systemStatistics: 'Statistika',
    appUsage: 'Korišćenje aplikacija',
    jobMonitor: 'Nadzor zadataka',
    systemLogs: 'Sistemski dnevnici',
    authProviders: 'Provajderi za prijavu',
    authProvider: 'Provajder za prijavu',

    help: 'Pomoć',
    about: 'O aplikaciji',
    changelog: 'Dnevnik izmjena',
    whatsNew: 'Šta je novo',
    messageNotifications: 'Obavještenja',
    termsOfService: 'Uslovi korišćenja',
    privacyPolicy: 'Politika privatnosti',
    userManual: 'Korisničko uputstvo',
  },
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
  mapView: {
    changeMarkerColor: 'Promijeni boju markera',
    createRecord: 'Kreiraj novi zapis',
    editRecord: 'Uredi zapis',
    elevation: 'Nadmorska visina (m)',
    location: 'Lokacija',
    locationEditInfo: 'Dvaput kliknite na mapu ili prevucite marker da biste ažurirali lokaciju',
    locationNotValidOrOutOfRange: 'Lokacija nije važeća ili je van opsega UTM zone',
    locationUpdated: 'Lokacija je ažurirana',
    samplingPointDataLayerName: 'Podaci o tačkama uzorka - nivo {{level}}',
    samplingPointDataLayerNameLoading: '$t(mapView.samplingPointDataLayerName) (učitavanje...)',
    samplingPointItemPopup: {
      title: 'Stavka tačke uzorka',
      levelCode: 'Šifra nivoa {{level}}',
    },
    selectedPeriod: 'Izabrani period',
  },

  mapWorkspace: {
    scenes: {
      tab: 'Sentinel-2',
      title: 'Sentinel-2 snimci',
      menuSearch: 'Pretraži nedavne Sentinel-2 snimke…',
      intro:
        'Sentinel-2 L2A, 10 m. Pretraga se vrši u pregledaču iz statičkog STAC GeoParquet indeksa, a snimci se iscrtavaju direktno iz cloud-optimizovanog GeoTIFF fajla svakog snimka. Bez servera za pločice.',
      area: {
        label: 'Područje',
        view: 'Prikaz mape',
        plot: 'Izabrana ploha',
        draw: 'Nacrtaj područje',
        drawAgain: 'Nacrtaj ponovo',
      },
      period: {
        label: 'Period',
        hint: 'do 6 mjeseci unazad',
        months_one: '{{count}} mjesec',
        months_few: '{{count}} mjeseca',
        months_other: '{{count}} mjeseci',
      },
      maxCloud: 'Maks. oblačnost',
      minCoverage: 'Min. pokrivenost',
      percent: '{{value}} %',
      chart: {
        title: 'Snimci bez oblaka po mjesecu',
        allMonths: 'Svi mjeseci',
        bar_one: '{{month}}: {{count}} snimak',
        bar_few: '{{month}}: {{count}} snimka',
        bar_other: '{{month}}: {{count}} snimaka',
      },
      count_one: '{{count}} snimak',
      count_few: '{{count}} snimka',
      count_other: '{{count}} snimaka',
      countInMonth_one: '{{count}} snimak ({{month}})',
      countInMonth_few: '{{count}} snimka ({{month}})',
      countInMonth_other: '{{count}} snimaka ({{month}})',
      sort: {
        label: 'Sortiraj',
        newest: 'Najnoviji',
        leastCloud: 'Najmanje oblaka',
        mostCoverage: 'Najveća pokrivenost',
      },
      rowDetails: 'Pločica {{tile}} · {{cloud}} oblačnosti · {{coverage}} pokrivenosti',
      unknownValue: '–',
      thumbnailAlt: 'Pregled snimka od {{date}}',
      addAsLayer: 'Dodaj kao sloj',
      alreadyOnMap: 'Već je na mapi',
      useAsBaseMap: 'Koristi kao osnovnu mapu',
      loadingScene: 'Učitavanje snimka…',
      bands: {
        label: 'Kanali',
        trueColour: 'Prirodne boje (brzo, jedan fajl)',
        falseColourVegetation: 'Lažne boje, vegetacija (B8, B4, B3)',
        swir: 'Kratkotalasno infracrveno (B12, B8A, B4)',
        note: 'Ostale kombinacije kanala čitaju tri fajla po snimku, pa se sporije učitavaju.',
      },
      bandsShort: {
        trueColour: 'prirodne boje',
        falseColourVegetation: 'lažne boje',
        swir: 'SWIR',
      },
      layerName: 'Sentinel-2 {{date}} · {{tile}} · {{bands}}',
      baseLayerName: '{{name}} (osnovna mapa)',
      messages: {
        drawing: 'Kliknite na dva suprotna ugla na mapi da biste nacrtali područje.',
        noPlot: 'Otvorite marker plohe na mapi da biste pretraživali oko nje.',
        noDrawnArea: 'Nacrtajte pravougaonik na mapi da biste pretraživali unutar njega.',
        tooLarge: 'Područje je preveliko: uvećajte prikaz dok ne obuhvati najviše {{max}} Sentinel-2 pločica.',
        outside: 'Sentinel-2 pločice pokrivaju samo geografske širine od 80° J do 84° S.',
        error: 'Indeks snimaka nije moguće pročitati.',
        retry: 'Pokušaj ponovo',
        searching_one: 'Pretraga {{count}} pločice…',
        searching_few: 'Pretraga {{count}} pločice…',
        searching_other: 'Pretraga {{count}} pločica…',
        empty: 'Nijedan snimak ne odgovara. Dozvolite veću oblačnost ili duži period.',
        layerError: 'Snimak nije moguće prikazati.',
      },
    },
    wms: {
      menuItem: 'Dodaj WMS / WMTS servis…',
      title: 'Dodaj WMS / WMTS servis',
      serviceUrl: 'URL servisa',
      serviceUrlPlaceholder: 'https://example.org/geoserver/wms',
      loadLayers: 'Učitaj slojeve',
      loading: 'Učitavanje…',
      urlHint: 'WMS ili WMTS GetCapabilities URL, ili XYZ šablon pločica sa {z}/{x}/{y}',
      insecureUrlHint: 'Ovaj servis koristi http: pregledač može blokirati njegove pločice na ovoj https stranici',
      layersCount: '{{count}} slojeva',
      layersCount_one: '{{count}} sloj',
      layersCount_few: '{{count}} sloja',
      layersCount_other: '{{count}} slojeva',
      webMercatorSupported: 'Web Mercator je podržan',
      webMercatorMissing: 'Nijedan sloj u Web Mercator projekciji',
      truncated: 'prikazano je samo prvih {{max}} slojeva',
      xyzSummary: 'XYZ šablon pločica · GetCapabilities nije potreban',
      layersToAdd: 'Slojevi za dodavanje',
      layerNotWebMercator: 'Nije dostupno u Web Mercator projekciji',
      addAs: 'Dodaj kao',
      addAsOverlay: 'Preklopni sloj',
      addAsOverlayDescription: 'Prikazuje se preko osnovne mape, naveden na kartici Slojevi',
      addAsBaseMap: 'Osnovna mapa',
      addAsBaseMapDescription: 'Zamjenjuje osnovnu mapu, naveden u meniju Osnovna mapa',
      displayName: 'Prikazni naziv',
      displayNameMultiple: 'Svaki sloj zadržava sopstveni naziv',
      imageFormat: 'Format slike',
      formatPng: 'PNG (providan)',
      formatJpeg: 'JPEG (manji)',
      opacity: 'Neprozirnost',
      attribution: 'Navođenje izvora',
      whoSeesIt: 'Ko ga vidi',
      scopeSurvey: 'Svi u ovom istraživanju',
      scopeUser: 'Samo ja',
      submitOverlays: 'Dodaj {{count}} preklopnih slojeva',
      submitOverlays_one: 'Dodaj {{count}} preklopni sloj',
      submitOverlays_few: 'Dodaj {{count}} preklopna sloja',
      submitOverlays_other: 'Dodaj {{count}} preklopnih slojeva',
      submitBaseMaps: 'Dodaj {{count}} osnovnih mapa',
      submitBaseMaps_one: 'Dodaj {{count}} osnovnu mapu',
      submitBaseMaps_few: 'Dodaj {{count}} osnovne mape',
      submitBaseMaps_other: 'Dodaj {{count}} osnovnih mapa',
      removeSelectedBaseMap: 'Ukloni izabranu prilagođenu osnovnu mapu',
      hiddenForSession:
        'Sloj je sakriven dok se mapa ponovo ne otvori: samo osobe koje mogu da uređuju istraživanje mogu da uklone slojeve dijeljene sa svima',
      errors: {
        fetchLayersFailed: 'Nije moguće učitati prilagođene slojeve mape',
        loadFailed: 'Nije moguće učitati slojeve ovog servisa',
        saveFailed: 'Nije moguće sačuvati slojeve',
        removeFailed: 'Nije moguće ukloniti sloj',
      },
    },
    toolbarLabel: 'Alati mape',
    menus: {
      baseMap: 'Osnovna mapa',
      addData: 'Dodaj podatke',
      display: 'Prikaz',
      imagery: 'Snimci',
      tools: 'Alati',
    },
    addData: {
      uploadFile: 'Otpremi KML, KMZ ili Shapefile…',
    },
    display: {
      showLocationMarkers: 'Markeri lokacija',
      showMarkersLabels: 'Oznake markera',
      showUtmGrid: 'UTM mreža',
      imageInterpretation: 'Interpretacija snimaka',
      showSamplingPolygon: 'Poligon uzorkovanja',
      showControlPoints: 'Kontrolne tačke',
      showPlotReferencePoint: 'Referentna tačka plohe',
    },
    tools: {
      measureDistance: 'Mjerenje udaljenosti',
    },
    quick: {
      zoomToData: 'Zumiraj na podatke',
      fullScreen: 'Cijeli ekran',
      exitFullScreen: 'Izađi iz prikaza preko cijelog ekrana',
      noDataToZoom: 'Na mapi nema podataka za zumiranje',
    },
    search: {
      label: 'Pretraži mapu',
      placeholderFull: 'Ključ zapisa ili koordinate',
      placeholderCompact: 'Koordinate',
      goTo: 'Idi na {{coordinates}}',
      invalidCoordinates: 'Koordinate su van opsega',
      noMatch: 'Nijedan zapis ili koordinate ne odgovaraju',
      coordinatesHint: 'Unesite koordinate, npr. 41.9, 12.5',
    },
    rail: {
      label: 'Paneli mape',
      close: 'Skupi panel',
      resize: 'Promeni veličinu panela',
      tabs: {
        layers: 'Slojevi',
        records: 'Zapisi',
        legend: 'Legenda',
      },
      titles: {
        records: 'Zapisi na mapi',
      },
      recordsEmpty: 'Prikažite sloj podataka istraživanja da biste vidjeli spisak njegovih zapisa',
    },
    layers: {
      noSurveyData: 'Ovo istraživanje nema podataka za prikaz na mapi',
      groups: {
        custom: 'Prilagođeni (WMS / WMTS)',
        scenes: 'Sentinel-2 snimci',
        uploaded: 'Otpremljeni fajlovi',
      },
      opacity: 'Neprozirnost sloja {{name}}',
      remove: 'Ukloni {{name}}',
    },
    legend: {
      marker: 'Lokacija zapisa',
      cluster: 'Grupa obližnjih zapisa',
      samplingPolygon: 'Poligon uzorkovanja',
      utmGrid: 'UTM mreža',
      addedLayers: 'Dodati slojevi',
    },
    status: {
      changeNotation: 'Kliknite da promijenite format koordinata',
      notations: {
        latLon: 'Šir, Duž',
        dms: 'DMS',
        utm: 'UTM',
      },
      zoom: 'Zum',
      scale: 'Razmjera',
      recordsInView_one: '{{count}} zapis u prikazu',
      recordsInView_few: '{{count}} zapisa u prikazu',
      recordsInView_other: '{{count}} zapisa u prikazu',
    },
    upload: {
      unsupported: 'Nepodržan fajl: izaberite KML, KMZ, zipovani Shapefile ili GeoJSON fajl',
      tooLarge: 'Fajl je prevelik: najviše {{maxSize}} MB',
      error: 'Fajl nije moguće pročitati: {{details}}',
    },
    measure: {
      measureArea: 'Mjerenje površine',
      barLabel: 'Mjerenje',
      modes: {
        distance: 'Udaljenost',
        area: 'Površina',
      },
      hint: 'Kliknite da dodate tačke, dvaput kliknite da završite',
      units: 'Jedinice',
      unitOptions: {
        auto: 'Automatski',
        m: 'Metri (m)',
        km: 'Kilometri (km)',
        m2: 'Kvadratni metri (m²)',
        ha: 'Hektari (ha)',
        km2: 'Kvadratni kilometri (km²)',
      },
      unitSymbols: {
        m: 'm',
        km: 'km',
        m2: 'm²',
        ha: 'ha',
        km2: 'km²',
      },
      perimeter: 'Obim {{value}}',
      done: 'Gotovo',
    },
    screenshot: {
      quickButton: 'Snimak ekrana',
      title: 'Snimak mape',
      capture: 'Obuhvat',
      captureView: 'Trenutni prikaz',
      capturePlot: 'Prilagodi plohi',
      include: 'Uključi',
      includeData: 'Markere i mjerenja',
      includeScale: 'Razmjernik i strelicu sjevera',
      includeStamp: 'Plohu, datum, koordinate, osnovnu mapu',
      saveTo: 'Sačuvaj u',
      targetRecord: 'Priloži zapisu plohe',
      targetRecordHint: 'Čuva se u atributu slike',
      targetFile: 'Samo preuzmi',
      targetFileHint: 'PNG fajl na ovom računaru',
      plot: 'Zapis plohe',
      attribute: 'Atribut slike',
      fileName: 'Naziv fajla',
      mobileNote:
        'Navedeni su samo atributi slike plohe. Terenski timovi vide ovu sliku u Arena Mobile kada se zapis preuzme na njihov uređaj.',
      noPlots:
        'U prikazu mape nema ploha. Da biste priložili sliku zapisu plohe, prikažite sloj lokacija na kartici Slojevi i pomerite mapu do plohe.',
      noImageAttributes:
        'Ova ploha nema atribut slike koji se može uređivati i dozvoljava snimke ekrana (uključite "Dozvoli čuvanje snimka ekrana u prikazu mape" u dizajneru obrazaca).',
      previewLoading: 'Priprema pregleda…',
      previewAlt: 'Pregled snimka mape',
      alsoDownload: 'Takođe preuzmi',
      downloadPng: 'Preuzmi PNG',
      saving: 'Čuvanje…',
      replace: 'Zamijeni',
      keep: 'Zadrži trenutnu sliku',
      confirmReplace: 'Ovaj atribut već sadrži sliku "{{fileName}}". Zamijeniti je snimkom ekrana?',
      saved:
        'Snimak ekrana je sačuvan u {{plot}} › {{attribute}}. Terenski timovi će ga dobiti pri sljedećem preuzimanju zapisa.',
      savedPending: 'Snimak ekrana je poslat u {{plot}}. Zapis se još ažurira: provjerite ga za trenutak.',
      notices: {
        mapHidden: 'Mapa je sakrivena na ovom ekranu. Zatvorite bočni panel ili proširite prozor, pa pokušajte ponovo.',
        tilesMissing: 'Izostavljene pločice mape (njihov server to ne dozvoljava ili se nisu učitale): {{count}}',
        equalEarth: 'Osnovnu mapu Equal Earth nije moguće snimiti. Izaberite drugu osnovnu mapu u meniju Osnovna mapa.',
      },
      errors: {
        captureFailed: 'Nije moguće snimiti mapu: {{details}}',
        cannotEditRecord: 'Ne možete da uređujete ovaj zapis (ili istraživanje nije objavljeno).',
        fileTooLarge: 'Slika ima {{size}} MB, više od {{limit}} MB dozvoljenih za ovaj atribut.',
        quotaExceeded: 'U ovom istraživanju nema dovoljno slobodnog prostora za fajlove za ovu sliku.',
        plotNotFound: 'Ploha nije pronađena u zapisu. Možda je obrisana.',
        saveFailed: 'Snimak ekrana nije sačuvan: {{details}}',
        fileNameRequired: 'Unesite naziv fajla.',
        rowNotConfirmed:
          'Novi red za sliku nije potvrđen na vrijeme, pa snimak ekrana nije sačuvan. Provjerite zapis prije nego što pokušate ponovo.',
        notApplicable: 'Sliku nije moguće dodati: atribut nije primjenljiv u ovoj plohi.',
        clearsOtherValues:
          'Snimak ekrana nije sačuvan: njegovo dodavanje bi obrisalo vrijednosti u drugim poljima zapisa. Umjesto toga dodajte ga iz uređivača zapisa.',
      },
    },
  },

  samplingPolygonOptions: {
    circle: 'Krug',
    controlPointOffsetEast: 'Pomak referentne tačke ka istoku (m)',
    controlPointOffsetNorth: 'Pomak referentne tačke ka sjeveru (m)',
    lengthLatitude: 'Dužina po geografskoj širini (m)',
    lengthLongitude: 'Dužina po geografskoj dužini (m)',
    numberOfControlPoints: 'Broj kontrolnih tačaka',
    numberOfPointsEast: 'Broj kontrolnih tačaka ka istoku',
    numberOfPointsNorth: 'Broj kontrolnih tačaka ka sjeveru',
    offsetEast: 'Pomak ka istoku (m)',
    offsetNorth: 'Pomak ka sjeveru (m)',
    radius: 'Poluprečnik (m)',
    rectangle: 'Pravougaonik',
    samplingPolygon: 'Poligon uzorkovanja',
    shape: 'Oblik',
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
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Prihvaćeno',
      CREATED: 'Na čekanju',
      SELF_REGISTERED: 'Samostalno registrovan',
    },
    acceptedBy: 'Prihvatio',
    dateAccepted: 'Datum prihvatanja',
    createdSurvey: 'Kreirano istraživanje',
    registrationComplete: 'Registracija završena',
    acceptRequest: {
      accept: 'Prihvati',
      acceptRequestAndCreateSurvey: 'Prihvati zahtjev i kreiraj istraživanje',
      confirmAcceptRequestAndCreateSurvey:
        'Prihvatiti zahtjev za pristup za **{{email}}** sa ulogom **{{role}}** i kreirati novo istraživanje **{{surveyName}}**?',
      error: 'Greška pri prihvatanju zahtjeva za pristup: {{error}}',
      requestAcceptedSuccessfully: 'Zahtjev za pristup je uspješno prihvaćen. $t(common.emailSentConfirmation)',
      surveyLabelInitial: '(Po potrebi izmijenite naziv i oznaku istraživanja)',
      surveyName: 'Naziv istraživanja',
      newSurvey: 'Novo istraživanje',
      requestDetails: 'Detalji zahteva',
      template: 'Šablon',
    },
  },
  userView: {
    scale: 'Razmjera',
    rotate: 'Rotiraj',
    dragAndDrop: 'Otpustite sliku iznad ili',
    upload: 'Otpremi',
    remove: 'Ukloniti profilnu sliku?',
    sendNewInvitation: 'Pošalji novu pozivnicu',
    removeFromSurvey: 'Ukloni iz istraživanja',
    confirmRemove: 'Da li ste sigurni da želite da korisniku {{user}} oduzmete pristup istraživanju {{survey}}?',
    removeUserConfirmation: 'Korisnik {{user}} je uklonjen iz istraživanja {{survey}}',
    maxSurveysUserCanCreate: 'Maksimalan broj istraživanja koje korisnik može kreirati',
    preferredUILanguage: {
      label: 'Željeni jezik interfejsa',
      auto: 'Automatski otkriven ({{detectedLanguage}})',
    },
    newPassword: 'Lozinka',
    confirmPassword: 'Potvrdite lozinku',
    manageTwoFactorDevices: {
      label: 'Upravljaj 2FA',
      title: 'Upravljanje uređajima za dvofaktorsku autentifikaciju',
    },
  },
  userPasswordChangeView: {
    changingPasswordForUser: 'Promjena lozinke za korisnika: {{user}}',
    oldPassword: 'Stara lozinka',
    newPassword: 'Nova lozinka',
    confirmPassword: 'Potvrdite novu lozinku',
    changePassword: 'Promijeni lozinku',
    passwordChangedSuccessfully: 'Lozinka je uspješno promijenjena!',
    notAuthorizedToChangePasswordOfAnotherUser: 'Niste ovlašćeni da mijenjate lozinku drugog korisnika',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Pozvati korisnika {{email}} kao administratora sistema?',
    confirmInviteSystemAdmin_few: 'Pozvati korisnike {{email}} kao administratore sistema?',
    confirmInviteSystemAdmin_other: 'Pozvati korisnike {{email}} kao administratore sistema?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `Broj preskočenih adresa: {{skppedEmailsCount}} (već su ranije pozvane u ovo istraživanje): {{skippedEmails}}`,
    invalidEmailsWarning: `E-adresa {{emails}} nije dostupna i možda ne postoji. Zadržana je na listi ispod: ispravite je ili uklonite i pokušajte ponovo da pošaljete pozivnicu.`,
    invalidEmailsWarning_few: `E-adrese {{emails}} nisu dostupne i možda ne postoje. Zadržane su na listi ispod: ispravite ih ili uklonite i pokušajte ponovo da pošaljete pozivnice.`,
    invalidEmailsWarning_other: `E-adrese {{emails}} nisu dostupne i možda ne postoje. Zadržane su na listi ispod: ispravite ih ili uklonite i pokušajte ponovo da pošaljete pozivnice.`,
    groupPermissions: {
      label: 'Dozvole',
      systemAdmin: `
        <li>Puna prava pristupa sistemu</li>`,
      surveyManager: `
        <li>Istraživanja:
          <ul>
            <li>kreiranje</li>
            <li>kloniranje</li>
            <li>uređivanje sopstvenih istraživanja</li>
            <li>brisanje sopstvenih istraživanja</li>
          </ul>
        </li>
        <li>Korisnici:
          <ul>
            <li>pozivanje korisnika u sopstvena istraživanja</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Istraživanja:
          <ul>
            <li>kloniranje</li>
            <li>uređivanje sopstvenih istraživanja</li>
            <li>brisanje sopstvenih istraživanja</li>
          </ul>
        </li>
        <li>Korisnici:
          <ul>
            <li>pozivanje korisnika u sopstvena istraživanja</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Istraživanja:
          <ul>
            <li>uređivanje sopstvenih istraživanja</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Podaci:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
            <li>pristup alatu Mapa</li>
          </ul>
        </li>
        <li>Analiza:
          <ul>
            <li>puna prava pristupa svim alatima</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Podaci:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(userInviteView.groupPermissions.dataEditorData)
        <li>pristup alatima za validaciju podataka</li>
        <li>slanje zapisa u fazu „Analiza“</li>`,
      dataEditor: `
        <li>Podaci:
          <ul>$t(userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>dodavanje novih zapisa (sopstvena istraživanja)</li>
        <li>uređivanje postojećih zapisa (sopstvena istraživanja)</li>
        <li>slanje zapisa u fazu „Čišćenje“</li>`,
      surveyGuest: `
        <li>Podaci:
          <ul>
            <li>pregled zapisa (sopstvena istraživanja), bez njihovog uređivanja</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Poruka (opciono)',
    messageInfo: `Poruka će se pojaviti u e-poruci poslatoj korisniku.
Može biti običan tekst ili Markdown jezik (https://www.markdownguide.org).`,
    sendInvitation: 'Pošalji pozivnicu',
    surveyNotPublishedWarning: `**Upozorenje**: istraživanje nije objavljeno.
      Korisnici se mogu pozvati samo sa ulogama ***$t(auth:authGroups.systemAdmin.label)*** i ***$t(auth:authGroups.surveyAdmin.label)***.
      Ako želite da pozovete korisnike sa drugim ulogama, prvo morate objaviti istraživanje.`,
    typeEmail: 'Unesite e-adresu, zatim pritisnite dugme Dodaj',
  },
  user: {
    mapApiKeys: {
      title: 'API ključevi za mape',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'Ovaj API ključ je važeći',
      keyIsNotCorrect: 'Ovaj API ključ NIJE važeći',
    },
    title: 'Titula',
    titleValues: {
      mr: 'G.',
      ms: 'Gđa',
      preferNotToSay: 'Ne želim da se izjasnim',
    },
  },
  chainView: {
    baseUnit: {
      confirmDelete:
        'Brisanjem osnovne jedinice poništićete sve izbore "promjenljive zasnovane na površini". Nastaviti?',
    },
    downloadSummaryJSON: 'Preuzmi rezime (JSON)',
    mauFile: {
      upload: 'Otpremi MAU.zip',
      download: 'Preuzmi MAU.zip',
      delete: 'Obriši MAU.zip',
      confirmCycleAssociation:
        'Fajl MAU.zip biće povezan sa trenutnim ciklusom ({{cycle}}). Da li želite da nastavite?',
      confirmReplace: 'Fajl MAU.zip je već otpremljen za ovaj lanac obrade. Da li želite da ga zamijenite?',
      confirmDelete: 'Obrisati fajl MAU.zip otpremljen za ovaj lanac obrade?',
      uploadComplete: 'Fajl MAU.zip je uspješno otpremljen',
      deleteComplete: 'Fajl MAU.zip je obrisan',
      invalidFileExtension: 'Molimo izaberite .zip fajl',
    },
    phase1Category: 'Kategorija 1. faze',
    phase1CategoryInfo: 'Izaberite kategoriju koja sadrži uzorke prve faze.',
    phase2JoinEntity: {
      label: 'Entitet za spajanje (2. faza)',
      info: 'Entitet koji se koristi za spajanje osnovne jedinice sa kategorijom 1. faze: sam entitet osnovne jedinice ili jedan od njegovih roditeljskih entiteta.',
    },
    phase2AsSamplingPointData: {
      label: 'Spoji pomoću veze sa podacima o tačkama uzorka',
      info: 'Ključ(evi) entiteta druge faze čitaju se iz tabele podataka o tačkama uzorka, koja je ista tabela koja se koristi za prvu fazu.',
    },
    phase1JoinAttribute: {
      label: 'Atribut za spajanje (1. faza)',
      info: 'Izaberite kolonu tabele $t(chainView.phase1Category) (dodatno svojstvo ili "code") koja se koristi za spajanje sa entitetom za spajanje 2. faze.',
    },
    phase2JoinAttribute: {
      label: 'Atribut za spajanje (2. faza)',
      info: `Izaberite atribut (entiteta 2. faze) za spajanje sa tabelom 1. faze; njegova vrijednost se upoređuje sa prethodnim atributom za spajanje 1. faze.`,
    },
    formLabel: 'Oznaka lanca obrade',
    formName: 'Naziv lanca obrade',
    nameDuplicateNotSaved:
      'Naziv "{{name}}" već koristi drugi lanac obrade, pa nije sačuvan: promijenite ga prije napuštanja uređivača.',
    createChain: {
      dialogTitle: 'Novi lanac obrade',
    },
    basic: 'Osnovno',
    records: 'Zapisi',
    recordsInStepCount: '{{step}}: {{recordsCount}}',
    submitOnlyAnalysisStepDataIntoR: 'Pošalji u RStudio samo podatke iz koraka analize',
    submitOnlySelectedRecordsIntoR: 'Pošalji u RStudio samo izabrane zapise',
    includeEntitiesWithoutData: 'Uključi entitete bez podataka',
    cannotStartRStudio: {
      common: 'Nije moguće pokrenuti RStudio',
      noRecords: '$t(chainView.cannotStartRStudio.common): nema zapisa za slanje',
      surveyNotPublished: '$t(chainView.cannotStartRStudio.common): prvo objavite istraživanje',
    },
    nonResponseBiasCorrection: 'Korekcija pristrasnosti zbog izostanka odgovora',
    nonResponseBiasCorrectionInfo: `Da biste primijenili metod prilagođavanja težina po klasama (Weighting Class Adjustment), dodajte 'design_psu' i 'design_ssu' u tabelu kategorije stratuma kao dodatna numerička svojstva`,
    pValue: 'P-vrijednost',
    resultsBackFromRStudio: 'Rezultati vraćeni iz RStudio-a',
    resultsBackFromRStudioInfo: `Omogućite ovu opciju ako atribute rezultata izračunate u RStudio-u treba ponovo uvesti na Arena server.
Ovo može biti spor proces.`,
    samplingDesign: 'Dizajn uzorkovanja',
    samplingDesignDetails: 'Detalji dizajna uzorkovanja',
    samplingStrategyLabel: 'Strategija uzorkovanja',
    samplingStrategy: {
      simpleRandom: 'Prosto slučajno uzorkovanje',
      systematic: 'Sistematsko uzorkovanje',
      stratifiedRandom: 'Stratifikovano slučajno uzorkovanje',
      stratifiedSystematic: 'Stratifikovano sistematsko uzorkovanje',
      twoPhase: 'Dvofazno uzorkovanje',
    },
    statisticalAnalysis: {
      header: 'Statistička analiza',
      entityToReport: 'Entitet za izvještaj',
      entityWithoutData: 'Entitet {{name}} nema podataka',
      filter: 'Filter (R skripta)',
      reportingMethod: 'Metod izvještavanja',
      reportingMethods: {
        dimensionsCombined: 'Kombinacija dimenzija',
        dimensionsSeparate: 'Dimenzije odvojeno',
      },
      reportingArea: 'Ukupna površina izvještavanja (ha) (opciono)',
      reportingAreaInfo: `Kod stratifikovanog uzorkovanja, navedite površine stratuma u tabeli kategorije atributa stratuma (naziv kolone 'area')`,
    },
    stratumAttribute: 'Atribut stratuma',
    stratumAttributeInfo: 'Izaberite promjenljivu koja se koristi za stratifikaciju uzorka.',
    stratumAttribute2ndPhaseInfo:
      'Izaberite promjenljivu koja se koristi za podstratifikaciju uzorka prve faze prije izvlačenja konačnog, detaljnog poduzorka. Prikazani su samo atributi čiji se naziv pojavljuje i kao kolona kategorije 1. faze.',
    postStratificationAttribute: 'Atribut poststratifikacije',
    areaWeightingMethod: 'Metod ponderisanja po površini',
    clusteringEntity: 'Entitet klastera',
    clusteringEntityInfo:
      'Entitet koji definiše primarne jedinice uzorkovanja. Napomena: koristi se isključivo za klaster analizu u okviru R paketa survey.',
    clusteringOnlyVariances: 'Klasterovanje samo za varijanse',
    errorNoLabel: 'Lanac obrade treba da ima važeću oznaku',
    dateExecuted: 'Datum izvršavanja',
    deleteChain: 'Obriši lanac obrade',
    deleteConfirm: `Obrisati ovaj lanac obrade?

$t(common.cantUndoWarning)`,
    deleteComplete: 'Lanac obrade je obrisan',
    cloneFromAnotherSurvey: 'Kloniraj iz drugog istraživanja',
    cloneFromAnotherSurveyDialog: {
      title: 'Kloniraj lanac obrade iz drugog istraživanja',
      sourceSurvey: 'Izvorno istraživanje',
      sourceChain: 'Izvorni lanac obrade',
      entityCheck: 'Kompatibilnost entiteta',
      entityMissing: 'nedostaje u ciljnom istraživanju',
      skipMissingEntities: 'Preskoči atribute analize za entitete koji nedostaju u ciljnom istraživanju',
      noAnalysisAttributes: 'Ovaj lanac obrade nema atribute analize',
      cloneComplete: 'Lanac obrade je uspješno kloniran',
      missingEntities: 'Kloniranje nije moguće: sljedeći entiteti ne postoje u ciljnom istraživanju: {{entities}}',
    },
    cannotSelectNodeDefNotBelongingToCycles: `Definicija čvora "{{label}}" ne može se izabrati jer ne pripada svim ciklusima lanca obrade`,
    cannotSelectCycle: 'Ovaj ciklus se ne može izabrati jer neke definicije čvorova ne pripadaju ovom ciklusu',
    copyRStudioCode: `#### Upravo ćete otvoriti RStudio Server ####

##### Kliknite na dugme OK i ove komande će biti kopirane u vaš međuspremnik. #####

###### RStudio Server će se otvoriti; kada RStudio konzola postane aktivna, nalijepite i pokrenite sljedeće redove da biste uvezli kod lanca obrade: ######

{{rStudioCode}}
`,
    copyRStudioCodeLocal: `#### Lanac obrade u RStudio ####

###### Kliknite na dugme OK i ove komande će biti kopirane u vaš međuspremnik. ######

###### Pokrenite RStudio na svom računaru (treba da imate instaliran paket 'rstudioapi'). ######

###### Kada RStudio konzola postane aktivna, nalijepite i pokrenite sljedeće redove da biste uvezli kod lanca obrade: ######


{{rStudioCode}}

`,
    entities: {
      new: 'Virtuelni entitet',
    },
    reportingDataCategory: 'Naziv tabele kategorije',
    reportingDataAttribute: 'Atribut za {{level}}',
    reportingDataTableAndJoinsWithAttributes: 'Tabela podataka za izvještavanje i spajanja sa atributima',
    showSamplingAttributes: 'Prikaži atribute uzorkovanja',
  },
  instancesView: {
    title: '$t(appModules.instances)',
    terminate: 'Zaustavi',
    noSessionRunning: 'Nema pokrenutih RStudio sesija.',
    noSessionRunningHint: 'Pokrenite je iz lanca obrade, pomoću dugmeta RStudio.',
  },
  chain: {
    quantitative: 'Kvantitativni',
    categorical: 'Kategorijski',
    addQuantitative: 'Dodaj kvantitativni atribut',
    addCategorical: 'Dodaj kategorijski atribut',
    emptyNodeDefs: '$t(validationErrors:analysis.analysisNodeDefsRequired)',
    entityExcludedInRStudioScripts: 'entitet i sve povezane promjenljive rezultata biće isključeni iz RStudio skripti',
    entityWithoutData: 'Entitet {{name}} nema podataka; $t(chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      'Entitet {{name}} nije dostupan u izabranom ciklusu; $t(chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Nevažeći ili istekao token',
    },
  },
  itemsTable: {
    unused: 'Nekorišćeno',
    noItemsAdded: 'Nema dodatih stavki',
    selectedItemsCount: '{{count}} stavka izabrana',
    selectedItemsCount_few: '{{count}} stavke izabrane',
    selectedItemsCount_other: '{{count}} stavki izabrano',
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
  helpView: {
    about: {
      text: `
O aplikaciji
========

$t(common.appNameFull)
--------

 * Razvio: $t(links.openforis)
 * Verzija: {{version}}
 * Veb-sajt: $t(links.openforisArenaWebsite)
 * Video uputstva za Arena na FAO elearning Academy: $t(links.arenaVideoTutorialsInFaoElearningAcademy)
 * Video uputstva za Arena na YouTube-u: $t(links.arenaVideoTutorialsInYouTube)
 * Forum za podršku: $t(links.supportForum)
 * Arena na GitHub-u: $t(links.arenaInGitHub)
 * Arena R skripte na GitHub-u: $t(links.arenaRScriptsInGitHub)
`,
    },
    changelog: {
      title: '$t(appModules.changelog)',
    },
  },

  // ====== Survey views
  languagesEditor: {
    languages: 'Jezik(ci)',
  },
  importTemplate: {
    download: 'Preuzmi',
    fileFormat: 'Format datoteke',
    fileFormatInfo: 'Format tabele šablona: CSV (tekstualna datoteka, vrednosti odvojene zarezima) ili Excel (.xlsx).',
    fileFormats: {
      csv: 'CSV',
      xlsx: 'Excel',
    },
    templateType: 'Šablon',
    withImages: 'Uključi slike',
    withImagesInfo:
      'Preuzima ZIP datoteku sa tabelom i folderom slika: tabela dobija kolone slika (naziv datoteke, tip slike, opis i autor), sa primerima slika.',
  },
  taxonomy: {
    header: 'Taksonomija',
    createTaxonomy: {
      dialogTitle: 'Nova taksonomija',
    },
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'taksonomija'})`,
    confirmDelete: 'Obrisati taksonomiju {{taxonomyName}}?\n$t(common.cantUndoWarning)',
    cloneFromAnotherSurvey: {
      title: 'Kloniraj taksonomiju iz drugog istraživanja',
      sourceSurvey: 'Izvorno istraživanje',
      sourceTaxonomy: 'Izvorna taksonomija',
      loadingSurveys: 'Učitavanje istraživanja...',
      noSurveysAvailable: 'Nema dostupnih istraživanja',
      selectSurveyFirst: 'Prvo izaberite istraživanje',
      loadingTaxonomies: 'Učitavanje taksonomija...',
      noTaxonomiesAvailable: 'U izabranom istraživanju nema dostupnih taksonomija',
    },
    edit: {
      nameDuplicateNotSaved:
        'Naziv "{{name}}" već koristi druga taksonomija, pa nije sačuvan: promenite ga pre izlaska iz uređivača.',
      taxonomyListName: 'Naziv liste taksonomije',
      taxaNotImported: 'Taksoni nisu uvezeni',
      family: 'Porodica',
      genus: 'Rod',
      scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
      synonym: 'Sinonim / latinski',
      importMissingPublishedTaxa:
        'Objavljenih taksona koji nisu pronađeni u uvezenom fajlu, ostavljenih nepromijenjenih poslije uvezenih: {{count}}. Šifre: {{codes}}',
      importMissingPublishedTaxaTruncated: '$t(taxonomy.edit.importMissingPublishedTaxa) (+{{extra}} još)',
      addTaxon: 'Dodaj takson',
      deleteTaxonConfirm: 'Obrisati takson {{code}} - {{scientificName}}?\n$t(common.cantUndoWarning)',
      filterTaxa: 'Filter',
      filterTaxaInfo:
        'Prikazuje samo taksone čiji kod, familija, rod, naučni ili narodni naziv sadrži uneti tekst (bez razlikovanja velikih i malih slova). Dok su taksoni filtrirani ne mogu se pomerati gore ili dole: koristite Poziciju u obrascu taksona.',
      noTaxaMatchingFilter: 'Nema taksona koji odgovaraju filteru',
      importTemplate: {
        templateTypeInfo:
          'Specifičan: kolone ove taksonomije (njeni jezici narodnih naziva i dodatna svojstva). Generički: primeri kolona (sinonim, neki jezici narodnih naziva i dodatna svojstva) za prilagođavanje bilo kojoj taksonomiji.',
        templateTypes: {
          generic: 'Generički',
          specific: 'Specifičan za ovu taksonomiju',
        },
      },
      sortTaxa: 'Sortiraj',
      sortTaxaBy: {
        code: 'Po šifri',
        scientificName: 'Po naučnom nazivu',
      },
      sortTaxaConfirm: {
        code: 'Sortirati sve taksone po šifri? Unapred definisani taksoni (Nepoznat, Nije na listi) ostaju na kraju.',
        scientificName:
          'Sortirati sve taksone po naučnom nazivu? Unapred definisani taksoni (Nepoznat, Nije na listi) ostaju na kraju.',
      },
      vernacularLanguages: {
        confirmDeleteWithNames:
          'Ukloniti jezik {{language}}? Biće obrisano {{count}} narodnih naziva na ovom jeziku.\n$t(common.cantUndoWarning)',
        confirmDelete: 'Ukloniti jezik {{language}}?',
        empty: 'Nema jezika',
        info: 'Jezici narodnih naziva taksona. Jezik koji koriste objavljeni narodni nazivi ne može da se ukloni; neobjavljeni nazivi se brišu zajedno sa njim.',
        title: 'Jezici narodnih naziva',
      },
      taxonEditor: {
        addVernacularName: 'Dodaj naziv',
        deleteVernacularName: 'Obriši naziv',
        vernacularNamePublished: 'Objavljeni naziv: može da se preimenuje, ali ne i da se obriše',
        codePublished: 'Šifra objavljenog taksona ne može da se menja',
        position: 'Pozicija',
        title: 'Takson',
        titleNew: 'Novi takson',
        vernacularNames: 'Narodni nazivi',
      },
    },
    taxaCount: 'Broj taksona',
    vernacularNameLabel: 'Oznaka narodnog naziva',
  },
  categoryList: {
    batchImport: 'Grupni uvoz kategorija (iz ZIP-a)',
    batchImportCompleteSuccessfully: `Uspješno uvezeno kategorija: {{importedCategories}}
Novih: {{insertedCategories}}
Ažuriranih: {{updatedCategories}}`,
    cloneFromAnotherSurvey: {
      title: 'Kloniraj kategoriju iz drugog istraživanja',
      sourceSurvey: 'Izvorno istraživanje',
      sourceCategory: 'Izvorna kategorija',
      loadingSurveys: 'Učitavanje istraživanja...',
      noSurveysAvailable: 'Nema dostupnih istraživanja',
      selectSurveyFirst: 'Prvo izaberite istraživanje',
      loadingCategories: 'Učitavanje kategorija...',
      noCategoriesAvailable: 'U izabranom istraživanju nema dostupnih kategorija',
    },
    itemsCount: 'Broj stavki',
    structure: 'Struktura',
    types: {
      flat: 'Ravna',
      hierarchical: 'Hijerarhijska',
      reportingData: 'Podaci za izvještavanje',
      geoPackage: 'GeoPackage',
      samplingPointData: 'Podaci o tačkama uzorka',
    },
  },
  itemImages: {
    title: 'Slike',
    add: 'Dodaj sliku',
    addHint: 'Kliknite, prevucite ili nalepite sliku (JPEG, PNG ili WebP). Pre otpremanja se automatski smanjuje.',
    caption: 'Opis',
    credit: 'Autor',
    creditPlaceholder: 'Fotograf, licenca...',
    delete: 'Obriši sliku',
    deleteConfirm: 'Obrisati ovu sliku?',
    download: 'Preuzmi sliku',
    enlarge: 'Kliknite za uvećanje',
    errors: {
      formatNotSupported:
        'Format nije podržan: koristite JPEG, PNG ili WebP (HEIC fotografije prvo treba konvertovati)',
      maxCountReached: 'Dostignut je maksimalan broj slika ({{maxCount}})',
      originalTooBig: 'Datoteka je prevelika ({{size}}): maksimum je {{maxSize}}',
      readError: 'Slika nije mogla da se pročita',
    },
    maxCount: 'Maks. slika po stavci',
    pictureType: 'Vrsta slike',
    pictureTypes: {
      wholePlant: 'Celo drvo / biljka',
      leaf: 'List',
      bark: 'Kora',
      flower: 'Cvet',
      fruit: 'Plod',
      seed: 'Seme',
      general: 'Opšte',
      detail: 'Detalj',
      other: 'Ostalo',
    },
    quality: 'Kvalitet slike',
    qualities: {
      standard: 'Standardni (1280 px, ~200 KB)',
      compact: 'Kompaktni (800 px, ~80 KB)',
    },
    settingsTitle: 'Slike stavki',
    uploading: 'Otpremanje slike...',
    viewerTitle: 'Slike: {{item}}',
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        'Specifičan: kolone ove kategorije (njeni nivoi, jezici istraživanja i dodatna svojstva). Generički: primeri kolona (tri nivoa i neka dodatna svojstva) za prilagođavanje bilo kojoj kategoriji. Podaci tačaka uzorkovanja: primeri kolona podataka tačaka uzorkovanja (tri nivoa i koordinate lokacije), bez slika.',
      templateTypes: {
        generic: 'Generički',
        samplingPointData: 'Podaci tačaka uzorkovanja',
        specific: 'Specifičan za ovu kategoriju',
      },
    },
    header: 'Kategorija',
    nameDuplicateNotSaved:
      'Naziv "{{name}}" već koristi druga kategorija, pa nije sačuvan: promenite ga pre izlaska iz uređivača.',
    addLevel: 'Dodaj nivo',
    categoryName: 'Naziv kategorije',
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'kategorija'})`,
    cantBeDeletedLevel: `$t(common.cantBeDeletedUsedItem, {'item': 'nivo kategorije'})`,
    confirmDelete: 'Obrisati kategoriju {{categoryName}}?\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'Kategorija je **prazna** i biće obrisana. Nastaviti?',
    confirmDeleteLevel: `Obrisati nivo kategorije '{{levelName}}' sa svim stavkama?\n$t(common.cantUndoWarning)`,
    confirmDeleteItem: `Obrisati stavku?

$t(common.cantUndoWarning)`,
    confirmDeleteItemWithChildren: `Obrisati stavku sa svim podređenim stavkama?

$t(common.cantUndoWarning)`,
    convertToReportingDataCategory: {
      buttonLabel: 'Pretvori u podatke za izvještavanje',
      confirmMessage: `Pretvoriti ovu kategoriju u kategoriju podataka za izvještavanje?

Nivoi će biti preimenovani u level_1, level_2... level_N, a stavkama će biti dodato dodatno svojstvo 'area'.`,
    },
    convertToSimpleCategory: {
      confirmMessage: `Pretvoriti ovu kategoriju podataka za izvještavanje u jednostavnu kategoriju?`,
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: 'Pretvori u podatke o tačkama uzorka',
      confirmMessage: `Pretvoriti ovu kategoriju u kategoriju podataka o tačkama uzorka?

Kategorija će biti preimenovana u '${samplingPointDataCategoryName}', a stavkama će biti dodato dodatno svojstvo '${locationItemExtraDefName}'.`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'Pretvori u GeoPackage kategoriju',
      confirmMessage: `Pretvoriti ovu kategoriju u GeoPackage kategoriju?

Stavkama će biti dodato dodatno svojstvo '${locationItemExtraDefName}'.`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: 'Pretvori u jednostavnu kategoriju',
      confirmMessage: `Pretvoriti ovu GeoPackage kategoriju u jednostavnu kategoriju?

Dodatno svojstvo '${locationItemExtraDefName}' biće otključano, pa se može preimenovati, mijenjati mu se tip ili obrisati kao i svako drugo dodatno svojstvo. Njegovi podaci ostaju nepromijenjeni.`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: 'Pretvori u jednostavnu kategoriju',
      confirmMessage: `Pretvoriti ovu kategoriju podataka o tačkama uzorka u jednostavnu kategoriju?

Naziv kategorije biće obrisan (moraćete da joj date novi naziv), a dodatno svojstvo '${locationItemExtraDefName}' biće otključano, pa se može preimenovati, mijenjati mu se tip ili obrisati kao i svako drugo dodatno svojstvo. Njegovi podaci ostaju nepromijenjeni.`,
    },
    geoPackageCategory: 'Ova kategorija ima geo mogućnosti',
    geoPackageCategoryInfo: `Ova kategorija ima dodatno svojstvo '${locationItemExtraDefName}', koje omogućava njen izvoz kao GeoPackage fajla.`,
    samplingPointDataCategoryType: 'Ovo je kategorija podataka o tačkama uzorka',
    samplingPointDataCategoryTypeInfo: `Ovo je unaprijed definisana kategorija za podatke o tačkama uzorka. Ima dodatno svojstvo '${locationItemExtraDefName}', koje omogućava njen izvoz kao GeoPackage fajla.`,
    samplingPointDataCategoryLocationMissing: `Nedostaje dodatno svojstvo '${locationItemExtraDefName}'`,
    createCategory: {
      dialogTitle: 'Nova kategorija',
      menuLabel: 'Dodaj kategoriju',
      simple: 'Jednostavna kategorija',
      otherTypes: 'Ostali tipovi kategorija',
    },
    createSamplingPointDataCategory: {
      buttonLabel: 'Kategorija podataka o tačkama uzorka',
      description: 'Unaprijed definisana kategorija za podatke o tačkama uzorka, sa poljem lokacije za svaku stavku.',
      message: `Kreirati novu kategoriju podataka o tačkama uzorka?

Stavkama će biti dodato dodatno svojstvo '${locationItemExtraDefName}'.`,
    },
    createGeoPackageCategory: {
      buttonLabel: 'Kategorija sa geo mogućnostima',
      description: 'Dodaje stavkama polje lokacije, tako da se kategorija može izvesti kao GeoPackage fajl.',
      message: `Kreirati novu kategoriju sa geo mogućnostima?

Stavkama će biti dodato dodatno svojstvo '${locationItemExtraDefName}'.`,
    },
    deleteItem: 'Obriši stavku',
    level: {
      title: 'Nivo {{levelPosition}}',
      noItemsDefined: 'Nema definisanih stavki',
      selectItemFromPreviousLevel: 'Izaberite stavku iz prethodnog nivoa',
    },

    importSummary: {
      columnTypeImage: 'Slika {{index}}',
      imagesInfo:
        'U ZIP datoteci pronađeno je {{count}} datoteka slika: slike stavki biće zamenjene slikama iz datoteke (stavke sa praznim kolonama slika neće imati slike).',
      imagesInfoNoColumns: 'ZIP datoteka nema kolone slika: slike stavki biće zadržane.',
      columns: 'Kolona',
      columnTypeSummary: 'Nivo {{level}} $t(categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: 'Opis ({{language}})',
      columnTypeLabel: 'Oznaka ({{language}})',
      columnType: {
        code: 'šifra',
        description: 'opis',
        label: 'oznaka',
        extra: '$t(extraProp.label)',
      },
      dataType: 'Tip podataka',
      title: 'Rezime uvoza kategorije',
    },
    reportingData: 'Podaci za izvještavanje',
    exportToGeoPackage: 'Izvezi u GeoPackage',
    exportToGeoPackageSkippedItems: 'Preskočeno je stavki bez važeće lokacije: {{count}}.',
    generateSamplingPointDataWhisp: {
      buttonLabel: 'Generiši Whisp analizu',
      confirmMessage: `Generisati Whisp analizu za sve tačke uzorka?

- svaka tačka uzorka sa lokacijom biće poslata servisu Open Foris Whisp na analizu
- rezultati će biti objedinjeni sa podacima o tačkama uzorka i sačuvani u kategoriji '${samplingPointDataWhispCategoryName}'
- ako kategorija '${samplingPointDataWhispCategoryName}' već postoji, njen sadržaj biće zamijenjen
- analiza se izvršava u pozadini i može trajati nekoliko minuta, u zavisnosti od broja tačaka uzorka`,
    },
  },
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
  aiExpression: {
    title: 'Generiši izraz iz opisa',
    hint: 'Opišite običnim jezikom šta izraz treba da radi. AI će ga prevesti u Arena sintaksu. Pritisnite Ctrl+Enter za generisanje.',
    placeholder: 'npr. visina stabla mora biti veća od 0 i manja od 200',

    generate: 'Generiši',
    generating: 'Generisanje…',
    use: 'Koristi ovaj izraz',
    useAnyway: 'Ipak koristi',
    tryAgain: 'Pokušajte s drugačijim opisom',
    parseError:
      'Generisani izraz nije ispravno raščlanjen: {{message}}. I dalje ga možete primijeniti i ručno urediti, ili pokušajte da preformulišete opis.',

    explain: {
      title: 'Objasni ovaj izraz',
      thinking: 'Traži se od AI-ja da objasni ovaj izraz…',
      error: 'Preuzimanje objašnjenja nije uspjelo: {{message}}',
      timeout: 'AI je predugo odgovarao. Molimo pokušajte ponovo.',
    },
  },

  aiBatch: {
    translateTitle: 'AI: Prevedi oznake',
    dataDictionaryTitle: 'AI: Opisi polja',
    preparing: 'Priprema…',
    progress: 'Završeno AI zahtjeva: {{done}} od {{total}}',
    stop: 'Zaustavi',
    stopping: 'Zaustavljanje…',
    confirmStop: 'Zaustaviti AI obradu? Dosadašnji rezultati se čuvaju.',
    keepRunning: 'Nastavi',
    stoppedCancelled: 'Zaustavljeno nakon {{done}} od {{total}} AI zahtjeva. Dosadašnji rezultati se čuvaju.',
    stoppedError: 'Zaustavljeno nakon {{done}} od {{total}} AI zahtjeva ({{message}}). Dosadašnji rezultati se čuvaju.',
  },

  aiTranslation: {
    translateButton_one: 'Prevedi na {{count}} drugi jezik',
    translateButton_few: 'Prevedi na {{count}} druga jezika',
    translateButton_other: 'Prevedi na {{count}} drugih jezika',
    translateButton: 'Prevedi na druge jezike',

    success_one: 'Prevedeno na {{count}} jezik. Pregledajte i sačuvajte.',
    success_few: 'Prevedeno na {{count}} jezika. Pregledajte i sačuvajte.',
    success_other: 'Prevedeno na {{count}} jezika. Pregledajte i sačuvajte.',
    success: 'Prevedeno. Pregledajte i sačuvajte.',

    failed: 'Prevođenje nije uspjelo: {{message}}',
    sourceChanged: 'Tekst je promijenjen dok se prevodio, pa prevod nije primijenjen.',
  },
  aiActivityLog: {
    title: 'Rezime dnevnika aktivnosti',
    summarizeButton: 'Sažmi',
    thinking: 'Objedinjavanje događaja i slanje AI-ju zahtjeva za sažetak…',
    error: 'Preuzimanje sažetka nije uspjelo: {{message}}',
  },

  aiEngine: {
    unavailableTitle: 'Nije dostupno',
    unavailable: {
      policyForbids: 'AI politika istraživanja ne dozvoljava ovog provajdera za ove podatke.',
      notAvailable: 'Izabrani AI provajder trenutno nije dostupan.',
      missingOnThisBrowser: 'Vaš podrazumijevani provajder je na drugom računaru.',
      notSetUp: 'Nijedan AI provajder nije podešen. Dodajte ga u AI podešavanjima.',
      invalidAddress:
        'Adresa vašeg lokalnog AI servera nije važeća (bez korisničkog imena, lozinke, ? ili #). Ispravite je u AI podešavanjima.',
    },
    localAddressInvalid: 'Adresa ne može sadržati korisničko ime, lozinku, ? ili #.',
    action: {
      retry: 'Pokušaj ponovo',
      changePolicy: 'Promijeni AI politiku istraživanja',
      openSettings: 'Otvori AI podešavanja',
    },
    consent: {
      title: 'Koristiti vaš lokalni AI server?',
      destination: 'Zahtjevi za ovo istraživanje će se slati na {{baseUrl}} ({{location}}).',
      destinationNoSurvey: 'Zahtjevi će se slati na {{baseUrl}} ({{location}}).',
      model: 'Model: {{modelId}}',
      continue: 'Nastavi',
      chooseOther: 'Izaberi drugog provajdera',
      sends: 'Poslaće se: {{what}}.',
      revokeHint: 'Dozvolili ste Areni da šalje zahtjeve ovom serveru.',
      revoke: 'Opozovi dozvolu',
      revoked: 'Dozvola je opozvana. Arena će ponovo pitati prije sljedećeg zahtjeva.',
    },
  },

  aiAnalysis: {
    area: 'Analiza',
    empty:
      'Pitajte o podacima istraživanja: na primjer, "Prosječna visina stabala po parceli". Predlažem upite koje možete otvoriti u Istraživaču podataka.',
    mapLayerCard: {
      title: 'Sloj mape {{label}}',
      titleLocation: 'Lokacija na mapi',
      search: 'Pretraži: {{text}}',
      showOnMap: 'Prikaži na mapi',
      missing: 'Ovaj sloj više nije dostupan.',
      noPermission: 'Ne možete otvoriti mapu ovog istraživanja.',
    },
    queryCard: {
      title: 'Upit {{queryId}}',
      columns: 'Kolone',
      filter: 'Filter',
      openInExplorer: 'Otvori u Istraživaču podataka',
      showAsChart: 'Prikaži kao grafikon',
      missing: 'Ovaj upit više nije dostupan.',
    },
    recordDataNotice: {
      message: 'Ovaj razgovor sadrži podatke zapisa. Nastavite sa lokalnim AI serverom ili započnite novi razgovor.',
      newConversation: 'Novi razgovor',
    },
  },

  aiCleaning: {
    area: 'Čišćenje',
    empty:
      'Pitajte me o greškama validacije ili sumnjivim vrijednostima. Predlažem izmjene zapisa; vi ih pregledate i primjenjujete.',
    rowAction: {
      askAssistant: 'Pitaj asistenta',
      question: 'Zašto ova vrijednost nije važeća i kako da je ispravim?',
      busy: 'Asistent još odgovara. Sačekaj da završi ili ga prvo zaustavi.',
    },
    card: {
      empty: '(prazno)',
      newErrors: 'Nove greške u ovom zapisu: {{count}}',
      applySelected: 'Primijeni izabrano ({{count}})',
      retryFailed: 'Ponovi neuspjele ({{count}})',
      applying: 'Primjena… {{done}} od {{total}}',
      counts: 'Primijenjeno: {{applied}} · Konflikti: {{conflict}} · Neuspjelo: {{failed}}',
    },
    badge: {
      fixes: 'Ispravlja grešku',
      stillInvalid: 'I dalje nevažeće',
      noErrors: 'Bez grešaka',
    },
    result: {
      applied: 'Primijenjeno',
      conflict: 'Nije primijenjeno: vrijednost je promijenjena nakon prijedloga',
      failed: 'Neuspjelo: {{message}}',
      skipped: 'Preskočeno',
    },
  },
  aiAssistant: {
    open: 'AI asistent',
    title: 'AI asistent',
    close: 'Zatvori',
    resize: 'Promeni veličinu panela',
    providerChip: {
      answerWith: 'Odgovori pomoću',
      makeDefault: 'Postavi kao moj podrazumijevani',
      manage: 'Upravljaj provajderima…',
      none: 'Nema provajdera · Dodajte ga',
      missing: 'Podrazumijevani provajder nije na ovom računaru',
      removedNotice: 'Provajder ovog razgovora je uklonjen. Koristi se vaš podrazumijevani.',
      chooseAnother: 'Izaberi drugog provajdera',
      defaultFailed: 'Podrazumijevani provajder nije mogao biti promijenjen: {{message}}',
      title: 'AI provajder ovog razgovora: {{name}}',
      isDefault: 'podrazumijevani',
    },
    tabs: {
      design: 'Dizajn',
      help: 'Pomoć',
    },
    unavailable: {
      noSurvey: 'Otvorite istraživanje da biste koristili ovu oblast.',
      policy: 'AI politika istraživanja ne dozvoljava konfigurisanog AI provajdera.',
    },
    off: {
      message: 'Sve funkcije asistenta su isključene u vašim AI podešavanjima.',
      hint: 'Uključite funkcije koje želite da koristite u odeljku AI funkcije vašeg profila.',
      openSettings: 'Otvori AI podešavanja',
      loadFailed: 'Vaša AI podešavanja nisu mogla da se učitaju. Pokušajte ponovo kasnije.',
    },
    menu: {
      label: 'Meni asistenta',
      newConversation: 'Novi razgovor',
      aiSettings: 'AI podešavanja…',
      deleteAll: 'Obriši sve razgovore…',
    },
    historyTitle: 'Razgovori',
    newConversationTitle: 'Novi razgovor',
    noSuggestions: 'Nema prijedloga.',
    historyEmpty: 'Nema sačuvanih razgovora.',
    historyKept:
      'Najnoviji razgovori svakog istraživanja (najviše {{count}}) čuvaju se u ovom pregledaču dok ih ne obrišete.',
    back: 'Nazad',
    deleteAllConfirm:
      'Obrisati sve vaše razgovore sa AI asistentom, u svim istraživanjima i svim oblastima? Ovo se ne može poništiti.',
    start: {
      suggestions: 'Prijedlozi',
      recent: 'Nedavni razgovori',
      seeAll_one: 'Prikaži {{count}} razgovor',
      seeAll_few: 'Prikaži sva {{count}} razgovora',
      seeAll_other: 'Prikaži svih {{count}} razgovora',
      seeAllSuggestions_one: 'Prikaži {{count}} prijedlog',
      seeAllSuggestions_few: 'Prikaži sva {{count}} prijedloga',
      seeAllSuggestions_other: 'Prikaži svih {{count}} prijedloga',
    },
    searchConversations: 'Pretraži razgovore',
    historyNoMatch: 'Nijedan razgovor ne odgovara pretrazi.',
    deleteConversation: 'Obriši razgovor',
    deleteConversationConfirm: 'Obrisati ovaj razgovor? Ovo se ne može poništiti.',
    discardConfirm: 'Odbaciti ove predložene izmjene? Neće biti primijenjene.',
    deleteConversationFailed: 'Razgovor nije mogao biti obrisan.',
    deleteAllFailed: 'Razgovori nisu mogli biti obrisani.',
    day: {
      today: 'Danas',
      yesterday: 'Juče',
      earlier: 'Ranije',
    },
    sentData: {
      ariaLabel: 'Poslati podaci: {{label}}',
      questions: {
        label: 'Samo pitanja',
        tooltip: 'Šalju se samo vaša pitanja, sa odlomcima iz uputstva za Arenu. Bez sadržaja istraživanja.',
      },
      schema: {
        label: 'Dizajn istraživanja',
        tooltip: 'Šalje se dizajn istraživanja: entiteti, atributi, kategorije i oznake. Bez podataka zapisa.',
      },
      data: {
        label: 'Podaci zapisa',
        tooltip: 'Šalju se podaci zapisa, zajedno sa dizajnom istraživanja.',
      },
    },
    emptyDesign:
      'Zatražite da dodam atribute ili da napišem oznake ili izraze. Ja predlažem izmjene; vi ih primjenjujete.',
    emptyHelp: 'Pitajte me bilo šta o Open Foris Arena. Odgovaram na osnovu korisničkog uputstva.',
    placeholder: 'Unesite poruku…',
    send: 'Pošalji',
    stop: 'Zaustavi',
    retry: 'Pokušaj ponovo',
    stopped: 'Zaustavljeno.',
    thinking: 'Razmišljanje',
    thinkingActive: 'Razmišljam…',
    inMemoryOnly: 'Ovaj pregledač ne može da čuva razgovore: gube se kada ponovo učitate stranicu.',
    context: {
      label: 'Kontekst koji koristi ovaj razgovor',
      tokens: 'Tokena: {{used}}',
      tokensOfWindow: 'Tokena: {{used}} / {{window}}',
      assumed: '(pretpostavljeno)',
      nearLimit: 'Blizu ograničenja.',
      trimmed: 'Starije poruke se više ne šalju modelu.',
    },
    missingTextsBatch: {
      start_one:
        'Na jeziku {{lang}} nedostaje {{count}} tekst. Prevodim ga: pregledaćete prevod pre nego što se išta sačuva.',
      start_few:
        'Na jeziku {{lang}} nedostaju {{count}} teksta. Prevodim ih u grupama od {{size}}: to može potrajati nekoliko minuta. Pregledaćete prevode pre nego što se išta sačuva.',
      start_other:
        'Na jeziku {{lang}} nedostaje {{count}} tekstova. Prevodim ih u grupama od {{size}}: to može potrajati nekoliko minuta. Pregledaćete prevode pre nego što se išta sačuva.',
      summary: 'Prevodi tekstova koji nedostaju na jeziku {{lang}}',
      done_one: 'Preveden {{count}} tekst: pregledajte ga na kartici, pa ga primenite.',
      done_few: 'Prevedena {{count}} teksta: pregledajte ih na kartici, pa ih primenite.',
      done_other: 'Prevedeno {{count}} tekstova: pregledajte ih na kartici, pa ih primenite.',
      failed_one: '{{count}} tekst nije mogao da se prevede.',
      failed_few: '{{count}} teksta nisu mogla da se prevedu.',
      failed_other: '{{count}} tekstova nije moglo da se prevede.',
      nothing: 'Nema teksta za prevođenje: tekstovi koji nedostaju nisu popunjeni ni na jednom drugom jeziku.',
      categoryStart_one:
        'Na jeziku {{lang}} nedostaje {{count}} oznaka kategorije. Prevodim je: pregledaćete prevod pre nego što se išta sačuva.',
      categoryStart_few:
        'Na jeziku {{lang}} nedostaju {{count}} oznake kategorija. Prevodim ih u grupama od {{size}}: to može potrajati nekoliko minuta. Pregledaćete prevode pre nego što se išta sačuva.',
      categoryStart_other:
        'Na jeziku {{lang}} nedostaje {{count}} oznaka kategorija. Prevodim ih u grupama od {{size}}: to može potrajati nekoliko minuta. Pregledaćete prevode pre nego što se išta sačuva.',
      categorySummary: 'Prevodi oznaka kategorija koje nedostaju na jeziku {{lang}}',
      progressTitle_one: 'Prevodi se {{count}} tekst na jezik {{lang}}',
      progressTitle_few: 'Prevode se {{count}} teksta na jezik {{lang}}',
      progressTitle_other: 'Prevodi se {{count}} tekstova na jezik {{lang}}',
      categoryProgressTitle_one: 'Prevodi se {{count}} oznaka kategorije na jezik {{lang}}',
      categoryProgressTitle_few: 'Prevode se {{count}} oznake kategorija na jezik {{lang}}',
      categoryProgressTitle_other: 'Prevodi se {{count}} oznaka kategorija na jezik {{lang}}',
      minutesLeft: 'još oko {{minutes}} min',
      lessThanMinuteLeft: 'još manje od minuta',
      descriptionsStart_one:
        '{{count}} stavka nema opis. Pišem ga na jezicima: {{lang}}. Pregledaćete ga pre nego što se išta sačuva.',
      descriptionsStart_few:
        '{{count}} stavke nemaju opis. Pišem ih u grupama na jezicima: {{lang}}. To može potrajati nekoliko minuta. Pregledaćete opise pre nego što se išta sačuva.',
      descriptionsStart_other:
        '{{count}} stavki nema opis. Pišem ih u grupama na jezicima: {{lang}}. To može potrajati nekoliko minuta. Pregledaćete opise pre nego što se išta sačuva.',
      descriptionsDone_one: 'Napisan je {{count}} opis: pregledajte ga na kartici, pa ga primenite.',
      descriptionsDone_few: 'Napisana su {{count}} opisa: pregledajte ih na kartici, pa ih primenite.',
      descriptionsDone_other: 'Napisano je {{count}} opisa: pregledajte ih na kartici, pa ih primenite.',
      descriptionsFailed_one: '{{count}} opis nije mogao da se napiše.',
      descriptionsFailed_few: '{{count}} opisa nisu mogla da se napišu.',
      descriptionsFailed_other: '{{count}} opisa nije moglo da se napiše.',
      descriptionsProgressTitle_one: 'Piše se opis {{count}} stavke',
      descriptionsProgressTitle_few: 'Pišu se opisi {{count}} stavke',
      descriptionsProgressTitle_other: 'Pišu se opisi {{count}} stavki',
      descriptionsSummary: 'Opisi stavki bez opisa',
      descriptionsNothing: 'Nema stavki za opis: sve imaju opis.',
    },
    tools: {
      survey_getOverview: 'Pročitana struktura istraživanja',
      nodeDef_get: 'Potraženo: {{name}}',
      nodeDef_search: 'Pretraženo: "{{text}}"',
      survey_getValidation: 'Provjerene greške dizajna',
      view_getCurrent: 'Provjeren trenutni prikaz',
      conversation_setTitle: 'Razgovoru je dat naziv',
      expression_check: 'Provjeren izraz',
      nodeDef_proposeCreate: 'Pripremljene nove stavke',
      nodeDef_proposeUpdate: 'Pripremljene izmjene svojstava',
      labels_proposeSet: 'Pripremljene oznake',
      missingTexts_translate: 'Prevedeni tekstovi koji nedostaju na jeziku {{name}}',
      missingTexts_translateRunning: 'Prevode se tekstovi koji nedostaju na jeziku {{name}}',
      categoryItemLabels_translate: 'Prevedene oznake kategorija koje nedostaju na jeziku {{name}}',
      categoryItemLabels_translateRunning: 'Prevode se oznake kategorija koje nedostaju na jeziku {{name}}',
      descriptions_write: 'Napisani opisi koji nedostaju ({{name}})',
      descriptions_writeRunning: 'Pišu se opisi koji nedostaju ({{name}})',
      expressions_proposeSet: 'Pripremljeni izrazi',
      survey_listMissingTexts: 'Izlistani tekstovi koji nedostaju',
      categories_list: 'Izlistane kategorije',
      taxonomies_list: 'Izlistane taksonomije',
      docs_search: 'Pretraženo uputstvo: "{{query}}"',
      query_listEntities: 'Izlistani entiteti',
      category_findItems: 'Potražene stavke kategorije',
      query_propose: 'Pripremljen upit',
      map_proposeLayer: 'Pripremljen sloj mape',
      query_count: 'Prebrojani redovi upita',
      query_run: 'Izvršen upit',
      records_countByStep: 'Prebrojani zapisi po koraku',
      records_countOverTime: 'Prebrojani zapisi kroz vrijeme',
      validation_summarize: 'Sažete greške validacije',
      validation_list: 'Izlistane greške validacije',
      record_getValues: 'Pročitane vrijednosti zapisa',
      records_proposeEdits: 'Pripremljene izmjene zapisa',
      categoryItems_listMissingLabels: 'Izlistane oznake kategorija za prevod',
      categoryItemLabels_proposeSet: 'Pripremljene oznake kategorija',
      default: 'Korišćen alat',
      failed: 'Neuspjelo',
      interrupted: 'Prekinuto',
    },
    card: {
      title: 'Predložene izmjene',
      stale: 'Istraživanje se promijenilo nakon ovog prijedloga.',
      reason: {
        nodeDefMissing: 'Ovaj atribut ili entitet više ne postoji.',
        valueChanged: 'Trenutna vrijednost se razlikuje od one od koje je ovaj prijedlog pošao.',
        parentMissing: 'Nadređeni entitet više ne postoji.',
        nameTaken: 'Drugi atribut ili entitet već koristi ovaj naziv.',
        alreadyExists: 'Ovaj atribut ili entitet već postoji.',
        refMissing: 'Kategorija ili taksonomija koju treba dodijeliti više ne postoji.',
        itemMissing: 'Ova stavka kategorije više ne postoji.',
        surveyDirty: 'Istraživanje ima nesačuvanu izmjenu.',
        surveyChanged: 'U međuvremenu je otvoreno drugo istraživanje.',
        dependencyNotApplied: 'Zavisi od izmjene koja nije primijenjena.',
        notSupported: 'Ova vrsta izmjene se ovdje ne može primijeniti.',
        missingResult: 'Server nije odgovorio za ovu izmjenu.',
      },
      applySelected: 'Primijeni izabrano',
      applying: 'Primjena… {{done}} od {{total}}',
      discard: 'Odbaci',
      discarded: 'Odbačeno.',
      applyFailed: 'Izmjene nisu mogle biti primijenjene: {{message}}',
      discardFailed: 'Prijedlog nije mogao biti odbačen: {{message}}',
      saveCurrentEditFirst: 'Prvo sačuvajte ili otkažite trenutnu izmjenu.',
      empty: '(prazno)',
      yes: 'Da',
      no: 'Ne',
      newItem: 'Novo: {{type}}',
      categoryItem: 'Stavka {{ref}} ({{level}})',
      replaces: 'Zamjenjuje',
      kind: {
        label: 'Oznaka',
        description: 'Opis',
      },
      changes_one: '{{count}} izmjena',
      changes_few: '{{count}} izmjene',
      changes_other: '{{count}} izmjena',
      more: '+ još {{count}}',
      reviewAll: 'Pregledaj sve ({{count}})',
      applyAll: 'Primijeni sve',
      applySelectedCount: 'Primijeni izabrano ({{count}})',
      confirm: {
        title: 'Potvrdite Primijeni sve',
        text: 'Niste otvorili pregled. Izmjena za primjenu: {{count}}',
        review: 'Prvo pregledaj',
        apply: 'Primijeni ({{count}})',
        cancel: 'Otkaži',
      },
      behaviourUnselected: 'Izmjene izraza ili svojstava nisu izabrane dok ih ne pregledate: {{count}}',
      review: {
        title: 'Pregled predloženih izmjena',
        search: 'Pretraži izmjene',
        groupBy: 'Grupiši po',
        byEntity: 'Entitet',
        byField: 'Izmjena',
        show: 'Prikaži',
        groups: 'Grupe',
        all: 'Sve ({{count}})',
        selected: 'Izabrano ({{count}})',
        conflicts: 'Konflikti ({{count}})',
        allChanges: 'Sve izmjene',
        item: 'Stavka',
        change: 'Izmjena',
        original: 'Izvorno',
        current: 'Trenutno',
        proposed: 'Predloženo',
        status: 'Status',
        selectShown: 'Izaberi prikazane izmjene',
        selectGroup: 'Izaberi: {{name}}',
        selectedOf: 'Izabrano: {{selected}} od {{total}}',
        noMatch: 'Nijedna izmjena ne odgovara.',
        close: 'Zatvori',
        discardAll: 'Odbaci sve',
        categoryGroup: 'Kategorija {{name}}',
      },
      label: 'Oznaka ({{lang}})',
      description: 'Opis ({{lang}})',
      status: {
        applied: 'Primijenjeno',
        conflict: 'Konflikt',
        failed: 'Neuspjelo',
        skipped: 'Preskočeno',
      },
      props: {
        name: 'Naziv',
        key: 'Ključ',
        multiple: 'Višestruko',
        readOnly: 'Samo za čitanje',
        categoryUuid: 'Kategorija',
        taxonomyUuid: 'Taksonomija',
      },
      expressionProps: {
        defaultValues: 'Podrazumijevane vrijednosti',
        applicable: 'Relevantno ako',
        validations: 'Validacije',
        visibleIf: 'Vidljivo ako',
        editableIf: 'Može se uređivati ako',
      },
    },
    issues: {
      typeNotAllowed: 'Asistent ne može da kreira stavke tipa {{type}}.',
      parentNotFound: 'Ne postoji entitet pod nazivom {{name}}.',
      parentNotEntity: '{{name}} nije entitet.',
      entityUnderTable: 'Entitet se ne može dodati u {{name}}, koji se prikazuje kao tabela.',
      nodeDefNotFound: 'Ne postoji stavka pod nazivom {{name}}.',
      languageNotInSurvey: 'Istraživanje nema jezik {{lang}}.',
      entityMultipleChange: 'Svojstvo "višestruko" entiteta promijenite u dizajneru obrasca.',
      multipleWithDefaultValues: 'Atribut sa podrazumijevanim vrijednostima ne može biti višestruk.',
      multipleNotAllowed: 'Podešavanje "višestruko" za {{name}} ne može se koristiti za ovaj tip stavke.',
      multipleEditDisabled:
        'Podešavanje "višestruko" za {{name}} ne može se promijeniti (objavljeno je, ključ je, samo je za čitanje ili je u tabeli).',
      keyNotAllowed: '{{name}} ne može biti ključni atribut.',
      keyEditDisabled:
        'Za {{name}} se ne može mijenjati da li je ključ (višestruko je ili je dostignut najveći broj ključeva).',
      duplicateOperation: 'Isto svojstvo za {{name}} mijenja se dva puta.',
      singleExpressionOnly: 'Ovo svojstvo prihvata samo jedan izraz.',
      expressionEmpty: 'Jedan izraz je prazan.',
      rootEntity: 'Asistent ne može mijenjati korijenski entitet.',
      categoryNotFound: 'Ne postoji kategorija {{name}}.',
      refEditDisabled:
        '{{name}} ne može dobiti drugu kategoriju ili taksonomiju (objavljeno je ili drugi atribut tipa šifra zavisi od njega).',
      refHasParentCode:
        '{{name}} zavisi od nadređenog atributa tipa šifra, pa se njegova kategorija ovdje ne može promijeniti. Promijenite je u dizajneru.',
      nodeDefInvalid:
        '{{name}} ne bi bilo važeće nakon ovih izmjena, pa se nijedna od njegovih izmjena ne primjenjuje.',
      expressionInvalid: 'Neispravan izraz: {{text}}',
    },
  },

  aiPolicy: {
    // accusative: used after "šaljete" and "za" in appErrors
    dataClass: {
      schema: 'dizajn istraživanja',
      data: 'podatke zapisa',
    },
    // used inside appErrors:aiPolicyRefused ("… da šaljete X <hostingClass>")
    hostingClass: {
      onDevice: 'na ovaj uređaj',
      orgHosted: 'na server organizacije',
      cloud: 'u oblak',
      unknown: 'nepoznatom AI servisu',
    },
    level: {
      off: 'Isključeno',
      onDevice: 'Na ovom uređaju',
      orgHosted: 'Server organizacije',
      cloud: 'Oblak',
    },
    blocked: {
      schema: {
        off: 'AI politika ovog istraživanja ne dozvoljava AI nad dizajnom istraživanja.',
        onDevice: 'AI politika ovog istraživanja zadržava dizajn istraživanja na ovom uređaju.',
        orgHosted: 'AI politika ovog istraživanja zadržava dizajn istraživanja na serveru organizacije.',
      },
      data: {
        off: 'AI politika ovog istraživanja ne dozvoljava AI nad podacima zapisa.',
        onDevice: 'AI politika ovog istraživanja zadržava podatke zapisa na ovom uređaju.',
        orgHosted: 'AI politika ovog istraživanja zadržava podatke zapisa na serveru organizacije.',
      },
    },
    blockedByInstance: {
      schema: 'Ova Arena instanca ne dozvoljava slanje dizajna istraživanja ovom AI servisu.',
      data: 'Ova Arena instanca ne dozvoljava slanje podataka zapisa ovom AI servisu.',
    },
    openPolicyTab: 'Otvori AI politiku',
  },

  aiDataLocation: {
    cloud: 'Oblak',
    cloudWithProvider: 'Oblak · {{provider}}',
    orgHosted: 'Server organizacije',
    onDevice: 'Na ovom uređaju',
    onDeviceWithEngine: 'Na ovom uređaju · {{engine}}',
    orgHostedWithEngine: 'Server organizacije · {{engine}}',
    ariaLabel: 'Podatke obrađuje: {{location}}',
    modelTitle: '{{location}} ({{model}})',
  },
}
