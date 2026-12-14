import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
}
