export default {
  cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'taxonomy'})`,
  cloneFromAnotherSurvey: {
    title: 'Taxonomie aus anderer Erhebung klonen',
    sourceSurvey: 'Quellerhebung',
    sourceTaxonomy: 'Quelltaxonomie',
    loadingSurveys: 'Erhebungen werden geladen ...',
    noSurveysAvailable: 'Keine Erhebungen verfügbar',
    selectSurveyFirst: 'Wählen Sie zuerst eine Erhebung aus',
    loadingTaxonomies: 'Taxonomien werden geladen ...',
    noTaxonomiesAvailable: 'In der ausgewählten Erhebung sind keine Taxonomien verfügbar',
  },
  confirmDelete: 'Taxonomie {{taxonomyName}} löschen?\n$t(common.cantUndoWarning)',
  createTaxonomy: {
    dialogTitle: 'Neue Taxonomie',
  },
  edit: {
    nameDuplicateNotSaved:
      'Der Name "{{name}}" wird bereits von einer anderen Taxonomie verwendet und wurde daher nicht gespeichert: Ändern Sie ihn, bevor Sie den Editor verlassen.',
    taxonomyListName: 'Name der Taxonomieliste',
    taxaNotImported: 'Nicht importierte Taxa',
    family: 'Familie',
    genus: 'Gattung',
    scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
    synonym: 'Synonym/lateinisch',
    importMissingPublishedTaxa:
      '{{count}} veröffentlichte Taxa wurden in der Importdatei nicht gefunden und unverändert hinter den importierten Taxa belassen. Codes: {{codes}}',
    importMissingPublishedTaxaTruncated: '$t(taxonomy:edit.importMissingPublishedTaxa) (+{{extra}} weitere)',
    addTaxon: 'Taxon hinzufügen',
    deleteTaxonConfirm: 'Taxon {{code}} - {{scientificName}} löschen?\n$t(common.cantUndoWarning)',
    filterTaxa: 'Filter',
    filterTaxaInfo:
      'Zeigt nur die Taxa, deren Code, Familie, Gattung, wissenschaftlicher Name oder Volksname den eingegebenen Text enthält (ohne Groß-/Kleinschreibung). Solange die Taxa gefiltert sind, können sie nicht nach oben oder unten verschoben werden: Position im Taxonformular verwenden.',
    noTaxaMatchingFilter: 'Keine Taxa entsprechen dem Filter',
    importTemplate: {
      templateTypeInfo:
        'Spezifisch: die Spalten dieser Taxonomie (ihre Volkssprachen und zusätzlichen Eigenschaften). Generisch: Beispielspalten (Synonym, einige Volkssprachen und zusätzliche Eigenschaften), an jede Taxonomie anpassbar.',
      templateTypes: {
        generic: 'Generisch',
        specific: 'Spezifisch für diese Taxonomie',
      },
    },
    sortTaxa: 'Sortieren',
    sortTaxaBy: {
      code: 'Nach Code',
      scientificName: 'Nach wissenschaftlichem Namen',
    },
    sortTaxaConfirm: {
      code: 'Alle Taxa nach Code sortieren? Die vordefinierten Taxa (Unbekannt, Nicht gelistet) bleiben am Ende.',
      scientificName:
        'Alle Taxa nach wissenschaftlichem Namen sortieren? Die vordefinierten Taxa (Unbekannt, Nicht gelistet) bleiben am Ende.',
    },
    vernacularLanguages: {
      confirmDeleteWithNames:
        'Sprache {{language}} entfernen? {{count}} Trivialname(n) in dieser Sprache werden gelöscht.\n$t(common.cantUndoWarning)',
      confirmDelete: 'Sprache {{language}} entfernen?',
      empty: 'Keine Sprachen',
      info: 'Sprachen der Trivialnamen der Taxa. Eine von veröffentlichten Trivialnamen verwendete Sprache kann nicht entfernt werden; die nicht veröffentlichten werden mit ihr gelöscht.',
      title: 'Sprachen der Trivialnamen',
    },
    taxonEditor: {
      addVernacularName: 'Namen hinzufügen',
      deleteVernacularName: 'Namen löschen',
      vernacularNamePublished: 'Veröffentlichter Name: Er kann umbenannt, aber nicht gelöscht werden',
      codePublished: 'Der Code eines veröffentlichten Taxons kann nicht geändert werden',
      position: 'Position',
      title: 'Taxon',
      titleNew: 'Neues Taxon',
      vernacularNames: 'Trivialnamen',
    },
  },
  header: 'Taxonomie',
  taxaCount: 'Anzahl der Taxa',
  vernacularNameLabel: 'Bezeichnung des Trivialnamens',
}
