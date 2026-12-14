export default {
  cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'taxonomy'})`,
  cloneFromAnotherSurvey: {
    title: 'Clone Taxonomy From Another Survey',
    sourceSurvey: 'Source survey',
    sourceTaxonomy: 'Source taxonomy',
    loadingSurveys: 'Loading surveys...',
    noSurveysAvailable: 'No surveys available',
    selectSurveyFirst: 'Select a survey first',
    loadingTaxonomies: 'Loading taxonomies...',
    noTaxonomiesAvailable: 'No taxonomies available in the selected survey',
  },
  confirmDelete: 'Delete the taxonomy {{taxonomyName}}?\n$t(common.cantUndoWarning)',
  createTaxonomy: {
    dialogTitle: 'New taxonomy',
  },
  edit: {
    nameDuplicateNotSaved:
      'The name "{{name}}" is already used by another taxonomy, so it has not been saved: change it before leaving the editor.',
    taxonomyListName: 'Taxonomy list name',
    taxaNotImported: 'Taxa not imported',
    family: 'Family',
    genus: 'Genus',
    scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
    synonym: 'Synonym / Latin',
    importMissingPublishedTaxa:
      '{{count}} published taxon/taxa not found in the imported file: left unchanged, after the imported ones. Codes: {{codes}}',
    importMissingPublishedTaxaTruncated: '$t(taxonomy:edit.importMissingPublishedTaxa) (+{{extra}} more)',
    addTaxon: 'Add taxon',
    deleteTaxonConfirm: 'Delete the taxon {{code}} - {{scientificName}}?\n$t(common.cantUndoWarning)',
    filterTaxa: 'Filter',
    filterTaxaInfo:
      'Shows only the taxa whose code, family, genus, scientific name or vernacular name contains the typed text (case insensitive). While the taxa are filtered they cannot be moved up or down: use Position in the taxon form.',
    noTaxaMatchingFilter: 'No taxa matching the filter',
    importTemplate: {
      templateTypeInfo:
        'Specific: the columns of this taxonomy (its vernacular languages and extra properties). Generic: example columns (synonym, some vernacular languages and extra properties) to adapt to any taxonomy.',
      templateTypes: {
        generic: 'Generic',
        specific: 'Specific to this taxonomy',
      },
    },
    sortTaxa: 'Sort',
    sortTaxaBy: {
      code: 'By code',
      scientificName: 'By scientific name',
    },
    sortTaxaConfirm: {
      code: 'Sort all taxa by code? The predefined taxa (Unknown, Unlisted) stay at the end.',
      scientificName: 'Sort all taxa by scientific name? The predefined taxa (Unknown, Unlisted) stay at the end.',
    },
    vernacularLanguages: {
      confirmDeleteWithNames:
        'Remove the language {{language}}? {{count}} vernacular name(s) in this language will be deleted.\n$t(common.cantUndoWarning)',
      confirmDelete: 'Remove the language {{language}}?',
      empty: 'No languages',
      info: 'Languages of the vernacular names of the taxa. A language used by published vernacular names cannot be removed; the unpublished ones are deleted with it.',
      title: 'Vernacular languages',
    },
    taxonEditor: {
      addVernacularName: 'Add name',
      deleteVernacularName: 'Delete name',
      vernacularNamePublished: 'Published name: it can be renamed but not deleted',
      codePublished: 'The code of a published taxon cannot be changed',
      position: 'Position',
      title: 'Taxon',
      titleNew: 'New taxon',
      vernacularNames: 'Vernacular names',
    },
  },
  header: 'Taxonomy',
  taxaCount: 'Taxa count',
  vernacularNameLabel: 'Vernacular name label',
}
