export default {
  cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'taksonomija'})`,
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
  confirmDelete: 'Obrisati taksonomiju {{taxonomyName}}?\n$t(common.cantUndoWarning)',
  createTaxonomy: {
    dialogTitle: 'Nova taksonomija',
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
    importMissingPublishedTaxaTruncated: '$t(taxonomy:edit.importMissingPublishedTaxa) (+{{extra}} još)',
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
  header: 'Taksonomija',
  taxaCount: 'Broj taksona',
  vernacularNameLabel: 'Oznaka narodnog naziva',
}
