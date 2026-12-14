export default {
  collectImportReport: {
    excludeResolvedItems: 'Isključi riješene stavke',
    expression: 'Izraz',
    resolved: 'Riješeno',
    exprType: {
      applicable: '$t(nodeDefEdit:advancedProps.relevantIf)',
      codeParent: 'Nadređena šifra',
      defaultValue: 'Podrazumijevana vrijednost',
      requiredIf: 'Obavezno ako',
      validationRule: 'Pravilo validacije',
    },
    title: 'Izvještaj o uvozu iz Collect',
  },
  dashboard: {
    activeSurveyNotSelected: `<title>Aktivno istraživanje nije izabrano</title>
      <p><label>Izaberite jedno sa liste</label><linkToSurveys>Lista istraživanja</linkToSurveys> ili <linkToNewSurvey>Kreirajte novo</linkToNewSurvey></p>`,
    activeUsers: 'Aktivni korisnici',
    activityLog: {
      title: 'Dnevnik aktivnosti',
      size: '$t(homeView:dashboard.activityLog.title) – veličina: {{size}}',
      loadError: 'Aktivnost nije moguće učitati.',
      empty: 'Još nema aktivnosti.',
    },
    exportWithData: 'Izvoz + podaci (rezervna kopija)',
    exportWithDataNoActivityLog: 'Izvoz + podaci (BEZ dnevnika aktivnosti)',
    exportWithDataNoResultAttributes: 'Izvoz + podaci (BEZ atributa rezultata)',
    surveyPropUpdate: {
      main: `<title>Dobro došli u aplikaciju Arena</title>

        <p>Prvo je potrebno da postavite <strong>naziv</strong> i <strong>oznaku</strong> istraživanja.</p>

        <p>Kliknite ispod na <linkWithIcon> $t(homeView:surveyInfo.editInfo)</linkWithIcon>ili na naziv istraživanja:<basicLink>{{surveyName}}</basicLink></p>
        `,
      secondary: `
        <p>Ako su naziv i oznaka ispravni, kreirajte prvi atribut
        <linkWithIcon>Istraživanje > Dizajner obrasca</linkWithIcon>
        </p>
        `,
    },
    nodeDefCreate: {
      main: `<title>Kreirajmo prvi atribut istraživanja {{surveyName}} </title>

        <p>Idite na <linkWithIcon>Istraživanje > Dizajner obrasca</linkWithIcon></p>
        <br />
        `,
    },
    storageSummary: {
      title: 'Zauzetost prostora',
      availableSpace: 'Slobodno ({{size}})',
      usedSpace: 'Zauzeto ({{size}})',
      usedSpaceOutOf: `Zauzeto {{percent}}% ({{used}} od {{total}})`,
    },
    storageSummaryDb: {
      title: 'Zauzetost prostora (baza podataka)',
    },
    storageSummaryFiles: {
      title: 'Zauzetost prostora (fajlovi)',
    },
    samplingPointDataCompletion: {
      title: 'Popunjenost podataka o tačkama uzorka',
      totalItems: 'Ukupno stavki: {{totalItems}}',
      remainingItems: 'Preostale stavke',
    },
    kpi: {
      records: 'Zapisi',
      contributors: 'Saradnici',
      storage: 'Prostor',
      expandDetails: 'Prikaži detalje',
      collapseDetails: 'Sakrij detalje',
    },
    recordsCard: {
      total: 'Zapisi dodati u izabranom periodu',
      byStep: 'Po koraku toka rada (cijeli period)',
    },
    contributorsCard: {
      active: 'Aktivni saradnici u izabranom periodu: {{count}}',
    },
    map: {
      title: 'Mapa',
      allOwners: 'Svi vlasnici',
    },
    step: {
      entry: 'Unos podataka',
      cleansing: 'Čišćenje podataka',
      analysis: 'Analiza podataka',
    },
    // records' summary
    recordsByUser: 'Zapisi po korisniku',
    recordsAddedPerUserWithCount: 'Zapisi dodati po korisniku (ukupno {{totalCount}})',
    dailyRecordsByUser: 'Dnevni zapisi po korisniku',
    totalRecords: 'Ukupno zapisa',
    selectUsers: 'Izaberite korisnike...',
    noRecordsAddedInSelectedPeriod: 'Nema zapisa dodatih u izabranom periodu',
  },
  deleteSurveyDialog: {
    confirmDelete: 'Da li ste sigurni da želite da obrišete ovo istraživanje?',
    deleteWarning: `Brisanjem istraživanja **{{surveyName}}** biće obrisani svi njegovi podaci.\n\n

$t(common.cantUndoWarning)`,
    confirmName: 'Unesite naziv ovog istraživanja da potvrdite:',
  },
  landing: {
    openDashboard: 'Otvori kontrolnu tablu',
  },
  languagesEditor: {
    languages: 'Jezik(ci)',
  },
  recordsSummary: {
    recordsAddedInTheLast: 'Zapisi dodati u posljednjih:',
    fromToPeriod: 'od {{from}} do {{to}}',
    record: '{{count}} zapis',
    record_few: '{{count}} zapisa',
    record_other: '{{count}} zapisa',
    week: '{{count}} sedmica',
    week_few: '{{count}} sedmice',
    week_other: '{{count}} sedmica',
    month: '{{count}} mjesec',
    month_few: '{{count}} mjeseca',
    month_other: '{{count}} mjeseci',
    year: '{{count}} godina',
    year_few: '{{count}} godine',
    year_other: '{{count}} godina',
  },
  surveyDeleted: 'Istraživanje {{surveyName}} je obrisano',
  surveyInfo: {
    basic: 'Osnovne informacije',
    branding: {
      title: 'Vizuelni identitet',
      primaryColor: 'Primarna boja',
      titleFontSize: 'Veličina fonta naslova',
      descriptionFontSize: 'Veličina fonta opisa',
      fontSizePreset: {
        small: 'Mala',
        default: 'Podrazumijevana',
        large: 'Velika',
      },
      surveyLogo1: 'Logo istraživanja 1',
      surveyLogo2: 'Logo istraživanja 2',
      surveyLogo3: 'Logo istraživanja 3',
      landingBackground: 'Pozadinska slika početne stranice',
      uploadLogo: 'Otpremi sliku',
      logoFileFormatHint: 'PNG, JPEG, WebP ili SVG (najviše {{maxMb}} MB)',
      logoFileTooLarge: 'Slika logoa mora imati {{maxMb}} MB ili manje',
      preview: 'Pregled',
      backgroundFileTooLarge: 'Pozadinska slika mora imati {{maxMb}} MB ili manje',
      invalidPrimaryColor: 'Unesite ispravnu boju u formatu #RRGGBB ili ostavite prazno',
      invalidSaveBlocked: 'Ispravite neispravna polja vizuelnog identiteta prije čuvanja informacija o istraživanju',
      imageLoadError: 'Nije moguće učitati sliku "{{name}}". Obrišite je i otpremite novu.',
      imageLoadErrorReadOnly: 'Nije moguće učitati sliku "{{name}}"',
      downloadImage: 'Kliknite da preuzmete sliku',
    },
    configuration: {
      title: 'Konfiguracija',
      filesTotalSpace: 'Ukupan prostor za fajlove (GB)',
    },
    confirmDeleteCycleHeader: 'Obrisati ovaj ciklus?',
    confirmDeleteCycle: `Da li ste sigurni da želite da obrišete ciklus {{cycle}}?\n\n$t(common.cantUndoWarning)\n\n
Ako postoje zapisi povezani sa ovim ciklusom, biće obrisani.`,
    cycleForArenaMobile: 'Ciklus za Arena Mobile',
    keepNonApplicableValues: 'Zadrži vrijednosti atributa koji nisu primjenjivi',
    keepNonApplicableValuesInfo: `Kada nije označeno (podrazumijevano), tokom unosa podataka vrijednosti atributa koji više nisu primjenjivi se brišu (nakon što korisnik to potvrdi).
Kada je označeno, te vrijednosti se zadržavaju u zapisu, čak i ako atributi više nisu primjenjivi.`,
    deleteActivityLog: 'Očisti dnevnik aktivnosti',
    deleteActivityLogConfirm: {
      headerText: 'Obrisati SVE podatke dnevnika aktivnosti za ovo istraživanje?',
      message: `
  - SVI podaci dnevnika aktivnosti za istraživanje **{{surveyName}}** biće obrisani;\n\n
  - prostor koji istraživanje zauzima u bazi podataka biće smanjen;\n\n
  - to neće uticati na unesene podatke istraživanja;\n\n

  $t(common.cantUndoWarning)`,
      confirmName: 'Unesite naziv ovog istraživanja da potvrdite:',
    },
    fieldManualLink: 'Link ka terenskom priručniku',
    editInfo: 'Uredi informacije',
    map: 'Mapa',
    viewInfo: 'Prikaži informacije',

    areasOfInterest: {
      title: 'Područja od interesa',
      info: 'Poligoni (GeoJSON, WGS84 koordinate) koje koriste funkcije izraza geoDistanceToAOIBoundary (udaljenost do granice područja) i geoAOIContaining (područje koje sadrži lokaciju), i oflajn u Arena Mobile. Naziv područja se koristi u izrazima.',
      name: 'Naziv',
      polygons: 'Poligoni',
      vertices: 'Temena',
      invalidFile: 'Datoteka ne sadrži važeći poligon u GeoJSON formatu sa WGS84 koordinatama',
      confirmDelete: 'Da li ste sigurni da želite da obrišete ovo područje od interesa?',
      showAllOnMap: 'Prikaži sve na mapi',
      editor: {
        title: 'Područje od interesa',
      },
    },

    preloadedMapLayers: {
      enabledMessage: 'Unaprijed učitani slojevi mape su omogućeni',
      title: 'Unaprijed učitani slojevi mape',
      confirmDelete: 'Da li ste sigurni da želite da obrišete ovaj unaprijed učitani sloj mape?',
      editor: {
        title: 'Unaprijed učitani sloj mape',
      },
    },

    surveyDocLayout: {
      tabTitle: 'Raspored dokumenta',
      title: 'Slike dokumenta',
      layoutOptions: {
        title: 'Opcije rasporeda',
        headerOnFirstPageOnly: 'Zaglavlje samo na prvoj stranici',
        pageNumbering: 'Numerisanje stranica',
      },
      documentPlace: 'Mjesto',
      documentPlaceValues: {
        header: 'Zaglavlje',
        footer: 'Podnožje',
      },
      applyIf: 'Primijeni ako je uslov ispunjen',
      confirmDelete: 'Da li ste sigurni da želite da obrišete ovu sliku dokumenta?',
      editor: {
        title: 'Slika dokumenta',
      },
    },

    preferredLanguage: 'Željeni jezik',
    sampleBasedImageInterpretation: 'Interpretacija snimaka zasnovana na uzorku',
    sampleBasedImageInterpretationEnabled: 'Interpretacija snimaka zasnovana na uzorku je omogućena',
    aiPolicy: {
      title: 'AI politika',
      intro:
        'Izaberite gdje AI smije da obrađuje sadržaj ovog istraživanja. Primjenjuje se ono što je strože: ova politika ili ograničenja ove Arena instance.',
      schemaLabel: 'Dizajn istraživanja (šema)',
      schemaHint: 'Definicije čvorova, oznake i izrazi.',
      dataLabel: 'Podaci zapisa',
      dataHint: 'Prikupljene vrijednosti i aktivnost korisnika.',
      levelHint: {
        off: 'AI se nikada ne koristi za ovaj sadržaj.',
        onDevice: 'Obrađuje ga samo AI motor koji radi na uređaju korisnika.',
        orgHosted: 'Obrađuje ga AI server kojim upravlja vaša organizacija.',
        cloud: 'Može ga obrađivati AI provajder u oblaku.',
      },
      notAllowedOnInstance: 'Nije dozvoljeno na ovoj Arena instanci: {{levels}}',
      dataLimitedBySchema:
        'Podaci zapisa ne mogu imati slobodniju politiku od dizajna istraživanja. Nije dostupno: {{levels}}',
      onDeviceNote: 'Na ovom uređaju: korisnicima je potreban lokalni AI server (na primjer LM Studio).',
      readOnly: 'Samo administratori istraživanja mogu mijenjati AI politiku.',
      saved: 'AI politika je sačuvana',
      savedDataLowered:
        'AI politika je sačuvana. Snižen je i nivo za podatke zapisa: ne mogu imati slobodniju politiku od dizajna istraživanja.',
      saveError: 'Nije moguće sačuvati AI politiku: {{message}}',
      loadError: 'Nije moguće učitati AI politiku',
    },
    security: {
      title: 'Bezbjednost',
      publishToApply: 'Izmene ovih opcija primenjuju se kada se anketa objavi.',
      dataEditorViewNotOwnedRecordsAllowed: 'Unosilac podataka može da vidi zapise čiji nije vlasnik',
      dataAnalystViewNotOwnedRecordsAllowed: 'Analitičar podataka može da vidi zapise čiji nije vlasnik',
      visibleInMobile: 'Vidljivo u Arena Mobile',
      allowRecordsDownloadInMobile: 'Dozvoli preuzimanje zapisa sa servera u Arena Mobile',
      allowRecordsUploadFromMobile: 'Dozvoli otpremanje zapisa iz Arena Mobile na server',
      allowRecordsWithErrorsUploadFromMobile:
        'Dozvoli otpremanje zapisa sa greškama validacije iz Arena Mobile na server',
      notifyAdminsOnRecordsUploadFromMobile:
        'Obavesti administratore ankete e-poštom kada se zapisi otpreme iz Arena Mobile',
      notifyAdminsOnRecordsUploadFromMobileInfo:
        'Kada je označeno, svaki administrator ankete dobija e-poruku sa spiskom zapisa otpremljenih iz Arena Mobile (vrednosti ključeva, autor, datumi, validacija i UUID).',
      formPreviewForDataEntryUsers: 'Dozvoli korisnicima za unos podataka pregled nacrta (neobjavljenog) obrasca',
      formPreviewForDataEntryUsersInfo:
        'Korisnici koji mogu da unose podatke, ali ne mogu da uređuju istraživanje, videće dugme Pregled obrasca u listi zapisa, kako bi testirali obrazac sa poslednjim neobjavljenim izmenama (npr. za testiranje prihvatljivosti). Podaci uneti u pregledu se ne čuvaju.',
      allowRecordsMergeWithSameKeys:
        'Dozvoli spajanje zapisa sa istim ključevima (npr. zapisa kreiranih na različitim Arena Mobile uređajima)',
    },
    srsPlaceholder: 'Unesite šifru ili oznaku',
    unpublish: 'Povuci objavljivanje i obriši podatke',
    unpublishSurveyDialog: {
      confirmUnpublish: 'Da li ste sigurni da želite da povučete objavljivanje ovog istraživanja?',
      unpublishWarning: `Povlačenjem objavljivanja istraživanja **{{surveyName}}** biće obrisani svi njegovi podaci.\n\n

  $t(common.cantUndoWarning)`,
      confirmName: 'Unesite naziv ovog istraživanja da potvrdite:',
    },
    userExtraProps: {
      title: 'Dodatna svojstva korisnika',
      info: `Dodatna svojstva koja se mogu dodijeliti svakom korisniku povezanom sa istraživanjem.
Ta svojstva se mogu koristiti u podrazumijevanim vrijednostima, pravilima validacije i izrazima primjenjivosti.
Npr.: *userProp('property_name') == 'some_value'*`,
    },
  },
  surveyList: {
    active: '$t(common.active)',
    activate: 'Aktiviraj',
  },
}
