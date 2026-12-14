export default {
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
