export default {
  header: 'Taxonomie',
  createTaxonomy: {
    dialogTitle: 'Nouvelle taxonomie',
  },
  cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'taxonomie'})`,
  confirmDelete: 'Supprimer la taxonomie {{taxonomyName}} ?\n$t(common.cantUndoWarning)',
  cloneFromAnotherSurvey: {
    title: 'Cloner une taxonomie depuis une autre enquête',
    sourceSurvey: 'Enquête source',
    sourceTaxonomy: 'Taxonomie source',
    loadingSurveys: 'Chargement des enquêtes...',
    noSurveysAvailable: 'Aucune enquête disponible',
    selectSurveyFirst: "Sélectionnez d'abord une enquête",
    loadingTaxonomies: 'Chargement des taxonomies...',
    noTaxonomiesAvailable: "Aucune taxonomie disponible dans l'enquête sélectionnée",
  },
  edit: {
    nameDuplicateNotSaved:
      "Le nom « {{name}} » est déjà utilisé par une autre taxonomie, il n'a donc pas été enregistré : modifiez-le avant de quitter l'éditeur.",
    taxonomyListName: 'Nom de la liste de taxonomie',
    taxaNotImported: 'Taxons non importés',
    family: 'Famille',
    genus: 'Genre',
    scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
    synonym: 'Synonyme / Latin',
    importMissingPublishedTaxa:
      '{{count}} taxon(s) publié(s) introuvable(s) dans le fichier importé : laissé(s) inchangé(s), après ceux importés. Codes : {{codes}}',
    importMissingPublishedTaxaTruncated: '$t(taxonomy:edit.importMissingPublishedTaxa) (+{{extra}} de plus)',
    addTaxon: 'Ajouter un taxon',
    deleteTaxonConfirm: 'Supprimer le taxon {{code}} - {{scientificName}} ?\n$t(common.cantUndoWarning)',
    filterTaxa: 'Filtre',
    filterTaxaInfo:
      'N’affiche que les taxons dont le code, la famille, le genre, le nom scientifique ou un nom vernaculaire contient le texte saisi (sans tenir compte des majuscules). Tant que les taxons sont filtrés, ils ne peuvent pas être déplacés vers le haut ou le bas : utilisez Position dans le formulaire du taxon.',
    noTaxaMatchingFilter: 'Aucun taxon ne correspond au filtre',
    importTemplate: {
      templateTypeInfo:
        'Spécifique : les colonnes de cette taxonomie (ses langues vernaculaires et propriétés supplémentaires). Générique : des colonnes d’exemple (synonyme, quelques langues vernaculaires et propriétés supplémentaires) à adapter à n’importe quelle taxonomie.',
      templateTypes: {
        generic: 'Générique',
        specific: 'Spécifique à cette taxonomie',
      },
    },
    sortTaxa: 'Trier',
    sortTaxaBy: {
      code: 'Par code',
      scientificName: 'Par nom scientifique',
    },
    sortTaxaConfirm: {
      code: 'Trier tous les taxons par code ? Les taxons prédéfinis (Inconnu, Non listé) restent à la fin.',
      scientificName:
        'Trier tous les taxons par nom scientifique ? Les taxons prédéfinis (Inconnu, Non listé) restent à la fin.',
    },
    vernacularLanguages: {
      confirmDeleteWithNames:
        'Retirer la langue {{language}} ? {{count}} nom(s) vernaculaire(s) dans cette langue seront supprimés.\n$t(common.cantUndoWarning)',
      confirmDelete: 'Retirer la langue {{language}} ?',
      empty: 'Aucune langue',
      info: 'Langues des noms vernaculaires des taxons. Une langue utilisée par des noms vernaculaires publiés ne peut pas être retirée ; les noms non publiés sont supprimés avec elle.',
      title: 'Langues vernaculaires',
    },
    taxonEditor: {
      addVernacularName: 'Ajouter un nom',
      deleteVernacularName: 'Supprimer le nom',
      vernacularNamePublished: 'Nom publié : il peut être renommé mais pas supprimé',
      codePublished: "Le code d'un taxon publié ne peut pas être modifié",
      position: 'Position',
      title: 'Taxon',
      titleNew: 'Nouveau taxon',
      vernacularNames: 'Noms vernaculaires',
    },
  },
  taxaCount: 'Nombre de taxons',
  vernacularNameLabel: 'Étiquette du nom vernaculaire',
}
