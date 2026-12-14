export default {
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
      info: 'Izaberite kolonu tabele $t(analysis:chainView.phase1Category) (dodatno svojstvo ili "code") koja se koristi za spajanje sa entitetom za spajanje 2. faze.',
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
      noRecords: '$t(analysis:chainView.cannotStartRStudio.common): nema zapisa za slanje',
      surveyNotPublished: '$t(analysis:chainView.cannotStartRStudio.common): prvo objavite istraživanje',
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
    entityWithoutData: 'Entitet {{name}} nema podataka; $t(analysis:chain.entityExcludedInRStudioScripts)',
    entityNotInCurrentCycle:
      'Entitet {{name}} nije dostupan u izabranom ciklusu; $t(analysis:chain.entityExcludedInRStudioScripts)',
    error: {
      invalidToken: 'Nevažeći ili istekao token',
    },
  },
}
