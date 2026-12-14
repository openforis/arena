import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  taxonomy: {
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
      importMissingPublishedTaxaTruncated: '$t(taxonomy.edit.importMissingPublishedTaxa) (+{{extra}} de plus)',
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
  },
  categoryList: {
    batchImport: 'Importer des catégories en lot (depuis un ZIP)',
    batchImportCompleteSuccessfully: `{{importedCategories}} catégories importées avec succès !
{{insertedCategories}} nouvelles
{{updatedCategories}} mises à jour`,
    cloneFromAnotherSurvey: {
      title: 'Cloner une catégorie depuis une autre enquête',
      sourceSurvey: 'Enquête source',
      sourceCategory: 'Catégorie source',
      loadingSurveys: 'Chargement des enquêtes...',
      noSurveysAvailable: 'Aucune enquête disponible',
      selectSurveyFirst: "Sélectionnez d'abord une enquête",
      loadingCategories: 'Chargement des catégories...',
      noCategoriesAvailable: "Aucune catégorie disponible dans l'enquête sélectionnée",
    },
    itemsCount: "Nombre d'éléments",
    structure: 'Structure',
    types: {
      flat: 'Plat',
      hierarchical: 'Hiérarchique',
      reportingData: 'Données de rapport',
      geoPackage: 'GeoPackage',
      samplingPointData: "Données de points d'échantillonnage",
    },
  },
  itemImages: {
    title: 'Images',
    add: 'Ajouter une image',
    addHint:
      "Cliquez, déposez ou collez une image (JPEG, PNG ou WebP). Elle est redimensionnée automatiquement avant l'envoi.",
    caption: 'Légende',
    credit: 'Crédit',
    creditPlaceholder: 'Photographe, licence...',
    delete: "Supprimer l'image",
    deleteConfirm: 'Supprimer cette image ?',
    download: "Télécharger l'image",
    enlarge: 'Cliquez pour agrandir',
    errors: {
      formatNotSupported:
        "Format non pris en charge : utilisez JPEG, PNG ou WebP (les photos HEIC doivent d'abord être converties)",
      maxCountReached: "Nombre maximal d'images atteint ({{maxCount}})",
      originalTooBig: 'Le fichier est trop volumineux ({{size}}) : le maximum est {{maxSize}}',
      readError: "L'image n'a pas pu être lue",
    },
    maxCount: 'Images max. par élément',
    pictureType: "Type d'image",
    pictureTypes: {
      wholePlant: 'Arbre / plante entière',
      leaf: 'Feuille',
      bark: 'Écorce',
      flower: 'Fleur',
      fruit: 'Fruit',
      seed: 'Graine',
      general: 'Général',
      detail: 'Détail',
      other: 'Autre',
    },
    quality: "Qualité d'image",
    qualities: {
      standard: 'Standard (1280 px, ~200 Ko)',
      compact: 'Compacte (800 px, ~80 Ko)',
    },
    settingsTitle: 'Images des éléments',
    uploading: "Envoi de l'image...",
    viewerTitle: 'Images de {{item}}',
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        'Spécifique : les colonnes de cette catégorie (ses niveaux, les langues de l’enquête et ses propriétés supplémentaires). Générique : des colonnes d’exemple (trois niveaux et quelques propriétés supplémentaires) à adapter à n’importe quelle catégorie. Données des points d’échantillonnage : des colonnes d’exemple des données des points d’échantillonnage (trois niveaux et les coordonnées de localisation), sans images.',
      templateTypes: {
        generic: 'Générique',
        samplingPointData: 'Données des points d’échantillonnage',
        specific: 'Spécifique à cette catégorie',
      },
    },
    header: 'Catégorie',
    nameDuplicateNotSaved:
      "Le nom « {{name}} » est déjà utilisé par une autre catégorie, il n'a donc pas été enregistré : modifiez-le avant de quitter l'éditeur.",
    addLevel: 'Ajouter un niveau',
    categoryName: 'Nom de la catégorie',
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'catégorie'})`,
    cantBeDeletedLevel: `$t(common.cantBeDeletedUsedItem, {'item': 'niveau de catégorie'})`,
    confirmDelete: 'Supprimer la catégorie {{categoryName}} ?\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'La catégorie est **vide** et sera supprimée. Continuer ?',
    confirmDeleteLevel: `Supprimer le niveau de catégorie '{{levelName}}' avec tous ses éléments ?\n$t(common.cantUndoWarning)`,
    confirmDeleteItem: `Supprimer l'élément ?

$t(common.cantUndoWarning)`,
    confirmDeleteItemWithChildren: `Supprimer l'élément avec tous ses enfants ?

$t(common.cantUndoWarning)`,
    convertToReportingDataCategory: {
      buttonLabel: 'Convertir en données de rapport',
      confirmMessage: `Convertir cette catégorie en catégorie de données de rapport ?

Les niveaux seront renommés en niveau_1, niveau_2... niveau_N et une propriété supplémentaire 'area' sera ajoutée aux éléments.`,
    },
    convertToSimpleCategory: {
      confirmMessage: `Convertir cette catégorie de données de rapport en catégorie simple ?`,
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: "Convertir en Données de points d'échantillonnage",
      confirmMessage: `Convertir cette catégorie en catégorie Données de points d'échantillonnage ?

La catégorie sera renommée en '${samplingPointDataCategoryName}' et une propriété supplémentaire '${locationItemExtraDefName}' sera ajoutée aux éléments.`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'Convertir en catégorie GeoPackage',
      confirmMessage: `Convertir cette catégorie en catégorie GeoPackage ?

Une propriété supplémentaire '${locationItemExtraDefName}' sera ajoutée aux éléments.`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: 'Convertir en catégorie simple',
      confirmMessage: `Convertir cette catégorie GeoPackage en catégorie simple ?

La propriété supplémentaire '${locationItemExtraDefName}' sera déverrouillée : elle pourra être renommée, son type modifié ou elle pourra être supprimée comme n'importe quelle autre propriété supplémentaire. Ses données ne sont pas affectées.`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: 'Convertir en catégorie simple',
      confirmMessage: `Convertir cette catégorie Données de points d'échantillonnage en catégorie simple ?

Le nom de la catégorie sera effacé (vous devrez lui donner un nouveau nom), et la propriété supplémentaire '${locationItemExtraDefName}' sera déverrouillée : elle pourra être renommée, son type modifié ou elle pourra être supprimée comme n'importe quelle autre propriété supplémentaire. Ses données ne sont pas affectées.`,
    },
    geoPackageCategory: 'Cette catégorie a des capacités géographiques',
    geoPackageCategoryInfo: `Cette catégorie possède une propriété supplémentaire nommée '${locationItemExtraDefName}', qui lui permet d'être exportée au format GeoPackage.`,
    samplingPointDataCategoryType: "Ceci est la catégorie Données de points d'échantillonnage",
    samplingPointDataCategoryTypeInfo: `Il s'agit d'une catégorie prédéfinie pour les données de points d'échantillonnage. Elle possède une propriété supplémentaire nommée '${locationItemExtraDefName}', qui lui permet d'être exportée au format GeoPackage.`,
    samplingPointDataCategoryLocationMissing: `La propriété supplémentaire '${locationItemExtraDefName}' est manquante`,
    createCategory: {
      dialogTitle: 'Nouvelle catégorie',
      menuLabel: 'Ajouter une catégorie',
      simple: 'Catégorie simple',
      otherTypes: 'Autres types de catégorie',
    },
    createSamplingPointDataCategory: {
      buttonLabel: "Catégorie Données de points d'échantillonnage",
      description:
        "Catégorie prédéfinie pour les données de points d'échantillonnage, incluant un champ de localisation pour chaque élément.",
      message: `Créer une nouvelle catégorie Données de points d'échantillonnage ?

Une propriété supplémentaire '${locationItemExtraDefName}' sera ajoutée aux éléments.`,
    },
    createGeoPackageCategory: {
      buttonLabel: 'Catégorie avec capacités géographiques',
      description:
        'Ajoute un champ de localisation aux éléments, afin que la catégorie puisse être exportée au format GeoPackage.',
      message: `Créer une nouvelle catégorie avec capacités géographiques ?

Une propriété supplémentaire '${locationItemExtraDefName}' sera ajoutée aux éléments.`,
    },
    deleteItem: "Supprimer l'élément",
    level: {
      title: 'Niveau {{levelPosition}}',
      noItemsDefined: 'Aucun élément défini',
      selectItemFromPreviousLevel: 'Sélectionnez un élément du niveau précédent',
    },

    importSummary: {
      columnTypeImage: 'Image {{index}}',
      imagesInfo:
        "{{count}} fichiers image trouvés dans le fichier ZIP : les images des éléments seront remplacées par celles du fichier (les éléments dont les colonnes d'image sont vides n'auront pas d'images).",
      imagesInfoNoColumns: "Le fichier ZIP n'a pas de colonnes d'image : les images des éléments seront conservées.",
      columns: 'Colonne',
      columnTypeSummary: 'Niveau {{level}} $t(categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: 'Description ({{language}})',
      columnTypeLabel: 'Étiquette ({{language}})',
      columnType: {
        code: 'code',
        description: 'description',
        label: 'étiquette',
        extra: '$t(extraProp.label)',
      },
      dataType: 'Type de données',
      title: "Résumé de l'importation de catégorie",
    },
    reportingData: 'Données de rapport',
    exportToGeoPackage: 'Exporter vers GeoPackage',
    exportToGeoPackageSkippedItems: '{{count}} élément(s) sans emplacement valide ont été ignorés.',
    generateSamplingPointDataWhisp: {
      buttonLabel: "Générer l'analyse Whisp",
      confirmMessage: `Générer l'analyse Whisp pour tous les points d'échantillonnage ?

- chaque point d'échantillonnage avec un emplacement sera envoyé à Open Foris Whisp pour l'analyse
- les résultats seront combinés avec les données des points d'échantillonnage et enregistrés dans la catégorie '${samplingPointDataWhispCategoryName}'
- si la catégorie '${samplingPointDataWhispCategoryName}' existe déjà, son contenu sera remplacé
- l'analyse s'exécute en arrière-plan et peut prendre plusieurs minutes, selon le nombre de points d'échantillonnage`,
    },
  },
}
